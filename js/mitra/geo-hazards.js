// js/mitra/geo-hazards.js
// Earthquake + Volcano feeds, Haversine, Severity, Offline Cache
// OFFLINE FIRST: cached data + SOP cards always work

(function(){
  'use strict';

  const CACHE_KEY_EQ = 'kavach-eq-cache-v1';
  const CACHE_KEY_VOL = 'kavach-vol-cache-v1';
  const CACHE_TIME_KEY = 'kavach-geo-last-updated';

  // --- Haversine Distance (km) ---
  function haversine(lat1, lon1, lat2, lon2){
    const R = 6371;
    const dLat = (lat2-lat1)*Math.PI/180;
    const dLon = (lon2-lon1)*Math.PI/180;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
    return 2*R*Math.asin(Math.sqrt(a));
  }

  // --- Earthquake Severity ---
  // Green: info, Amber: light tremor, Red: immediate action
  function eqSeverity(mag, distanceKm){
    if(mag >= 6 && distanceKm < 300) return 'RED';
    if(mag >= 5 && distanceKm < 200) return 'RED';
    if(mag >= 4 && distanceKm < 100) return 'AMBER';
    if(mag >= 3 && distanceKm < 50) return 'AMBER';
    if(distanceKm < 100) return 'AMBER';
    return 'GREEN';
  }

  // --- District Fallback (when GPS denied) ---
  const DISTRICTS = {
    'mangaluru': {lat:12.9141, lon:74.8560, label:'Mangaluru'},
    'dakshina kannada': {lat:12.9141, lon:74.8560, label:'Dakshina Kannada'},
    'udupi': {lat:13.3409, lon:74.7421, label:'Udupi'},
    'kodagu': {lat:12.3375, lon:75.8069, label:'Kodagu'},
    'mumbai': {lat:19.0760, lon:72.8777, label:'Mumbai'},
    'delhi': {lat:28.7041, lon:77.1025, label:'Delhi'},
    'guwahati': {lat:26.1445, lon:91.7362, label:'Guwahati'},
    'puttur': {lat:12.7695, lon:75.2077, label:'Puttur'},
    'sullia': {lat:12.5590, lon:75.3900, label:'Sullia'},
    'belthangady': {lat:13.0090, lon:75.3020, label:'Belthangady'},
  };
  function districtCoords(name){
    if(!name) return null;
    return DISTRICTS[name.toLowerCase().trim()] || null;
  }

  // --- Get User Location ---
  function getLocation(){
    return new Promise(resolve=>{
      if(!navigator.geolocation){
        resolve({lat:12.9141, lon:74.8560, source:'fallback-mangaluru', accuracy:'district'});
        return;
      }
      navigator.geolocation.getCurrentPosition(
        pos=> resolve({lat:pos.coords.latitude, lon:pos.coords.longitude, source:'gps', accuracy:'gps'}),
        ()=> resolve({lat:12.9141, lon:74.8560, source:'fallback-mangaluru', accuracy:'district'}),
        {timeout:8000, maximumAge:60000}
      );
    });
  }

  // --- Fetch Earthquake: USGS FDSN GeoJSON ---
  async function fetchEarthquakes(){
    // Try live
    try{
      const now = new Date();
      const past = new Date(now.getTime() - 24*60*60*1000);
      const fmt = d=> d.toISOString().split('T')[0];
      // Global + India bbox: lat 6-37, lon 68-97
      const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${fmt(past)}&endtime=${fmt(now)}&minmagnitude=2.5&minlatitude=6&maxlatitude=37&minlongitude=68&maxlongitude=97&orderby=time&limit=50`;
      const r = await fetch(url);
      if(!r.ok) throw new Error('USGS failed');
      const j = await r.json();
      const events = (j.features||[]).map(f=>({
        id: f.id,
        magnitude: f.properties.mag,
        place: f.properties.place,
        time: f.properties.time,
        timeIST: new Date(f.properties.time).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}),
        depth: f.geometry.coordinates[2],
        lat: f.geometry.coordinates[1],
        lon: f.geometry.coordinates[0],
        url: f.properties.url,
        source: 'USGS',
        review: f.properties.status || 'automatic'
      }));
      const payload = {events, fetchedAt: new Date().toISOString(), fetchedAtIST: new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}), source:'USGS+NCS-adapter'};
      localStorage.setItem(CACHE_KEY_EQ, JSON.stringify(payload));
      localStorage.setItem(CACHE_TIME_KEY, payload.fetchedAtIST);
      return payload;
    }catch(e){
      // Offline: return cache
      const cached = localStorage.getItem(CACHE_KEY_EQ);
      if(cached) return {...JSON.parse(cached), offline:true};
      return {events:[], fetchedAt:null, offline:true, error:'No internet + no cache. Showing offline SOP cards.'};
    }
  }

  // --- Enrich with distance + severity ---
  async function getEarthquakeWithDistance(userLat, userLon){
    const data = await fetchEarthquakes();
    data.events = data.events.map(ev=>{
      const dist = haversine(userLat, userLon, ev.lat, ev.lon);
      return {...ev, distanceKm: Math.round(dist), severity: eqSeverity(ev.magnitude, dist)};
    }).sort((a,b)=> a.distanceKm - b.distanceKm);
    return data;
  }

  // --- Volcano: Barren Island + Reference List (Offline-first) ---
  const VOLCANOES = [
    {id:'barren-island', name:'Barren Island', country:'India - Andaman Sea', lat:12.278, lon:93.858, level:'NORMAL', lastUpdate:'Reference list - check USGS/Smithsonian for live'},
    {id:'mayon', name:'Mayon', country:'Philippines', lat:13.256, lon:123.685, level:'ADVISORY', lastUpdate:'Reference list'},
    {id:'merapi', name:'Merapi', country:'Indonesia', lat:-7.542, lon:110.442, level:'WATCH', lastUpdate:'Reference list'},
    {id:'fuji', name:'Mount Fuji', country:'Japan', lat:35.3606, lon:138.7274, level:'NORMAL', lastUpdate:'Reference list'},
  ];
  function getVolcanoStatus(userLat, userLon){
    return VOLCANOES.map(v=>{
      const dist = haversine(userLat, userLon, v.lat, v.lon);
      const near = dist < 300;
      return {...v, distanceKm: Math.round(dist), near, mode: near ? 'ALERT MODE' : 'TRAVEL & ASHFALL PREPAREDNESS MODE'};
    }).sort((a,b)=> a.distanceKm - b.distanceKm);
  }

  // --- Render Helpers ---
  function severityColor(s){
    return s==='RED' ? '#D32F2F' : s==='AMBER' ? '#F57C00' : '#388E3C';
  }

  window.KavachGeo = {
    haversine, eqSeverity, districtCoords, getLocation,
    fetchEarthquakes, getEarthquakeWithDistance,
    getVolcanoStatus, severityColor, VOLCANOES
  };

})();

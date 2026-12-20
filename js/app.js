// KAVACH MITRA - COMMON LOADER - Loads in all shields - Do not edit below
(function(){
  if(window.__mitraLoaderLoaded) return; window.__mitraLoaderLoaded = true;
  function loadMitra(){
    if(document.querySelector('script[src*="mitra.js"]')) return;
    var s = document.createElement('script');
    s.src = 'js/mitra.js';
    s.defer = true;
    document.head.appendChild(s);
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', loadMitra);
  } else {
    loadMitra();
  }
  // Backup: also try on full load - fixes Maa slow page
  window.addEventListener('load', loadMitra);
})();

// --- YOUR OLD app.js CODE BELOW THIS LINE - DO NOT DELETE ---

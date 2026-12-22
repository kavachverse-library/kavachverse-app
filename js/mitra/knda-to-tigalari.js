// js/mitra/knda-to-tigalari.js
// Kannada (U+0C80..U+0CFF) -> Tulu-Tigalari (U+11380..U+113FF)
// Deterministic transliterator - OFFLINE, no internet needed
// Source of truth: tul_knda -> tul_tutg

(function(){
  'use strict';

  // --- Independent Vowels ---
  const VOWELS = {
    '\u0C85': '\u11380', // A
    '\u0C86': '\u11381', // AA
    '\u0C87': '\u11382', // I
    '\u0C88': '\u11383', // II
    '\u0C89': '\u11384', // U
    '\u0C8A': '\u11385', // UU
    '\u0C8B': '\u11386', // RU - best effort
    '\u0C8C': '\u11387', // LRU - best effort
    '\u0C8E': '\u1138B', // E
    '\u0C8F': '\u1138B', // EE -> E in Tigalari (per spec)
    '\u0C90': '\u1138E', // AI
    '\u0C92': '\u11390', // O
    '\u0C93': '\u11390', // OO -> O (per spec)
    '\u0C94': '\u11391', // AU
    '\u0C83': '\u1137E', // Anusvara-like / Visarga fallback
    '\u0C82': '\u1137F', // Anusvara
    '\u0C81': '\u1137E', // Chandrabindu
  };

  // --- Consonants: U+0C95 -> U+11392 sequentially to U+0CB9 -> U+113B2 ---
  const CONSONANTS = {};
  const startKnda = 0x0C95;
  const startTutg = 0x11392;
  for(let i=0;i<=0x0CB9-0x0C95;i++){
    CONSONANTS[String.fromCharCode(startKnda+i)] = String.fromCharCode(startTutg+i);
  }
  // Specials per spec
  CONSONANTS['\u0CB3'] = '\u113B3'; // LLA
  CONSONANTS['\u0CB1'] = '\u113B4'; // RRA

  // --- Vowel Signs / Matras ---
  const MATRAS = {
    '\u0CBE': '\u113B8', // AA sign
    '\u0CBF': '\u113B9', // I sign
    '\u0CC0': '\u113BA', // II sign
    '\u0CC1': '\u113BB', // U sign
    '\u0CC2': '\u113BC', // UU sign
    '\u0CC3': '\u113BD', // RU sign
    '\u0CC4': '\u113BE', // RUU sign
    '\u0CC6': '\u113C2', // E sign
    '\u0CC7': '\u113C2', // EE sign -> E
    '\u0CC8': '\u113C5', // AI sign
    '\u0CCA': '\u113C7', // O sign
    '\u0CCB': '\u113C7', // OO sign -> O
    '\u0CCC': '\u113C8', // AU sign
    '\u0C81': '\u1137E',
    '\u0C82': '\u1137F',
    '\u0C83': '\u1137E',
  };

  const VIRAMA_KNDA = '\u0CCD';
  const CONJOINER_TUTG = '\u113D0'; // Conjoiner before consonant
  const VIRAMA_FINAL_1 = '\u113CE';
  const VIRAMA_FINAL_2 = '\u113CF';

  function isKndaConsonant(ch){
    return CONSONANTS[ch] !== undefined;
  }

  function kannadaToTigalari(input){
    if(!input) return '';
    let text = String(input).normalize('NFC');
    let out = '';
    for(let i=0;i<text.length;i++){
      const ch = text[i];
      const next = text[i+1];

      // Virama handling
      if(ch === VIRAMA_KNDA){
        // If next is consonant -> conjoiner
        if(next && isKndaConsonant(next)){
          out += CONJOINER_TUTG;
        } else {
          // Word-final / before space / punctuation -> final virama
          out += VIRAMA_FINAL_1;
        }
        continue;
      }

      if(VOWELS[ch]){ out += VOWELS[ch]; continue; }
      if(CONSONANTS[ch]){ out += CONSONANTS[ch]; continue; }
      if(MATRAS[ch]){ out += MATRAS[ch]; continue; }

      // Keep digits, spaces, punctuation, English as-is
      out += ch;
    }
    return out;
  }

  // Auto-fix glossary: tul_knda -> tul_tutg if missing/wrong
  function fixGlossary(glossary){
    if(!glossary || !glossary.phrases) return glossary;
    glossary.phrases.forEach(p=>{
      if(p.tul_knda){
        p.tul_tutg_auto = kannadaToTigalari(p.tul_knda);
        // If tul_tutg is empty, use auto
        if(!p.tul_tutg) p.tul_tutg = p.tul_tutg_auto;
      }
    });
    return glossary;
  }

  // Expose globally
  window.KavachTigalari = {
    kannadaToTigalari,
    kndaToTigalari: kannadaToTigalari,
    fixGlossary,
    version: '1.0.0'
  };

  // For tulu-test.html quick test
  // console.log(KavachTigalari.kannadaToTigalari('ತುಳು'));

})();

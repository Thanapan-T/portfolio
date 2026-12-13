/* English only. The TH / EN toggle was removed (the Thai dictionary is in the
   git history of this file). The Thai .l-th blocks in the pages stay hidden by
   CSS because <html lang> is "en". */
(() => {
  document.documentElement.lang = 'en';
  try { localStorage.removeItem('site-lang'); } catch (e) {}   /* forget an old "TH" choice */
  window.tr = s => s;                                          /* used by site.js for button labels */
})();

(function(){
  'use strict';

  // Lightweight shim that delegates to main.js behavior (keeps previous layout link working)
  // If you prefer, remove this file and update _layouts/default.html to reference /assets/js/main.js instead.

  // Try to load /assets/js/main.js dynamically
  try {
    var s = document.createElement('script');
    s.src = (function(){
      // Build a relative path that works when served from Jekyll
      return '/assets/js/main.js';
    })();
    s.defer = true;
    document.head.appendChild(s);
  } catch (e) {
    // silent fallback
    console.error('Failed to load main.js shim', e);
  }
})();

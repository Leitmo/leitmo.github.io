// Solo en la versión web (site/app). iPhone/iPad: Safari no deja poner la web a pantalla completa
// en el iPhone; la forma es abrirla desde un icono en la pantalla de inicio (modo app, sin barras).
// - Abierta desde el icono: se oculta el botón "Pantalla completa" (ya lo está).
// - En Safari: aviso pequeño (se puede cerrar) que explica cómo añadir el icono.
// - iPhone en Safari: el botón "Pantalla completa" muestra ese aviso en vez de un error.
// - iPad en Safari: el botón funciona (Safari del iPad sí permite pantalla completa).
(function () {
  var ua = navigator.userAgent || '';
  var iPhone = /iPhone|iPod/.test(ua);
  var iPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!iPhone && !iPad) return;
  var standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  var T = {
    es: ['Para verla a pantalla completa, como una app:', 'pulsa Compartir', 'y luego «Añadir a pantalla de inicio». Después ábrela desde el icono de Leitmo.', 'Entendido'],
    en: ['To use it full screen, like an app:', 'tap Share', 'then “Add to Home Screen”. Then open it from the Leitmo icon.', 'Got it'],
    fr: ['Pour l’utiliser en plein écran, comme une appli :', 'touche Partager', 'puis « Sur l’écran d’accueil ». Ensuite, ouvre-la depuis l’icône Leitmo.', 'Compris'],
    de: ['Für Vollbild wie bei einer App:', 'tippe auf Teilen', 'und dann „Zum Home-Bildschirm“. Danach über das Leitmo-Symbol öffnen.', 'Verstanden'],
  };
  function lang() {
    var l = '';
    try { l = localStorage.getItem('cz_lang') || ''; } catch (e) {}
    l = (l || navigator.language || 'es').slice(0, 2).toLowerCase();
    return T[l] ? l : 'en';
  }
  var SHARE = '<svg viewBox="0 0 24 24" width="20" height="20" style="vertical-align:-4px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2"/></svg>';
  function tip() {
    if (document.getElementById('cz-ios')) return;
    var t = T[lang()], d = document.createElement('div');
    d.id = 'cz-ios';
    d.setAttribute('style', 'position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;' +
      'width:min(460px,calc(100% - 24px));background:#1e1a55;color:#fff;border:1.5px solid #ffffff40;border-radius:16px;padding:14px 16px;' +
      'box-shadow:0 12px 34px #0008;font:15px/1.45 system-ui,-apple-system,sans-serif;display:flex;gap:12px;align-items:flex-start');
    d.innerHTML = '<img src="icon.svg" alt="" style="width:40px;height:40px;border-radius:10px;flex:none">' +
      '<div style="flex:1"><b>' + t[0] + '</b><br>' + t[1] + ' ' + SHARE + ' ' + t[2] +
      '<div style="text-align:right;margin-top:8px"><button style="background:#ffc531;color:#17153a;border:0;border-radius:999px;padding:6px 16px;font:700 14px system-ui">' + t[3] + '</button></div></div>';
    d.querySelector('button').onclick = function () {
      d.remove();
      try { localStorage.setItem('cz_ios_tip', '1'); } catch (e) {}
    };
    document.body.appendChild(d);
  }
  window.addEventListener('load', function () {
    var fs = document.getElementById('fs');
    if (standalone) { if (fs) fs.style.display = 'none'; return; }
    var canFs = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
    if (fs && (iPhone || !canFs)) fs.onclick = tip;
    var seen = false;
    try { seen = localStorage.getItem('cz_ios_tip') === '1'; } catch (e) {}
    if (!seen) setTimeout(tip, 2500);
  });
})();

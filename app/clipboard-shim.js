// Hace que navigator.clipboard.writeText funcione dentro de la app empaquetada.
// - Android (Capacitor): usa el plugin nativo @capacitor/clipboard.
// - Si no hay API disponible: recurre a document.execCommand('copy').
// El juego no se modifica: sigue llamando a navigator.clipboard.writeText().
(function () {
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('execCommand copy failed'));
      } catch (e) { reject(e); }
    });
  }

  var cap = window.Capacitor;
  var isNative = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  var nativeClip = isNative && ((cap.Plugins && cap.Plugins.Clipboard) || (cap.registerPlugin && cap.registerPlugin('Clipboard')));
  var original = navigator.clipboard && navigator.clipboard.writeText
    ? navigator.clipboard.writeText.bind(navigator.clipboard) : null;

  function writeText(text) {
    text = String(text);
    if (nativeClip) {
      return nativeClip.write({ string: text }).then(function () {}, function () { return legacyCopy(text); });
    }
    if (original) {
      return original(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  try {
    if (navigator.clipboard) {
      Object.defineProperty(navigator.clipboard, 'writeText', { value: writeText, configurable: true });
    } else {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: writeText }, configurable: true });
    }
  } catch (e) { /* si no se puede sustituir, queda el comportamiento original */ }
})();

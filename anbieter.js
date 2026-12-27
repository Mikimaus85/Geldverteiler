/* Anbieter-Angaben für Impressum, Datenschutzerklärung und Nutzungsbedingungen.
   Ändern auf GitHub: Datei antippen → Stift-Symbol → Werte zwischen den '…' ersetzen → „Commit changes“.
   Pflicht nach § 5 DDG: vollständiger Name, ladungsfähige Anschrift (kein Postfach) und E-Mail-Adresse.
   phone: Neben der E-Mail-Adresse verlangt § 5 DDG einen zweiten schnellen Kontaktweg. Am sichersten ist eine Telefonnummer.
   ustid / widnr: nur eintragen, wenn du eine USt-IdNr. oder Wirtschafts-Identifikationsnummer hast. Dann ist die Angabe Pflicht.    googleClientId: deine Google-Client-ID (endet auf .apps.googleusercontent.com). Ist sie eingetragen, können Kunden den
     Geräte-Abgleich ohne eigene Google-Einrichtung nutzen. Eine Client-ID ist kein Geheimnis. Leer lassen = jeder braucht eine eigene. */
window.GV_VENDOR={
  name:'Miroslav Bojanic',
  street:'Auf den Hirtenwiesen 7',
  city:'63165 Mühlheim am Main',
  mail:'bojanicm041285@gmail.com',
  phone:'01520 9028681',
  ustid:'',
  widnr:'',
  googleClientId:'',
  web:'https://mikimaus85.github.io/Geldverteiler/'
};
(function(){var V=window.GV_VENDOR;if(typeof document==='undefined')return;var f=function(){document.querySelectorAll('[data-v]').forEach(function(e){var k=e.getAttribute('data-v'),v=V[k];if(v){e.textContent=v;if(String(v).charAt(0)!=='[')e.classList.remove('ph')}else if(e.hasAttribute('data-opt')){var p=e.closest('[data-row]');if(p)p.remove()}})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()})();

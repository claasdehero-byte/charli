/* Charli-Demonstrator: Befragung nach 30 Tagen
   QR-Code auf dem Merkblatt: .../charli/#tan=K7P2X9&ab=2027-02-15
   Alles nach "#" bleibt im Browser und wird nicht an den Webserver gesendet.
   tan = einmalige TAN (im Projekt aus dem Befragungssystem der Klinik)
   ab  = Freischaltdatum (Entlassung + 30 Tage)
   Demo: Es wird nichts übertragen. */
(function () {
  var KEY = 'charli-befragung';

  function parse(hash) {
    var p = new URLSearchParams((hash || '').replace(/^#/, ''));
    var tan = (p.get('tan') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 12);
    var ab = p.get('ab') || '';
    if (!tan || !/^\d{4}-\d{2}-\d{2}$/.test(ab)) return null;
    return { tan: tan, ab: ab };
  }

  function current() {
    var fromHash = parse(location.hash);
    if (fromHash) {
      try { sessionStorage.setItem(KEY, JSON.stringify(fromHash)); } catch (e) {}
      return fromHash;
    }
    try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function addDays(n) {
    var d = new Date();
    d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function daysUntil(iso) {
    var a = new Date(today() + 'T00:00:00'), b = new Date(iso + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }

  function formatDate(iso) {
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }

  function hashOf(b) { return '#tan=' + encodeURIComponent(b.tan) + '&ab=' + b.ab; }

  window.CharliBefragung = {
    current: current, hashOf: hashOf, formatDate: formatDate,
    daysUntil: daysUntil, addDays: addDays
  };
})();

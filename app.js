(function () {
  function byId(id) { return document.getElementById(id); }

  function inspectBrowser() {
    var ua = navigator.userAgent || '';
    var safari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    var browser = safari ? 'Safari' :
      (/CriOS/i.test(ua) ? 'Chrome on iOS' :
      (/FxiOS/i.test(ua) ? 'Firefox on iOS' : 'Other / unknown'));
    byId('browser').textContent = browser;
    return { browser: browser, safari: safari };
  }

  function updateProfile() {
    var device = byId('target-device').value;
    var ios = byId('target-ios').value;
    byId('device').textContent = device === 'ipad2' ?
      'iPad 2 Wi-Fi (iPad2,1) — selected' : 'Not selected';
    byId('ios').textContent = ios === 'other' ?
      'Not selected' : 'iOS ' + ios + ' — selected';
    byId('compatibility').textContent = 'Awaiting check';
    byId('engine').textContent = 'Not connected';
  }

  function showStatus(title, message, kind) {
    var box = byId('status');
    while (box.firstChild) box.removeChild(box.firstChild);
    var mark = document.createElement('span');
    mark.className = 'status-mark' + (kind ? ' ' + kind : '');
    var content = document.createElement('div');
    var heading = document.createElement('b');
    var paragraph = document.createElement('p');
    heading.textContent = title;
    paragraph.textContent = message;
    content.appendChild(heading);
    content.appendChild(paragraph);
    box.appendChild(mark);
    box.appendChild(content);
  }

  function setDiagnostic(id, ok) {
    byId(id).textContent = ok ? 'Available' : 'Unavailable';
  }

  function runDiagnostics() {
    var typed = typeof Uint8Array !== 'undefined' && typeof Int32Array !== 'undefined';
    var buffer = typeof ArrayBuffer !== 'undefined' && typeof DataView !== 'undefined';
    var webgl = false;
    try {
      var canvas = document.createElement('canvas');
      if (canvas.getContext) {
        webgl = !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
      }
    } catch (ignore) {}
    var wasm = typeof WebAssembly !== 'undefined';
    var audio = typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined';
    setDiagnostic('diag-typed', typed);
    setDiagnostic('diag-buffer', buffer);
    setDiagnostic('diag-webgl', webgl);
    setDiagnostic('diag-wasm', wasm);
    setDiagnostic('diag-audio', audio);
  }

  var detected = inspectBrowser();
  updateProfile();
  byId('target-device').addEventListener('change', updateProfile);
  byId('target-ios').addEventListener('change', updateProfile);

  byId('run').addEventListener('click', function () {
    detected = inspectBrowser();
    var device = byId('target-device').value;
    var ios = byId('target-ios').value;
    var supportedVersion = ios !== 'other' &&
      (/^8\\./.test(ios) || /^9\\./.test(ios));

    runDiagnostics();

    if (device === 'ipad2' && supportedVersion) {
      byId('device').textContent = 'iPad 2 Wi-Fi (iPad2,1) — selected';
      byId('ios').textContent = 'iOS ' + ios + ' — selected';
      byId('compatibility').textContent = 'Target profile accepted';
      byId('engine').textContent = 'Not connected';
      var browserNote = detected.safari ?
        'Safari is detected.' :
        'Safari was not detected; open this page in Safari for the intended on-device workflow.';
      showStatus('Diagnostics complete', 'Target profile accepted. ' + browserNote + ' Runtime feature results are listed below. These checks are non-invasive; no exploit was run.', '');
    } else {
      byId('compatibility').textContent = 'Profile incomplete';
      showStatus('Select a supported target', 'Choose iPad 2 Wi-Fi and the iOS version displayed in Settings → General → About.', 'warning');
    }
  });
}());

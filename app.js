(function () {
  function byId(id) { return document.getElementById(id); }

  function inspectBrowser() {
    var ua = navigator.userAgent || '';
    var safari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    var browser = safari ? 'Safari' :
      (/CriOS/i.test(ua) ? 'Chrome on iOS' :
      (/FxiOS/i.test(ua) ? 'Firefox on iOS' : 'Other / unknown'));
    byId('browser').textContent = browser;
    return { browser: browser, safari: safari, userAgent: ua };
  }

  var lastEngineResult = null;

  function updateProfile() {
    var device = byId('target-device').value;
    var ios = byId('target-ios').value;
    byId('device').textContent = device === 'ipad2' ?
      'iPad 2 Wi-Fi (iPad2,1) — selected' : 'Not selected';
    byId('ios').textContent = ios === 'other' ?
      'Not selected' : 'iOS ' + ios + ' — selected';
    byId('compatibility').textContent = 'Awaiting check';
    byId('engine').textContent = 'Foundation ready · exploit absent';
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

  function runDiagnostics(environment) {
    setDiagnostic('diag-typed', environment.typedArrays);
    setDiagnostic('diag-buffer', environment.arrayBuffer);
    setDiagnostic('diag-webgl', environment.webgl);
    setDiagnostic('diag-wasm', environment.webAssembly);
    setDiagnostic('diag-audio', environment.webAudio);
  }

  function copyReport() {
    var lines = [
      'KOASTA iDevice diagnostic report',
      'Device profile: ' + byId('target-device').value,
      'iOS profile: ' + byId('target-ios').value,
      'Browser: ' + byId('browser').textContent,
      'Compatibility: ' + byId('compatibility').textContent,
      'JavaScript typed arrays: ' + byId('diag-typed').textContent,
      'ArrayBuffer / DataView: ' + byId('diag-buffer').textContent,
      'WebGL: ' + byId('diag-webgl').textContent,
      'WebAssembly: ' + byId('diag-wasm').textContent,
      'Web Audio: ' + byId('diag-audio').textContent,
      'User agent: ' + (navigator.userAgent || 'Unavailable'),
      'Jailbreak engine: ' + (lastEngineResult ? lastEngineResult.stage + ' / ' + lastEngineResult.exploitModule : 'foundation ready / exploit not integrated'),
      'Engine version: ' + (lastEngineResult ? lastEngineResult.version : '0.1.0-foundation'),
      'No exploit was run; no device state was changed.'
    ];
    var field = document.createElement('textarea');
    field.value = lines.join('\n');
    field.setAttribute('readonly', 'readonly');
    field.style.position = 'absolute';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (ignore) {}
    document.body.removeChild(field);
    if (copied) {
      showStatus('Report copied', 'Paste the diagnostic report into this chat so we can inspect the Safari environment.', '');
    } else {
      showStatus('Copy unavailable', 'This Safari build did not confirm copying. You can still send the visible diagnostic values manually.', 'warning');
    }
  }

  var detected = inspectBrowser();
  updateProfile();
  byId('target-device').addEventListener('change', updateProfile);
  byId('target-ios').addEventListener('change', updateProfile);
  byId('copy-report').addEventListener('click', copyReport);

  byId('run').addEventListener('click', function () {
    detected = inspectBrowser();
    var device = byId('target-device').value;
    var ios = byId('target-ios').value;

    if (!window.KoastaEngine) {
      showStatus('Engine unavailable', 'The engine foundation script did not load. Refresh the page and try again.', 'warning');
      return;
    }

    lastEngineResult = window.KoastaEngine.initialize({ device: device, ios: ios });
    runDiagnostics(lastEngineResult.environment);

    if (lastEngineResult.target.acceptedForResearch) {
      byId('device').textContent = 'iPad 2 Wi-Fi (iPad2,1) — selected';
      byId('ios').textContent = 'iOS ' + ios + ' — selected';
      byId('compatibility').textContent = 'Research profile recognized';
      byId('engine').textContent = 'Foundation ready · exploit absent';
      var browserNote = detected.safari ?
        'Safari is detected.' :
        'Safari was not detected; open this page in Safari for the intended on-device workflow.';
      showStatus('Engine foundation ready', 'Research profile recognized. ' + browserNote + ' The modular engine initialized successfully; exploit, bootstrap and untether modules are not integrated. No exploit was run.', '');
    } else {
      byId('compatibility').textContent = 'Profile incomplete';
      byId('engine').textContent = 'Foundation ready · awaiting target';
      showStatus('Select a supported target', 'Choose iPad 2 Wi-Fi and one of the listed firmware profiles shown in Settings → General → About.', 'warning');
    }
  });
}());

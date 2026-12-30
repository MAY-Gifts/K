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
    byId('carbon-evidence').textContent = 'Not assessed';
    byId('engine').textContent = 'Compatibility module ready · exploit absent';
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

  function renderResearch(assessment) {
    var host = byId('research-findings');
    if (!host || !assessment) return;
    while (host.firstChild) host.removeChild(host.firstChild);
    for (var i = 0; i < assessment.findings.length; i++) {
      var item = assessment.findings[i];
      var row = document.createElement('div');
      row.className = 'detail-row';
      var title = document.createElement('span');
      var state = document.createElement('b');
      title.textContent = item.title;
      state.textContent = item.state;
      row.appendChild(title);
      row.appendChild(state);
      var note = document.createElement('p');
      note.className = 'diag-intro';
      note.textContent = item.summary + ' ' + item.boundary;
      host.appendChild(row);
      host.appendChild(note);
    }
    var conclusion = document.createElement('p');
    conclusion.className = 'notice';
    conclusion.textContent = assessment.conclusion;
    host.appendChild(conclusion);
  }

  function copyReport() {
    var lines = [
      'KOASTA iDevice diagnostic report',
      'Device profile: ' + byId('target-device').value,
      'iOS profile: ' + byId('target-ios').value,
      'Browser: ' + byId('browser').textContent,
      'Compatibility: ' + byId('compatibility').textContent,
      'Carbon evidence: ' + byId('carbon-evidence').textContent,
      'Exploit pathway assessment: ' + (lastEngineResult && lastEngineResult.research ? lastEngineResult.research.conclusion : 'Not assessed'),
      'JavaScript typed arrays: ' + byId('diag-typed').textContent,
      'ArrayBuffer / DataView: ' + byId('diag-buffer').textContent,
      'WebGL: ' + byId('diag-webgl').textContent,
      'WebAssembly: ' + byId('diag-wasm').textContent,
      'Web Audio: ' + byId('diag-audio').textContent,
      'User agent: ' + (navigator.userAgent || 'Unavailable'),
      'Engine version: ' + (lastEngineResult ? lastEngineResult.version : '0.2.0-compatibility'),
      'Exploit module: not integrated',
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
    renderResearch(lastEngineResult.research);

    if (lastEngineResult.target.acceptedForResearch) {
      var compatibility = lastEngineResult.compatibility;
      byId('device').textContent = compatibility.target.name + ' (' + compatibility.target.modelIdentifier + ') — selected';
      byId('ios').textContent = 'iOS ' + ios + ' — selected';
      byId('compatibility').textContent = 'Documented target class';
      byId('carbon-evidence').textContent = 'Carbon lists 32-bit iOS 8.0–9.3.6';
      byId('engine').textContent = 'Research manifest ready · exploit absent';
      var browserNote = detected.safari ?
        'Safari is detected.' :
        'Safari was not detected; open this page in Safari for the intended on-device workflow.';
      showStatus('Research assessment ready', 'The selected profile falls within Carbon’s documented target class. ' + browserNote + ' The exploit pathway is now separated into documented and unverified stages. No exploit was run.', '');
    } else {
      byId('compatibility').textContent = 'Profile incomplete';
      byId('carbon-evidence').textContent = 'Not matched';
      byId('engine').textContent = 'Research manifest ready · awaiting target';
      showStatus('Select a supported target', 'Choose iPad 2 Wi-Fi and one of the listed firmware profiles shown in Settings → General → About.', 'warning');
    }
  });
}());

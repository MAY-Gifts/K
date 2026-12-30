(function () {
  function byId(id) { return document.getElementById(id); }

  function inspectBrowser() {
    var ua = navigator.userAgent || '';
    var safari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    var browser = safari ? 'Safari' :
      (/CriOS/i.test(ua) ? 'Chrome on iOS' :
      (/FxiOS/i.test(ua) ? 'Firefox on iOS' : 'Other / unknown'));
    var match = ua.match(/(?:CPU (?:iPhone )?OS|iPhone OS|OS)\s*(\d+[._]\d+(?:[._]\d+)?)/i);
    var detectedVersion = match ? match[1].replace(/_/g, '.') : 'Unknown';
    var uaHasIPad = /iPad/i.test(ua);
    var family = uaHasIPad ? 'iPad detected' :
      (/iPhone|iPod/i.test(ua) ? 'iPhone / iPod detected' : 'Not identified automatically');
    byId('browser').textContent = browser;
    return { browser: browser, safari: safari, detectedVersion: detectedVersion, family: family };
  }

  function updateProfile() {
    var device = byId('target-device').value;
    var ios = byId('target-ios').value;
    var deviceLabel = device === 'ipad2' ? 'iPad 2 Wi-Fi (iPad2,1) — selected' : 'Not confirmed';
    var iosLabel = ios === 'other' ? 'Not confirmed' : 'iOS ' + ios + ' — selected';
    byId('device').textContent = deviceLabel;
    byId('ios').textContent = iosLabel;
    byId('compatibility').textContent = 'Awaiting check';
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

  var detected = inspectBrowser();
  updateProfile();
  byId('target-device').addEventListener('change', updateProfile);
  byId('target-ios').addEventListener('change', updateProfile);

  byId('run').addEventListener('click', function () {
    detected = inspectBrowser();
    var device = byId('target-device').value;
    var ios = byId('target-ios').value;
    var validVersion = ios !== 'other' && (
      /^8\./.test(ios) || /^9\./.test(ios)
    );

    if (!detected.safari) {
      byId('compatibility').textContent = 'Safari required';
      showStatus('Open in Safari', 'This page is not detecting Safari. Open it in Safari on the iPad, then run the check again. No jailbreak was attempted.', 'warning');
      return;
    }

    if (device === 'ipad2' && validVersion) {
      byId('device').textContent = 'iPad 2 Wi-Fi (iPad2,1) — user confirmed';
      byId('ios').textContent = 'iOS ' + ios + ' — user confirmed';
      byId('compatibility').textContent = 'Target profile matches research range';
      showStatus('Target profile confirmed', 'Safari is active and the manually selected iPad 2 / iOS ' + ios + ' profile is within this project’s legacy research range. The browser cannot verify the hardware model. No exploit was run and iOS was not changed.', 'warning');
    } else {
      byId('compatibility').textContent = 'Needs manual review';
      showStatus('Target needs review', 'Select the device and iOS version exactly as shown in Settings → General → About. This check does not identify hardware or run a jailbreak.', 'warning');
    }
  });
}());

(function () {
  function byId(id) { return document.getElementById(id); }

  function inspectBrowser() {
    var ua = navigator.userAgent || '';
    var platform = navigator.platform || '';
    var touchPoints = navigator.maxTouchPoints || 0;
    var isIPad = /iPad/i.test(ua) || (platform === 'MacIntel' && touchPoints > 1);
    var isIPhone = /iPhone|iPod/i.test(ua);
    var match = ua.match(/OS (\\d+[._]\\d+(?:[._]\\d+)?)/i);
    var version = match ? match[1].replace(/_/g, '.') : 'Unknown';
    var safari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    var browser = safari ? 'Safari' :
      (/CriOS/i.test(ua) ? 'Chrome on iOS' :
      (/FxiOS/i.test(ua) ? 'Firefox on iOS' : 'Other / unknown'));
    var family = isIPad ? 'iPad' : (isIPhone ? 'iPhone / iPod' : 'Not identified as iOS');
    var targetVersion = version === '9.3.5' || version === '9.3.6' ||
      /^8\\./.test(version) || /^9\\.[0-2](?:\\.|$)/.test(version);
    var supported = (isIPad || isIPhone) && targetVersion;

    byId('device').textContent = family;
    byId('ios').textContent = version === 'Unknown' ? version : 'iOS ' + version;
    byId('browser').textContent = browser;
    byId('compatibility').textContent = supported ? 'Within stated range' : 'Unconfirmed / outside range';
    return { family: family, version: version, browser: browser, supported: supported, safari: safari };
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

  var current = inspectBrowser();
  byId('run').addEventListener('click', function () {
    current = inspectBrowser();
    if (!current.safari) {
      showStatus('Open in Safari', 'For the intended legacy-device workflow, open this page in Safari on the iOS device. This check has not run a jailbreak.', 'warning');
      return;
    }
    if (current.supported) {
      showStatus('Compatibility check complete', 'This browser reports an iOS device in the stated 32-bit-era firmware range. KOASTA has no verified jailbreak engine connected yet, so no exploit was run and iOS was not changed.', 'warning');
    } else {
      showStatus('Device needs review', 'The browser could not confirm a supported iOS device and firmware combination. No jailbreak was attempted.', 'warning');
    }
  });
}());

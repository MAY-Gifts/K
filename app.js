(function () {
  function byId(id) {
    return document.getElementById(id);
  }

  var deviceSelect = byId('device');
  var iosSelect = byId('ios');
  var result = byId('result');

  function detectEnvironment() {
    var ua = navigator.userAgent || '';
    var platform = navigator.platform || '';
    var touchPoints = navigator.maxTouchPoints || 0;
    var isIPad = /iPad/i.test(ua) || (platform === 'MacIntel' && touchPoints > 1);
    var isIPhoneOrIPod = /iPhone|iPod/i.test(ua);
    var osMatch = ua.match(/OS (\d+[._]\d+(?:[._]\d+)?)/i);
    var iosVersion = osMatch ? osMatch[1].replace(/_/g, '.') : null;
    var isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    var browser = isSafari ? 'Safari' :
      (/CriOS/i.test(ua) ? 'Chrome on iOS' :
      (/FxiOS/i.test(ua) ? 'Firefox on iOS' :
      (/EdgiOS/i.test(ua) ? 'Edge on iOS' : 'Browser not identified')));
    var screenSize = window.screen ? window.screen.width + ' × ' + window.screen.height + ' px' : 'Unavailable';
    var i;
    var matchingOption = null;

    byId('detected-device').textContent = isIPad ? 'iPad' : (isIPhoneOrIPod ? 'iPhone / iPod touch' : 'Not identified as an iPad');
    byId('detected-ios').textContent = iosVersion ? 'iOS ' + iosVersion : 'Version not exposed';
    byId('detected-browser').textContent = browser;
    byId('detected-screen').textContent = screenSize;
    byId('detected-hardware').textContent = 'Not exposed by Safari';
    byId('detected-hardware').className = 'unknown';

    if (iosVersion === '9.3.5' || iosVersion === '9.3.6') {
      for (i = 0; i < iosSelect.options.length; i++) {
        if (iosSelect.options[i].value === iosVersion) {
          matchingOption = iosSelect.options[i];
          break;
        }
      }
      if (matchingOption) iosSelect.value = iosVersion;
    } else if (iosVersion) {
      iosSelect.value = 'other';
    } else {
      iosSelect.value = 'auto';
    }

    return { isIPad: isIPad, iosVersion: iosVersion, browser: browser, isSafari: isSafari };
  }

  function showResult(title, message, tone) {
    while (result.firstChild) {
      result.removeChild(result.firstChild);
    }

    var dot = document.createElement('span');
    dot.className = 'result-dot' + (tone ? ' ' + tone : '');

    var content = document.createElement('div');
    var heading = document.createElement('b');
    var paragraph = document.createElement('p');

    heading.textContent = title;
    paragraph.textContent = message;
    content.appendChild(heading);
    content.appendChild(paragraph);
    result.appendChild(dot);
    result.appendChild(content);
  }

  function checkCompatibility() {
    var environment = detectEnvironment();
    var selectedVersion = iosSelect.value === 'auto' ? environment.iosVersion : iosSelect.value;
    var targetModel = deviceSelect.value === 'ipad21';
    var supportedVersion = selectedVersion === '9.3.5' || selectedVersion === '9.3.6';

    if (targetModel && supportedVersion) {
      showResult(
        'Target matches the initial research scope',
        'Your selected model is iPad2,1 and the firmware is iOS ' + selectedVersion + '. This is a manually confirmed model/version match only. Safari cannot verify the hardware identifier, and no jailbreak engine is connected.',
        'success'
      );
    } else if (targetModel && !selectedVersion) {
      showResult(
        'Firmware needs confirmation',
        'The selected model is iPad2,1, but Safari did not expose a usable iOS version. Check Settings > General > About and select the installed version.',
        'warning'
      );
    } else {
      showResult(
        'Outside the initial research scope',
        'This build is currently focused on iPad2,1 running iOS 9.3.5 or 9.3.6. No jailbreak operation will be attempted.',
        'warning'
      );
    }
  }

  byId('rescan').addEventListener('click', function () {
    detectEnvironment();
    showResult('Browser scan refreshed', 'The environment details above were read locally from this browser.', 'success');
  });

  byId('check').addEventListener('click', checkCompatibility);

  byId('confirm-hardware').addEventListener('change', function () {
    byId('hardware-status').textContent = this.checked
      ? 'User-confirmed profile. Safari itself cannot independently read the internal identifier.'
      : 'Profile is a working assumption until you confirm it on the iPad.';
  });

  function showRouteResult(title, message, tone) {
    var container = byId('route-result');
    while (container.firstChild) container.removeChild(container.firstChild);
    var dot = document.createElement('span');
    dot.className = 'result-dot ' + (tone || 'warning');
    var content = document.createElement('div');
    var heading = document.createElement('b');
    var paragraph = document.createElement('p');
    heading.textContent = title;
    paragraph.textContent = message;
    content.appendChild(heading);
    content.appendChild(paragraph);
    container.appendChild(dot);
    container.appendChild(content);
  }

  byId('route-check').addEventListener('click', function () {
    var route = byId('install-route').value;
    if (route === 'computer') {
      showRouteResult(
        'Most reliable documented route — external computer required',
        'The Phoenix project documents downloading its IPA, signing and installing it with a computer-based sideloading tool over USB, then trusting the developer profile on the iPad. The official page currently names Cydia Impactor. This route still depends on a signing workflow and credentials accepted by that tool; we have not tested current tool compatibility.',
        'warning'
      );
    } else if (route === 'ota') {
      showRouteResult(
        'Possible only with a currently valid signed distribution',
        'An OTA manifest alone cannot sign an IPA. The app must already be signed with a valid provisioning profile and certificate. Enterprise certificates can be revoked, and we have not verified a trustworthy active Phoenix OTA distribution. Do not install unknown configuration profiles or certificates.',
        'warning'
      );
    } else {
      showRouteResult(
        'Not a viable installation route by itself',
        'Safari cannot create an Apple code signature, provision the app, or install an unsigned IPA as a trusted app. The Phoenix project documents a signed-app installation step. A website-only page cannot replace that requirement.',
        'warning'
      );
    }
  });

  byId('engine-check').addEventListener('click', function () {
    var selectedVersion = iosSelect.value === 'auto' ? detectEnvironment().iosVersion : iosSelect.value;
    var modelMatches = deviceSelect.value === 'ipad21';
    var firmwareMatches = selectedVersion === '9.3.5' || selectedVersion === '9.3.6';
    var hardwareConfirmed = byId('confirm-hardware').checked;

    while (byId('engine-result').firstChild) {
      byId('engine-result').removeChild(byId('engine-result').firstChild);
    }

    var dot = document.createElement('span');
    dot.className = 'result-dot ' + (modelMatches && firmwareMatches && hardwareConfirmed ? 'success' : 'warning');
    var content = document.createElement('div');
    var heading = document.createElement('b');
    var paragraph = document.createElement('p');

    if (modelMatches && firmwareMatches && hardwareConfirmed) {
      heading.textContent = 'Phoenix compatibility match — installation still blocked';
      paragraph.textContent = 'Your manually confirmed profile matches the documented Phoenix target. The signed Phoenix app is not installed, and this browser cannot sign or install the jailbreak app. No exploit was run.';
    } else if (modelMatches && firmwareMatches) {
      heading.textContent = 'Likely compatibility match — confirm the hardware';
      paragraph.textContent = 'The selected model and firmware match Phoenix research support. Confirm the model in Settings > General > About before proceeding. The signed app is not installed.';
    } else {
      heading.textContent = 'Target profile needs correction';
      paragraph.textContent = 'Select iPad 2 Wi-Fi (iPad2,1) and iOS 9.3.5 or 9.3.6 to assess the Phoenix target. No jailbreak operation was attempted.';
    }

    heading.textContent = heading.textContent;
    content.appendChild(heading);
    content.appendChild(paragraph);
    byId('engine-result').appendChild(dot);
    byId('engine-result').appendChild(content);
  });
  detectEnvironment();
}());
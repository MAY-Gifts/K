(() => {
  const $ = (selector) => document.querySelector(selector);

  const deviceSelect = $('#device');
  const iosSelect = $('#ios');
  const result = $('#result');

  function detectEnvironment() {
    const ua = navigator.userAgent || '';
    const platform = navigator.platform || '';
    const isIPad = /iPad/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isIPhoneOrIPod = /iPhone|iPod/i.test(ua);
    const osMatch = ua.match(/OS (\d+[._]\d+(?:[._]\d+)?)/i);
    const iosVersion = osMatch ? osMatch[1].replace(/_/g, '.') : null;
    const isSafari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    const browser = isSafari ? 'Safari' : (/CriOS/i.test(ua) ? 'Chrome on iOS' : (/FxiOS/i.test(ua) ? 'Firefox on iOS' : (/EdgiOS/i.test(ua) ? 'Edge on iOS' : 'Browser not identified')));
    const screenSize = window.screen ? window.screen.width + ' × ' + window.screen.height + ' px' : 'Unavailable';

    $('#detected-device').textContent = isIPad ? 'iPad' : (isIPhoneOrIPod ? 'iPhone / iPod touch' : 'Not identified as an iPad');
    $('#detected-ios').textContent = iosVersion ? 'iOS ' + iosVersion : 'Version not exposed';
    $('#detected-browser').textContent = browser;
    $('#detected-screen').textContent = screenSize;
    $('#detected-hardware').textContent = 'Not exposed by Safari';
    $('#detected-hardware').classList.add('unknown');

    if (iosVersion && ['9.3.5', '9.3.6'].includes(iosVersion)) {
      const matchingOption = Array.from(iosSelect.options).find((option) => option.value === iosVersion);
      if (matchingOption) iosSelect.value = iosVersion;
    } else if (iosVersion) {
      iosSelect.value = 'other';
    } else {
      iosSelect.value = 'auto';
    }

    return { isIPad, iosVersion, browser, isSafari };
  }

  function showResult(title, message, tone) {
    result.replaceChildren();
    const dot = document.createElement('span');
    dot.className = 'result-dot' + (tone ? ' ' + tone : '');
    const content = document.createElement('div');
    const heading = document.createElement('b');
    const paragraph = document.createElement('p');
    heading.textContent = title;
    paragraph.textContent = message;
    content.append(heading, paragraph);
    result.append(dot, content);
  }

  function checkCompatibility() {
    const environment = detectEnvironment();
    const selectedVersion = iosSelect.value === 'auto' ? environment.iosVersion : iosSelect.value;
    const targetModel = deviceSelect.value === 'ipad21';
    const supportedVersion = ['9.3.5', '9.3.6'].includes(selectedVersion);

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

  $('#rescan').addEventListener('click', () => {
    detectEnvironment();
    showResult('Browser scan refreshed', 'The environment details above were read locally from this browser.', 'success');
  });

  $('#check').addEventListener('click', checkCompatibility);
  detectEnvironment();
})();

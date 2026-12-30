(function (global) {
  'use strict';

  var VERSION = '0.1.0-foundation';
  var KNOWN_IOS_PROFILES = {
    '9.3.5': true,
    '9.3.6': true,
    '9.3.4': true,
    '9.2': true,
    '8.4.1': true
  };

  function detectEnvironment() {
    var ua = global.navigator && global.navigator.userAgent ? global.navigator.userAgent : '';
    var safari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    var webgl = false;
    try {
      var canvas = global.document.createElement('canvas');
      webgl = !!(canvas.getContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (ignore) {}

    return {
      userAgent: ua,
      safari: safari,
      typedArrays: typeof global.Uint8Array !== 'undefined' &&
        typeof global.Int32Array !== 'undefined',
      arrayBuffer: typeof global.ArrayBuffer !== 'undefined' &&
        typeof global.DataView !== 'undefined',
      webgl: webgl,
      webAssembly: typeof global.WebAssembly !== 'undefined',
      webAudio: typeof global.AudioContext !== 'undefined' ||
        typeof global.webkitAudioContext !== 'undefined'
    };
  }

  function validateTarget(device, ios) {
    var knownVersion = !!KNOWN_IOS_PROFILES[String(ios)];
    var recognizedDevice = device === 'ipad2';
    return {
      recognizedDevice: recognizedDevice,
      knownVersionProfile: knownVersion,
      acceptedForResearch: recognizedDevice && knownVersion,
      note: recognizedDevice && knownVersion ?
        'Known target profile selected; exploit compatibility is not established.' :
        'Select a listed iPad 2 firmware profile.'
    };
  }

  function initialize(options) {
    options = options || {};
    var environment = detectEnvironment();
    var target = validateTarget(options.device, options.ios);
    return {
      version: VERSION,
      stage: 'foundation-ready',
      exploitModule: 'not-integrated',
      bootstrap: 'not-integrated',
      untether: 'not-integrated',
      target: target,
      environment: environment,
      message: 'Engine foundation initialized. No exploit was run and no device state was changed.'
    };
  }

  global.KoastaEngine = {
    version: VERSION,
    detectEnvironment: detectEnvironment,
    validateTarget: validateTarget,
    initialize: initialize
  };
}(window));

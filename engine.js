(function (global) {
  'use strict';

  var VERSION = '0.2.0-compatibility';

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

  function assessTarget(device, ios) {
    if (!global.KoastaCompatibility) {
      return {
        selectedProfileRecognized: false,
        note: 'Compatibility manifest did not load.'
      };
    }
    return global.KoastaCompatibility.assess(device, ios);
  }

  function initialize(options) {
    options = options || {};
    var environment = detectEnvironment();
    var compatibility = assessTarget(options.device, options.ios);
    return {
      version: VERSION,
      stage: 'compatibility-research-ready',
      exploitModule: 'not-integrated',
      bootstrap: 'not-integrated',
      untether: 'not-integrated',
      target: {
        acceptedForResearch: !!compatibility.selectedProfileRecognized,
        recognizedDevice: !!compatibility.target,
        knownVersionProfile: !!compatibility.selectedProfileRecognized
      },
      compatibility: compatibility,
      environment: environment,
      message: 'Compatibility assessment complete. No exploit was run and no device state was changed.'
    };
  }

  global.KoastaEngine = {
    version: VERSION,
    detectEnvironment: detectEnvironment,
    assessTarget: assessTarget,
    initialize: initialize
  };
}(window));

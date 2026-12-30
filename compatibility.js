(function (global) {
  'use strict';

  var VERSION = '0.2.0-compatibility';
  var TARGETS = {
    ipad2: {
      name: 'iPad 2 Wi-Fi',
      modelIdentifier: 'iPad2,1',
      modelNumber: 'A1395',
      chipset: 'Apple A5',
      architecture: 'ARMv7 / 32-bit',
      carbonDeviceClass: '32-bit iOS device'
    }
  };
  var SELECTABLE_FIRMWARE = {
    '9.3.5': true,
    '9.3.6': true,
    '9.3.4': true,
    '9.2': true,
    '8.4.1': true
  };

  function assess(deviceKey, iosVersion) {
    var target = TARGETS[deviceKey] || null;
    var versionKnown = !!SELECTABLE_FIRMWARE[String(iosVersion)];
    var selectedProfileRecognized = !!target && versionKnown;

    return {
      manifestVersion: VERSION,
      selectedProfileRecognized: selectedProfileRecognized,
      target: target,
      firmware: String(iosVersion || ''),
      documentedCarbonRange: selectedProfileRecognized,
      documentedCarbonRangeText: 'iOS 8.0–9.3.6 on 32-bit devices',
      safariWorkflowDocumented: true,
      carbonExploitSourcePublished: false,
      exploitCompatibilityVerified: false,
      evidence: [
        {
          label: 'iOS Guide — Carbon usage',
          url: 'https://ios.cfw.guide/using-carbon/',
          supports: 'Carbon is documented for 32-bit devices on iOS 8.0–9.3.6 and is launched from Safari.'
        },
        {
          label: 'Carbon implementation availability note',
          url: 'https://ivonblog.com/posts/ios-carbon-jailbreaking/',
          supports: 'The report identifies Carbon website source as not open-source and lists iPad 2 among supported 32-bit devices.'
        }
      ],
      note: selectedProfileRecognized ?
        'The selected device and firmware fall within the documented Carbon target class. This does not prove the exploit will succeed on this device.' :
        'The selected device or firmware is not in this local research manifest.'
    };
  }

  global.KoastaCompatibility = {
    version: VERSION,
    assess: assess
  };
}(window));

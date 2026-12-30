(function (global) {
  'use strict';

  var VERSION = '0.3.0-research';
  var findings = [
    {
      id: 'browser-entry',
      title: 'Browser-side entry',
      state: 'documented',
      summary: 'Carbon is documented as a WebKit-based jailbreak launched from Safari on supported 32-bit iOS devices.',
      boundary: 'The exact Carbon exploit implementation and trigger are not available in this project.'
    },
    {
      id: 'kernel-privilege',
      title: 'Kernel privilege escalation',
      state: 'unverified',
      summary: 'A browser compromise alone does not establish a jailbreak; a separate privilege-escalation path is required.',
      boundary: 'No verified Carbon kernel exploit, offsets, or A5/iOS 9.3.5 exploit adapter is present.'
    },
    {
      id: 'bootstrap',
      title: 'Bootstrap and package manager',
      state: 'not-integrated',
      summary: 'A successful exploit must be followed by a compatible bootstrap and package-manager setup.',
      boundary: 'No bootstrap files are bundled or installed by this research workspace.'
    },
    {
      id: 'untether',
      title: 'Untether after reboot',
      state: 'separate-project',
      summary: 'The iocaste project describes an untethered re-jailbreak for 32-bit iOS 9.3.5/9.3.6 devices.',
      boundary: 'This is a post-jailbreak component; it is not the initial Safari jailbreak chain.'
    }
  ];

  function getAssessment() {
    return {
      version: VERSION,
      target: 'iPad2,1 / A1395 / Apple A5 / iOS 9.3.5',
      findings: findings.slice(0),
      conclusion: 'Safari entry is documented at the product level, but the precise exploit chain is not verified from available public source material. No exploit code is loaded or executed.',
      sources: [
        { label: 'Apple iOS 9.3.5 security content', url: 'https://support.apple.com/en-afri/103628' },
        { label: 'Carbon usage guide', url: 'https://ios.cfw.guide/using-carbon/' },
        { label: 'iocaste source repository', url: 'https://github.com/staturnzz/iocaste' }
      ]
    };
  }

  global.KoastaResearch = {
    version: VERSION,
    getAssessment: getAssessment
  };
}(window));

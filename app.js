const device = document.querySelector('#device');
const ios = document.querySelector('#ios');
const result = document.querySelector('#result');

document.querySelector('#check').addEventListener('click', () => {
  const supportedTarget = device.value === 'ipad21' && ['9.3.5', '9.3.6'].includes(ios.value);
  if (supportedTarget) {
    result.innerHTML = '<span class="result-dot"></span><div><b>Potentially compatible legacy target</b><p>iPad2,1 on iOS ' + ios.value + ' matches the initial research scope. This is a model/version match only; it does not verify device state or confirm a working jailbreak engine.</p></div>';
  } else {
    result.innerHTML = '<span class="result-dot" style="background:var(--warn)"></span><div><b>Not in the initial V1 scope</b><p>This build currently targets iPad2,1 on iOS 9.3.5–9.3.6. No jailbreak operation will be attempted.</p></div>';
  }
});

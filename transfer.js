(() => {
  const account = window.ONG_DONATIONS;
  const es = document.documentElement.lang === 'es';
  const get = id => document.getElementById(id);
  const filled = value => typeof value === 'string' && value.trim().length > 0;
  if (account?.verified !== true || !filled(account.beneficiary) || !filled(account.bank)
    || !['PEN','USD'].includes(account.currency) || !filled(account.cci)
    || !/^[0-9]{20}$/.test(account.cci) || /^(.)\1+$/.test(account.cci)) return;

  get('account-holder').textContent = account.beneficiary;
  get('account-bank').textContent = account.bank;
  get('account-currency').textContent = account.currency === 'PEN'
    ? (es ? 'Soles (PEN)' : 'Peruvian soles (PEN)')
    : (es ? 'Dólares (USD)' : 'US dollars (USD)');
  const input = get('account-cci');
  input.value = account.cci;
  function selectNumber() {
    input.focus({preventScroll:true});
    input.select();
    input.setSelectionRange(0, input.value.length);
  }
  input.addEventListener('click', selectNumber);
  const copy = get('copy-cci');
  const label = copy.querySelector('span');
  const initial = label.textContent;
  let timer;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(account.cci);
      label.textContent = es ? 'CCI copiado' : 'CCI copied';
    } catch {
      selectNumber();
      label.textContent = es ? 'Usa la opción Copiar' : 'Choose Copy';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = initial; }, 3200);
  });
  get('transfer-pending').hidden = true;
  get('transfer-account').hidden = false;
})();

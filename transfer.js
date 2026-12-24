(() => {
  const account = window.ONG_DONATIONS;
  const es = document.documentElement.lang === 'es';
  const get = id => document.getElementById(id);
  const filled = value => typeof value === 'string' && value.trim().length > 0;

  // Gift amount. The choice works before the account opens and carries into its instructions.
  const form = get('gift');
  const other = form.elements.custom;
  const amount = () => {
    const chosen = form.elements.amount.value;
    const value = chosen === 'other' ? Number(other.value) : Number(chosen);
    return value >= 1 ? String(Math.round(value * 100) / 100) : '';
  };
  let currency = '';
  const card = get('gift-online');
  const cardUrl = account?.verified === true && /^https:\/\//.test(account.cardUrl || '') ? account.cardUrl : '';
  function showAmount() {
    const value = amount();
    get('gift-other').hidden = form.elements.amount.value !== 'other';
    get('gift-summary').textContent = value
      ? (es ? 'Tu aporte: US$ ' : 'Your gift: US$ ') + value + (currency === 'PEN' ? (es ? ' o su equivalente en soles' : ' or the equivalent in soles') : '')
      : '';
    card.hidden = !cardUrl || !value;
    if (cardUrl && value) card.href = cardUrl.replace('{amount}', encodeURIComponent(value));
  }
  form.addEventListener('input', showAmount);
  form.addEventListener('submit', e => e.preventDefault());
  showAmount();

  if (account?.verified !== true || !filled(account.beneficiary)) return;
  const ready = ['PEN', 'USD'].filter(code => {
    const a = account.accounts?.[code];
    return filled(a?.bank) && /^[0-9]{20}$/.test(a.cci || '') && !/^(.)\1+$/.test(a.cci);
  });
  const abroad = account.international;
  const fromAbroad = filled(abroad?.bank) && filled(abroad?.swift) && filled(abroad?.account);
  if (!ready.length && !fromAbroad) return;

  const input = get('account-cci');
  const choice = get('account-choice');
  function showAccount(code) {
    get('account-holder').textContent = account.beneficiary;
    get('account-bank').textContent = account.accounts[code].bank;
    get('account-currency').textContent = code === 'PEN'
      ? (es ? 'Soles (PEN)' : 'Peruvian soles (PEN)')
      : (es ? 'Dólares (USD)' : 'US dollars (USD)');
    input.value = account.accounts[code].cci;
    currency = code;
    showAmount();
  }
  if (ready.length) {
    // Visitors in Peru most often pay in soles, so the Spanish page starts there.
    const first = ready.includes(es ? 'PEN' : 'USD') ? (es ? 'PEN' : 'USD') : ready[0];
    choice.hidden = ready.length < 2;
    choice.querySelector(`[value=${first}]`).checked = true;
    choice.addEventListener('change', e => showAccount(e.target.value));
    showAccount(first);
    get('transfer-account').hidden = false;
  }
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
      await navigator.clipboard.writeText(input.value);
      label.textContent = es ? 'CCI copiado' : 'CCI copied';
    } catch {
      selectNumber();
      label.textContent = es ? 'Usa la opción Copiar' : 'Choose Copy';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = initial; }, 3200);
  });
  if (fromAbroad) {
    const list = get('transfer-abroad').querySelector('dl');
    [[es ? 'Titular' : 'Account holder', account.beneficiary], [es ? 'Banco' : 'Bank', abroad.bank],
      ['SWIFT / BIC', abroad.swift], [es ? 'Número de cuenta' : 'Account number', abroad.account],
      [es ? 'Dirección del banco' : 'Bank address', abroad.bankAddress]].forEach(([label, value]) => {
      if (!filled(value)) return;
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      row.append(dt, dd);
      list.append(row);
    });
    get('transfer-abroad').hidden = false;
  }
  get('transfer-pending').hidden = true;
})();

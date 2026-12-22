// Populate from the bank confirmation. Keep the CCI as text to retain leading zeros.
// Set verified to true only after checking the receiving account and its legal holder.
window.ONG_DONATIONS = Object.freeze({
  verified: false,
  beneficiary: '',
  bank: '',
  currency: '', // PEN or USD
  cci: '',
  // Transfers from other countries. Shown when swift and account are both filled.
  international: { swift: '', account: '', bankAddress: '' },
  // Payment page of a card processor (https). {amount} is replaced by the chosen amount in US dollars.
  cardUrl: ''
});

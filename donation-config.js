// Populate from the bank confirmations. Keep each CCI as text to retain leading zeros.
// Set verified to true only after checking the receiving accounts and their legal holder.
// An account appears when its bank and its 20-digit CCI are filled. One can open before the other.
window.ONG_DONATIONS = Object.freeze({
  verified: false,
  beneficiary: '',
  accounts: {
    PEN: { bank: '', cci: '' }, // soles
    USD: { bank: '', cci: '' }  // US dollars
  },
  // Transfers from other countries. Shown when bank, swift and account are filled.
  international: { bank: '', swift: '', account: '', bankAddress: '' },
  // Payment page of a card processor (https). {amount} is replaced by the chosen amount in US dollars.
  cardUrl: ''
});

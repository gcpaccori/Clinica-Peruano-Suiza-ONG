/* Public, approved donation channels only. Never put private credentials here. */
window.ONDEI_DONATIONS = {
  beneficiary: "Organización Nacional para el Desarrollo Integral Perú",
  ruc: "20527273677",
  demo: true,
  accounts: [],
  checkoutUrl: null,
  whatsapp: null
};
/* Account schema: {currency:"USD"|"PEN", bank, beneficiary, account, cci, swift, bankAddress, verified:true}.
Publish only after independent confirmation of titularity and institutional approval.
checkoutUrl is an approved hosted checkout entry point; amount binding must be implemented server-side. */

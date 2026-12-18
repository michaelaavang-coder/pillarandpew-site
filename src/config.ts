/**
 * Site-wide settings. A Stripe Payment Link dropped in `stripePaymentLink`
 * shows a support button on every essay. An essay can override it with
 * `paymentLink` in its frontmatter. Leave the string empty until checkout exists.
 */
export const site = {
  name: 'Pillar & Pew',
  url: 'https://pillarandpew.com',
  description:
    'Bold writing on philosophy, Catholic thought, firearms, and culture. Serious ideas without the academic theatre.',
  email: 'hello@pillarandpew.com',
  stripePaymentLink: '',
  authScriptUrl:
    'https://script.google.com/macros/s/AKfycbzRfYFwqhYOa55tZQ3s_7uxJbvokjvMstMHykGymqXJ/exec',
  commentsScriptUrl:
    'https://script.google.com/macros/s/AKfycbxTX_1NtkXCOrtsHyTqjR5jjnhBvARcRQ2BMPU-A6N0h_G7Y28pSBTMU0Mw5XdoJDlR4A/exec',
} as const;

const receiptKey = 'portfolio.contact.receipt.v1';
let confirmed = history.state?.portfolioContactConfirmed === true;
try {
  if (sessionStorage.getItem(receiptKey) === 'true') {
    confirmed = true;
    history.replaceState({ ...history.state, portfolioContactConfirmed: true }, '');
    sessionStorage.removeItem(receiptKey);
  }
} catch { /* The direct-access version is usable with storage disabled. */ }

if (confirmed) {
  document.querySelector('[data-thanks-title]').textContent = 'Thank you!';
  document.querySelector('[data-thanks-message]').textContent =
    'Your message has been sent to Dhyan and your automatic reply is on its way. I’ll get back to you shortly.';
}

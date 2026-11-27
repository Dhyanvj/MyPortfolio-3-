const pendingKey = 'portfolio.contact.pendingReply.v1';
const receiptKey = 'portfolio.contact.receipt.v1';

// Some privacy settings disable sessionStorage. Sending still works in this tab.
function store(key, value) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch { return false; }
}

function pendingReply() {
  try {
    const previous = JSON.parse(sessionStorage.getItem(pendingKey));
    if (typeof previous?.to_name === 'string' && typeof previous.to_email === 'string') {
      return previous;
    }
  } catch { /* No usable pending reply in this tab. */ }
  return null;
}

function enableContact(form) {
  const { publicKey, serviceId, contactTemplateId, replyTemplateId } = form.dataset;
  const fields = form.querySelector('fieldset');
  const status = form.querySelector('[role="status"]');
  const button = form.querySelector('button[type="submit"]');
  const startAgain = form.querySelector('[data-new-message]');
  const inputs = Array.from(fields.querySelectorAll('input, textarea'));
  let reply = pendingReply();
  let busy = false;
  let completed = false;
  let lastSend = 0;

  async function send(templateId, params) {
    // EmailJS accepts one request per second, including the separate auto-reply.
    const wait = lastSend + 1100 - Date.now();
    if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
    lastSend = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: params
        })
      });
      if (!response.ok) throw new Error('The email service did not accept the request.');
    } finally {
      clearTimeout(timeout);
    }
  }

  function showPendingReply() {
    fields.disabled = true;
    fields.hidden = true;
    button.textContent = 'Retry automatic reply';
    startAgain.hidden = false;
    status.textContent = `Your message to Dhyan was sent. The automatic reply to ${reply.to_email} hasn’t been confirmed. You can retry the reply.`;
  }

  function resetForm() {
    store(pendingKey, null);
    reply = null;
    form.reset();
    fields.disabled = false;
    fields.hidden = false;
    button.disabled = false;
    startAgain.hidden = true;
    status.textContent = '';
    button.textContent = 'Send message';
  }

  startAgain.addEventListener('click', () => {
    if (busy) return;
    resetForm();
    inputs[0].focus();
  });

  for (const input of inputs) {
    input.addEventListener('input', () => input.setCustomValidity(''));
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    if (!reply) {
      for (const input of inputs) {
        input.value = input.value.trim();
        input.setCustomValidity(input.value ? '' : 'Please complete this field.');
      }
      if (!form.reportValidity()) return;
    }
    const data = new FormData(form);
    busy = true;
    button.disabled = true;
    startAgain.hidden = true;
    fields.disabled = true;
    button.textContent = 'Sending…';
    try {
      if (!reply) {
        status.textContent = 'Sending your message to Dhyan…';
        const name = data.get('name');
        const email = data.get('email');
        await send(contactTemplateId, {
          from_name: name, reply_to: email, subject: data.get('subject'),
          message: data.get('message'), user_email: email, user_name: name
        });
        reply = { to_email: email, to_name: name };
        store(pendingKey, reply);
      }
      status.textContent = 'Your message to Dhyan was sent. Sending your automatic reply…';
      await send(replyTemplateId, reply);
    } catch {
      busy = false;
      button.disabled = false;
      if (reply) {
        showPendingReply();
      } else {
        fields.disabled = false;
        button.textContent = 'Send message';
        status.textContent = 'The email service hasn’t confirmed your message. Please try again or use the direct email link.';
      }
      return;
    }
    store(pendingKey, null);
    completed = true;
    status.textContent = 'Your message and automatic reply were sent.';
    button.textContent = 'Message sent';
    if (store(receiptKey, true)) {
      window.location.assign('/thank-you.html');
    } else {
      // Preserve the confirmed result across a same-tab navigation with storage blocked.
      history.pushState({ portfolioContactConfirmed: true }, '', '/thank-you.html');
      window.location.reload();
    }
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted && completed) {
      completed = false;
      busy = false;
      resetForm();
    }
  });
  if (reply) showPendingReply();
  form.hidden = false;
}

const form = document.getElementById('contact-form');
if (form) enableContact(form);

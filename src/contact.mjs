import { existsSync } from 'node:fs';
import { identity } from './content.mjs';

// These four browser-facing identifiers come from the previous portfolio.
export function contactConfig(env = process.env) {
  return {
    publicKey: env.EMAILJS_PUBLIC_KEY ?? '3UWpBZQ-D75-PlnO0',
    serviceId: env.EMAILJS_SERVICE_ID ?? 'service_pvyj7wk',
    contactTemplateId: env.EMAILJS_CONTACT_TEMPLATE_ID ?? 'template_rxgvojb',
    replyTemplateId: env.EMAILJS_REPLY_TEMPLATE_ID ?? 'template_fqjuzlr'
  };
}

function attributes(config) {
  const attributes = [
    ['data-public-key', config.publicKey],
    ['data-service-id', config.serviceId],
    ['data-contact-template-id', config.contactTemplateId],
    ['data-reply-template-id', config.replyTemplateId]
  ];
  if (attributes.some(([, value]) => !value || !/^[\w-]+$/.test(value.trim()))) return '';
  return attributes.map(([name, value]) => `${name}="${value.trim()}"`).join(' ');
}

export function renderContact(config = contactConfig()) {
  const settings = attributes(config);
  const form = settings ? `
    <form id="contact-form" class="contact-form" ${settings} hidden>
      <div class="contact-fields">
        <fieldset class="form-fields">
          <legend class="sr-only">Send Dhyan a message</legend>
          <label class="form-field">Name
            <input name="name" type="text" autocomplete="name" required maxlength="200" placeholder="Your full name">
          </label>
          <label class="form-field">Email address
            <input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="your.email@example.com">
          </label>
          <label class="form-field form-field-wide">Subject
            <input name="subject" type="text" required maxlength="300" placeholder="What's this about?">
          </label>
          <label class="form-field form-field-wide">Message
            <textarea name="message" rows="5" required maxlength="5000" placeholder="Tell me about your project, opportunity, or just say hello…"></textarea>
          </label>
        </fieldset>
      </div>
      <p class="form-status" role="status" aria-live="polite" aria-atomic="true"></p>
      <div class="form-actions">
        <button type="submit" class="button button-primary">Send message</button>
        <button type="button" class="text-link" data-new-message hidden>Write a new message</button>
      </div>
    </form>
    <noscript><p>You can reach me directly by email.</p></noscript>`
    : '<p class="contact-fallback">Please use the email link to send your message.</p>';

  return `<section class="portfolio-section contact-section" id="contact" aria-labelledby="get-in-touch">
    <div class="container contact-layout">
      <div class="contact-copy">
        <h2 id="get-in-touch">Get in touch</h2>
        <p>I’d love to hear about AI engineering roles, new projects, or a question about my work.</p>
        <a class="contact-email" href="mailto:${identity.email}">${identity.email}</a>
        <div class="contact-links">
          <a href="${identity.linkedin}">LinkedIn</a>
          <a href="${identity.github}">GitHub</a>
          <a href="${identity.portfolio}">Portfolio</a>
          ${existsSync('.' + identity.cv) ? `<a href="${identity.cv}">View CV</a>` : ''}
        </div>
      </div>
      ${form}
    </div>
  </section>`;
}

export function renderThanks() {
  return `<section class="thanks-panel">
    <div class="container">
      <h1 data-thanks-title>Thank you for visiting.</h1>
      <p data-thanks-message>You can get in touch from the portfolio’s contact section.</p>
      <a class="button button-primary" href="/">Return to home</a>
    </div>
  </section>`;
}

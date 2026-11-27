# Dhyan Nilesh Patel’s engineering portfolio

A static, single-page portfolio for an AI engineer in London. The production build contains the portfolio, a separate thank-you page and all nine original assets. [PORTFOLIO.md](PORTFOLIO.md) is the factual reference.

## Run locally

Use Node.js 22.19 or later and npm. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Open **http://127.0.0.1:4173**. The development server rebuilds changes to templates, styles and scripts. Refresh the browser to see edits. Use the following commands to preview a production build.

```sh
npm run build
npm run check
npm run preview
```

The preview uses the same address. Stop the development server first or set `PORT` to choose another port.

## Netlify

Use the repository root as the base directory, **npm run build** as the build command and **dist** as the publish directory. [netlify.toml](netlify.toml) supplies these settings. Install build-time dev dependencies. The generated files work on an ordinary static host with root-relative paths.

The canonical URL, social metadata and Person record use the production address supplied in the brief, [dhyan-nilesh-patel.netlify.app](https://dhyan-nilesh-patel.netlify.app/). Change `identity.portfolio` before building for a different production domain.

## Content and assets

Edit [src/content.mjs](src/content.mjs) for identity, contact destinations, projects, experience, qualifications, metrics, certificates and skills. Section templates are in [src/sections.mjs](src/sections.mjs). The build uses native Node.js modules to produce indexable HTML. This matches the existing static Netlify setup and keeps framework and rendering code out of the browser.

| Portfolio item | Original file |
| --- | --- |
| Portrait | `Portfolio.jpg` |
| BSc First-Class Honours certificate | `First Class Degree.png` |
| TripMate | `TripMate.png` |
| Language Translation | `LanguageTranslation.png` |
| Sentiment Analysis | `Sentiment Analysis.png` |
| AI ChatBot | `ChatWith.png` |
| BuddyUp | `BuddyUp.png` |
| Object Recognition | `Object Recognition.png` |
| CV | `CV_Dhyan_Patel.pdf` |

Keep the originals at the repository root. The portrait was recovered from the earlier local portfolio. The two older folders contained identical copies. Each build copies the originals, generates responsive WebP previews, packages the local Fraunces and Geist fonts with their licences, and renders a social preview image. If replacing an image, update its dimensions and description in the content layer.

The hero’s interactive globe is in [public/scene.js](public/scene.js). The build uses the same spherical model to draw the static route illustration. The portrait opens independently of the scene, and each project image links to its full-size original.

## EmailJS

The public browser configuration from the previous portfolio is already in [src/contact.mjs](src/contact.mjs). The form uses EmailJS’s HTTPS send endpoint. Its notification and automatic reply are separate requests.

To use a different EmailJS account, set these build environment variables in Netlify and rebuild.

| Setting | Value to use |
| --- | --- |
| `EMAILJS_PUBLIC_KEY` | The account’s public browser key |
| `EMAILJS_SERVICE_ID` | The connected email service ID |
| `EMAILJS_CONTACT_TEMPLATE_ID` | The notification template ID |
| `EMAILJS_REPLY_TEMPLATE_ID` | The separate automatic reply template ID |

Configure the notification template to send to **dhyan3004@outlook.com** and set Reply-To to `{{reply_to}}`. Available notification fields are `from_name`, `user_name`, `user_email`, `reply_to`, `subject` and `message`. The reply template sends to `{{to_email}}` and greets `{{to_name}}`. Use a standalone reply template so the first template sends one notification per submission. Allow the production origin in the account’s origin restrictions if enabled. Set an override to an empty value to publish the direct-email-only version.

The form disables repeated submissions while sending. If the notification succeeds and the reply fails, the visitor can retry only the reply, including after reloading the same tab. A direct visit to the thank-you URL displays a neutral message. Final mailbox delivery and the account’s origin permissions require a live, authorised send.

## Verification

Run the following checks with the built site running locally and Chrome or Chromium installed.

```sh
npm run check
npm run test:contact
npm run audit:browser
npx lighthouse http://127.0.0.1:4173 --chrome-flags="--headless" --output=html --output-path=audit-results/lighthouse.html
```

Set `CHROME_PATH` for a nonstandard browser installation and `AUDIT_URL` for a different preview address. Use `CHECK_EXTERNAL=1 npm run audit:browser` to follow the TripMate link through to GitHub. Browser screenshots, a print PDF and the axe report are written to `audit-results/`. The contact tests intercept every email request and cover validation, double submission, pending and failed sends, recovery, confirmation and the direct-email fallback.

The source-supplied BuddyUp GitHub URL returned HTTP 404 on the public link check. The site preserves the link and labels its public availability. All ten linked credential verification pages returned HTTP 200. Data Science with Python displays the supplied certificate code `3571593`. LinkedIn restricted the automated profile request. The degree viewer uses its separate source-supplied URL.

### Production build audit on 27 November 2026

| Local Lighthouse 13.6 measurement | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest contentful paint | 1.9 s | 0.4 s |
| Total blocking time | 0 ms | 0 ms |
| Cumulative layout shift | 0.001 | 0 |

The browser audit covered widths of 320, 390, 768 and 1440 pixels. All three recruiter journeys passed. The final run reported zero page errors and zero axe WCAG violations in the tested page, menu, dialog and confirmation states. The print export spans seven A4 pages including the expanded technical details. These measurements describe the local production preview. Deployed performance and live inbox delivery depend on the hosting and email services.

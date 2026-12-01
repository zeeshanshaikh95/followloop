# FollowLoop for Gmail — landing page

Static landing page for **FollowLoop for Gmail**, a Chrome extension by ZS Tech.

- Live custom domain: `https://followloop.zstech.space/`
- GitHub Pages URL: `https://zeeshanshaikh95.github.io/followloop/` (redirects to the custom domain)
- Repo: `https://github.com/zeeshanshaikh95/followloop`

## Stack

Plain HTML, CSS and vanilla JavaScript. No framework, no build step, no backend.

## Deploy

The site is served by GitHub Pages from the `main` branch root. Push to `main` to deploy.

## DNS

The custom domain is configured in GitHub Pages. The only external step is this DNS record at the domain registrar (Spaceship):

| Type  | Host        | Value                      |
|-------|-------------|----------------------------|
| CNAME | `followloop` | `zeeshanshaikh95.github.io` |

After DNS propagates, GitHub will provision the HTTPS certificate. Then enable **Enforce HTTPS** in the repo’s Pages settings.

## Before going fully live

1. Replace the Chrome Web Store mailto CTAs with the real listing URL when the extension is published. Search for `data-store-link="pending"` in `index.html`.
2. Replace the two Stripe test links with live links. Search for `data-test="true"` and the `TEST STRIPE LINKS` comment in `index.html`.
3. Once the founding checkout is live, point the “Claim $2/mo founding spot” button at the real founding checkout.
4. Keep the pricing, feature lists, FAQ and JSON-LD in sync with the extension.

## Files

- `index.html` — page, copy, SEO/AEO/GEO meta, FAQ + SoftwareApplication JSON-LD
- `styles.css` — design system and responsive layout
- `script.js` — mobile menu, scroll reveal, compose demo interaction
- `privacy.html` — privacy note
- `llms.txt` — AI/answer-engine summary
- `sitemap.xml`, `robots.txt`, `404.html`
- `assets/` — logo, favicon, fonts, Open Graph image

## Notes

- FollowLoop does not auto-send emails, does not use a tracking pixel, and does not sync across devices. Keep the copy honest.
- The “Add to Chrome — Free” buttons currently open an email to request the install link because the Chrome Web Store listing is not live yet.

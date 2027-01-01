# Peter Chibuzor Portfolio

GitHub and Vercel ready portfolio website for Peter Chibuzor, AI Automation and RevOps Specialist.

## What is included

- `index.html` for the portfolio page.
- `styles.css` for the navy blue, gold, old money rich brown and white design.
- `script.js` for the mobile menu, reveal animations, interactive system flow and enquiry form.
- `api/enquiry.js` for the Vercel serverless backend.
- `images/peter-chibuzor-portrait.jpg` for the portrait.
- `images/n8n-workflow-proof.jpg` for the original n8n workflow proof screenshot.
- `vercel.json` for clean URLs and basic security and cache headers.

## Enquiry backend

The frontend form posts to `/api/enquiry`.

The serverless function validates the enquiry and forwards it to `farispeters8@gmail.com` through the FormSubmit AJAX endpoint:

`https://formsubmit.co/ajax/farispeters8@gmail.com`

No secrets are stored in this repository.

Important: FormSubmit may send a one-time activation email to `farispeters8@gmail.com` on first submission. Peter must open that email and activate the form before enquiries are delivered normally. Until activation is complete, visitors can still use the WhatsApp enquiry and Gmail enquiry links on the page.

## Deploy with GitHub and Vercel

1. Create a GitHub repository.
2. Upload or push these files to the repository root.
3. Import the repository into Vercel.
4. Use the default Vercel settings. No build command is required.
5. Deploy.
6. Submit a test enquiry on the live site.
7. Check `farispeters8@gmail.com` for the FormSubmit activation email and activate it if requested.
8. Submit another test enquiry and confirm it arrives.

## Local preview

Run a simple static server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The static preview can display the site, but `/api/enquiry` needs Vercel serverless functions or `vercel dev` to run locally.

## Contact links

- Email: `farispeters8@gmail.com`
- WhatsApp: `08164979189`
- LinkedIn: `https://www.linkedin.com/in/peter-chibuzor-0ab063452/`
- X: `https://x.com/obiconsults`
- Booking: `https://calendar.app.google/1VpiFXAZARR3NxSn8`

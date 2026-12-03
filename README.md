# Muhammad Hassan Raza — Portfolio

Personal portfolio built with Next.js (App Router). Live at https://hassan-raza-portfolio-sigma.vercel.app

## Editing content

All text (experience, projects, skills, education, certificates) lives in `app/data.ts`. Change it there and the page updates.

- **CV:** replace `public/Muhammad_Hassan_Raza_CV.pdf`.
- **Photo:** replace `public/profile.jpg`.
- **Certificate scans:** put an image in `public/certificates/` and add `image: "/certificates/your-file.jpg"` to that certificate in `app/data.ts`. Without an image, the site draws a certificate card for it.

Styles are in `app/globals.css`.

## Run locally

```bash
npm install
npm run dev
```

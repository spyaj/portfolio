# Pramod Joshi - Portfolio Website

This is my personal portfolio website built with Next.js and TypeScript.

It highlights who I am, what I build, and how to contact me for internships, freelance work, and collaborations.

## About Me

I am a Computer Engineering student and web developer focused on building clean, practical, and user-friendly web experiences.

Primary focus:

- Frontend development with React and Next.js
- Responsive UI with Tailwind CSS
- Minimal design with smooth, soft interactions

## Website Features

- About section
- Technical skills
- Projects with live links
- Certifications with verification links
- Hobbies section
- Contact section
- Downloadable resume
- Responsive navigation (desktop + mobile)
- Basic SEO setup (`sitemap.xml`, `robots.txt`, metadata)

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- ESLint

## Environment Variables

This project uses a small set of optional environment variables.
Copy `.env.example` to `.env.local` and fill in any values you want to override:

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail address shown in the "Send an Email" button | `jaashish151@gmail.com` |

### How env changes take effect

> **No database migrations or extra management commands are ever needed.**
> This project has no database.

| Context | What to do |
|---|---|
| Development (`npm run dev`) | Stop the server, update `.env.local`, restart with `npm run dev` |
| Production / Vercel | Update the variable in the Vercel dashboard, then redeploy |

## Run Locally

1. Install dependencies

```bash
npm install
```

2. (Optional) Configure env variables

```bash
cp .env.example .env.local
# then edit .env.local as needed
```

3. Start development server

```bash
npm run dev
```

4. Open in browser

```text
http://localhost:3000
```

## Build For Production

```bash
npm run build
```

## Deploy (Vercel)

1. Push this repository to GitHub
2. In Vercel, import the GitHub repository
3. Framework is auto-detected as Next.js
4. Deploy

For future updates, push to `main` and Vercel will redeploy automatically.

## SEO Notes

This project already includes technical SEO basics, but hosting alone is not always enough for fast Google indexing.

Recommended actions after deploy:

1. Add your live domain to Google Search Console
2. Submit sitemap URL:
   `https://your-domain.com/sitemap.xml`
3. Request indexing for the homepage and key pages
4. Keep content updated and get a few backlinks/social shares

Google will usually index automatically over time, but Search Console submission helps significantly.

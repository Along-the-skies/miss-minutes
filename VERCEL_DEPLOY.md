# Vercel deployment checklist

- [ ] Create a private GitHub repository and push this project.
- [ ] Import it into Vercel as a Next.js project.
- [ ] Add `GROQ_API_KEY` as an encrypted environment variable.
- [ ] Optionally set `GROQ_MODEL` (default: `llama-3.3-70b-versatile`).
- [ ] Set a strong `APP_PASSWORD` if you want the app's simple single-password gate.
- [ ] Enable Vercel Deployment Protection if available on your plan, or use an authentication provider for stronger access control.
- [ ] Deploy and test a message from the deployed site.

Do not commit `.env.local` or paste your API key into client-side code.

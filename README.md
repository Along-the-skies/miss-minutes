# Miss Minutes — Personal TVA Companion

A Next.js + Groq chat app with an original, layered SVG clock mascot. The character changes facial expression and body motion based on structured emotion/action fields returned by Groq.

## Requirements
- Node.js 18.17+
- A Groq API key from https://console.groq.com/keys

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your Groq API key:
   ```env
   GROQ_API_KEY=your_key
   GROQ_MODEL=llama-3.3-70b-versatile
   APP_PASSWORD=choose-a-private-password
   ```
   `APP_PASSWORD` is optional. If set, the app requires the same password in the Access Settings panel before chat requests are accepted. This is a lightweight single-user gate, not a full identity system.
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000.

## Deploy to Vercel
1. Push this folder to a private GitHub repository.
2. Import the repository in Vercel.
3. Add `GROQ_API_KEY` and optionally `GROQ_MODEL` and `APP_PASSWORD` under Project → Settings → Environment Variables.
4. Deploy. Redeploy after changing environment variables.

## Character controls
The AI returns `message`, `emotion`, and `action`. The API validates those values against allowlists before the frontend uses them. The character SVG is drawn in layers (clock face, eyes, brows, mouth, arms, legs, gloves and shoes), so the interface animates parts rather than swapping a static image.

## Notes
- Chat history is stored in this browser's localStorage.
- Spoken replies use the browser's built-in speech synthesis when enabled; no audio service key is needed.
- The Groq API key is only read by the server route and is never sent to the browser.
- For stronger privacy, use Vercel Deployment Protection or put the app behind a proper authentication provider. Do not rely on an obscure URL as access control.
- The included mascot is an original SVG implementation guided by the user's uploaded visual reference; it is not the uploaded image sliced into pieces.

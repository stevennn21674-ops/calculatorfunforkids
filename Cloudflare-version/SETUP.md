# UnStevened Social on GitHub + Cloudflare (free)

1. **GitHub:** make a new repo named `calculatorfunforkids` (private is fine). Upload everything in this folder **except** `.preview`.
2. **Cloudflare dashboard → Storage & Databases → D1 → Create** a database named `unstevened-social`. Copy its **Database ID**.
3. On GitHub, edit `wrangler.toml` and paste that ID where it says `PASTE-YOUR-D1-DATABASE-ID-HERE`.
4. **Cloudflare → R2:** make sure the bucket `unstevened-clips` exists (create it if it doesn't).
5. **Cloudflare → Workers & Pages → Create → Pages → Connect to Git.** Pick `calculatorfunforkids` (the project name becomes your link: calculatorfunforkids.pages.dev).
   - Build command: *(leave empty)*
   - Build output directory: `public`
6. Run **Set Owner Password.bat** on your PC and type your owner password. It saves a scrambled version into `server/owner-hash.mjs`.
   Upload that file to the `server` folder on GitHub (**Add file → Upload files**, then **Commit changes**). No Cloudflare setting needed.
   Keep the GitHub repo **Private**, and use a long password.
7. **Deployments → Retry deployment** (or push any change to GitHub). Every push to GitHub publishes automatically.

## Email sign-up (works right away)

Everyone types their email when they sign up. The site checks that it's a real address: right format, the domain really receives mail, and no throwaway email sites. The owner panel's **People** page shows each person's email.

### Make it send a 6-digit code (free, recommended)
This proves the person really owns that inbox.
1. Make a free account at **brevo.com** (300 emails/day free, no card).
2. **Settings → Senders → Add a sender**: add your own email and click the link Brevo emails you.
3. **SMTP & API → API Keys → Generate a new API key**. Copy it.
4. In the Cloudflare Pages project → **Settings → Variables and Secrets** add:
   - **Secret** named `BREVO_API_KEY` = the key
   - **Text** named `MAIL_FROM` = the sender email from step 2
5. **Retry deployment**. Sign-up now shows a **Send code** button.

Codes from a Gmail sender can land in spam, so tell people to check there.

The site opens as a calculator. Type **67670** and press **=** to open UnStevened Social.
The **Math Games** button opens the learning games.

Test on your own PC first with **Preview UnStevened Social.bat** (http://localhost:8888).

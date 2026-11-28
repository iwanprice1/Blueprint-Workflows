# Blueprint Workflows – handover notes

Read this first in every new chat. Update the "Log" and "Next up" sections when the user says "update the handover".

## Where things are
- This folder: `/Users/iwanprice/Documents/Blueprint Workflows`. It was renamed from `blueprint-workflows` on 28 Nov 2026.
- `notes/` is **private**: it's in `.gitignore`, so it never goes to GitHub.
  - `notes/chat-history.md` is a readable history of the first build chat, including what the owner asked for, in order, and their preferences.
  - `notes/full-chat-transcript-26-28-nov-2026.jsonl` is the full raw transcript of that chat. It's large, so search it rather than reading all of it.

## Who and what
- The owner is a beginner. Explain in plain English with short, simple replies (they like "caveman" style). Code can stay normal.
- Use UK spelling throughout.
- Blueprint Workflows is a new UK website agency, run from the owner's Mac. It sells **websites only**: design, build, SEO basics, hosting and ongoing care. It does not offer ads or social media. Ask before adding any new service.
- The owner has no clients, photos or reviews yet. The plan is to do free or trial work (e.g. on Upwork) to build case studies.
- This site is the trial run of the process the owner will use for clients.

## Hard rules
- **Never invent** testimonials, client names, results, awards, prices or contact details. Use clearly marked yellow placeholders instead (`.ph` / `.ph-text`, e.g. `[PRICE]`).
- Never touch the Smith Roofing site in `/Users/iwanprice/Documents/practice /`.
- Phone: 07375 796136 (`tel:+447375796136`). Email: hello@blueprintworkflows.co.uk. The domain isn't bought or connected yet, so the email doesn't work yet.

## Live site and publishing
- Live URL: https://iwanprice1.github.io/Blueprint-Workflows/ (it's case-sensitive: capital B and W).
- Repo: https://github.com/iwanprice1/Blueprint-Workflows, branch `main`. It's published by GitHub Pages from the root of `main`.
- Workflow: Claude edits files here and commits → the owner opens **GitHub Desktop** and clicks **Push origin** → the site is live in 1–2 minutes. Claude can't push: there's no GitHub login in the terminal.
- End commit messages with the Co-Authored-By line the session gives you.
- Previewing: a local server can't run from inside Documents (macOS permission error). Copy the folder to the scratchpad and run `python3 -m http.server` there.

## How the site is built
- Plain HTML, CSS and JS with no build tools. It's phone-first with big tap targets.
- Pages:
  - `index.html` (home)
  - `about.html`
  - `services.html`
  - `pricing.html`
  - `how-it-works.html`
  - `consultancy.html` (the Contact page, form at `#contact`)
  - `privacy.html`
  - `terms.html`
- Website Check and Case Studies pages were **removed on purpose**. Don't bring them back unless asked.
- The header and footer are copied into every page. If you change one, change all 8.
- `css/style.css`:
  - Colour tokens in `:root`: navy `#0B1A2E`, blue `#4DA3FF`, yellow `#FFC857`.
  - Fonts: Space Grotesk, Inter and JetBrains Mono.
  - Breakpoints at 600, 960 and 1100px. The full desktop nav shows at ≥1100px.
- `js/main.js`:
  1. Phone menu.
  2. Scroll fade-ins (`.reveal`).
  3. Forms use mailto to open the visitor's email app (`BUSINESS_EMAIL`), because there's no server.
  4. Footer year.
  5. Background effects.
- Background effects (CSS section 13b and JS section 5):
  - Layers: aurora ribbons, spinning halo, glowing orbs, a canvas with particles, bokeh lights and shooting stars, cursor glow, parallax blueprint shapes, vignette and grain.
  - Glass cards. Each section type has its own lighting.
  - The grid was removed at the owner's request; they want "more effects, less grid".
  - It respects `prefers-reduced-motion`.

## Copywriting brief (apply to each section the owner names)
- Act as an elite copywriter and CRO strategist. The tone is premium, confident, expert, trustworthy and results-driven, with no jargon. It should never sound amateur or desperate.
- Sell benefits, not features: more enquiries, leads, traffic, visibility, trust and revenue. Start from the client's pain, then the fix. Answer objections early. Create a sense of opportunity, never fake urgency.
- CTA style: "Let's Grow Your Business", "Get Your Free Strategy Consultation", "Let's Discuss Your Growth", "Request a Consultation".
- Work SEO keywords in naturally (UK website design etc.).
- Frame the copy around websites that win customers. Don't claim marketing services we don't offer.
- The owner likes to **pick from 3–4 options**, so offer choices before changing headline-type copy.

## Placeholders still to fill (need real info from the owner)
- `index.html`: [CLIENT LOGO] ×6, [CLIENT TESTIMONIAL] ×3, [STAR RATING] ×3, [PROJECT SCREENSHOT] ×3, [RESULT] ×2.
- `pricing.html`: [PRICE] ×2, [X] pages, [MINIMUM TERM / NOTICE PERIOD].
- `services.html`: [X] pages.
- `about.html`: [FOUNDER NAME].
- `privacy.html` and `terms.html`: placeholder text. They need proper legal wording before real launch, plus [BUSINESS ADDRESS], [RETENTION PERIOD] and [DATE].

## Log
- **26–27 Nov 2026:**
  - Built the site and put it on GitHub Pages.
  - Removed the Website Check and Case Studies pages.
  - Added the premium animated background, then swapped the grid for aurora, halo, bokeh and shooting stars.
  - Saved the copy brief.
  - Home hero rewritten: headline "High-Performing Websites Built for Business Growth", value-led intro, buttons "Get your free strategy consultation" and "See how we help you grow".
- **28 Nov 2026:**
  - Created this handover file.
  - Renamed the folder to "Blueprint Workflows".
  - Saved the private chat history in `notes/`.
  - New chat: reviewed where we left off. No site changes yet. Waiting for the owner to name the next section to rewrite.

## Next up
- Rewrite the rest of the site's copy to the brief, one section at a time as the owner names them.
- Idea, not yet agreed: a "founding client" redesign. It would drop the empty logo, testimonial and result boxes and add the owner's story and concept work, which suits having no clients yet.
- Later: buy the domain, connect it (Netlify or GitHub Pages, A/CNAME records only and never touch MX), set up Google Search Console and a Google Business Profile.

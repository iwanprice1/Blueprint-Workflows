# Blueprint Workflows – handover notes

Read this first in every new chat. Update the "Log" and "Next up" sections when the user says "update the handover".

## Where things are
- This folder: `/Users/iwanprice/Documents/Blueprint Workflows`. It was renamed from `blueprint-workflows` on 28 Nov 2026.
- `notes/` is **private**: it's in `.gitignore`, so it never goes to GitHub.
  - `notes/chat-history.md` is a readable history of the first build chat, including what the owner asked for, in order, and their preferences.
  - `notes/full-chat-transcript-26-28-nov-2026.jsonl` is the full raw transcript of that chat. It's large, so search it rather than reading all of it.
  - `notes/client-process/customer-setup-steps.md` is the owner's step-by-step checklist for building and setting up each client (website and CRM), added 30 Nov 2026. The owner wants only the steps in this folder, nothing else. Keep it in plain, simple English, and update it when the process changes.

## Who and what
- The owner is a beginner. Explain in plain English with short, simple replies, in normal full sentences. **16 Dec 2026: the owner asked to stop the "caveman" style and to stop Claude calling itself "me"; say "I".** Code can stay normal.
- Use UK spelling throughout.
- Blueprint Workflows is a new UK website agency, run by **Iwan** (founder) from his Mac. It sells two packages (30 Nov 2026): **Website Build & Care**, and **Website + CRM** (the website plus missed-call text-back, booking calendar and reminders, quote follow-ups, review page and review requests). The CRM tool is likely GoHighLevel, not yet confirmed. It does not offer ads or social media. Ask before adding any new service.
- Prices (from the owner): Website £250 one-off build + £175/month retainer (covers domain, hosting, SSL, publishing and running costs; no page limit). Website + CRM £450 build and set-up + £275/month, website included.
- No fixed contract: cancel any time. **No founding / free set-up offer** (removed by the owner 28 Nov 2026).
- Area exclusivity: works UK-wide, but only one business per trade per area.
- Don't show the owner's location; contact is phone and email only. No in-person visits.
- The owner has no clients, photos or reviews yet. The plan is to do free or trial work (e.g. on Upwork) to build case studies.
- This site is the trial run of the process the owner will use for clients.

## Hard rules
- **Never invent** testimonials, client names, results, awards, prices or contact details. Use clearly marked yellow placeholders instead (`.ph` / `.ph-text`, e.g. `[PRICE]`).
- Never touch the Smith Roofing site in `/Users/iwanprice/Documents/practice /`.
- Phone: 07375 796136 (`tel:+447375796136`). Email: iwan@blueprintworkflows.co.uk (changed from hello@ on 1 Dec 2026, at the owner's request).

## Live site and publishing
- Live URL: https://blueprintworkflows.co.uk (domain bought on GoDaddy 1 Dec 2026, in the owner's name, sole trader for now). DNS at GoDaddy: 4 A records @ → GitHub Pages IPs, CNAME www → iwanprice1.github.io. The `CNAME` file in the repo holds the domain. The old github.io link redirects.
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
  5. Blueprint background.
  6. Job journey dot (phones).
  7. Chat box.
  8. Concept iframes: scales each phone-width concept page to fit its box, and pauses its auto-scroll when off screen.
  9. Pricing payback calculator (`RETAINER = 175`, change it here if the price changes).
  10. Cookie banner and settings (3 Dec 2026). Nothing loads until the visitor agrees. Paste IDs into `CONSENT` at the top of the section to switch on Google Analytics, Google Ads, the Meta pixel and the GHL chat; blank = off. A GHL booking calendar goes in as `<iframe data-consent="functional" data-src="...">` and stays blocked until allowed. Every footer has a "Cookie settings" link (`data-cookie-settings`). Privacy section 10 lists the cookies; update it if a tool is added. CSS section 28.
- **Logo (2 Dec 2026, owner chose "B: corner marks"):** stacked "Blueprint" over "WORKFLOWS" (mono, spaced to the same width via `--logo-track`), framed by two blue drawing corner marks with a yellow dot on the top-left corner. Pure HTML/CSS (`.logo`, `.logo-dot`, `.logo-t` in style.css), no box. Browser tab icon is `images/favicon.svg`. Email images (rendered from the same design): `images/email-signature-logo.png` (440×150, for the Gmail signature, linked from the live site), `images/gmail-logo.png` (320×132, Workspace custom logo) and `images/profile-picture.png` (512×512, Google profile photo). The owner disliked boxed/app-tile logos and the first two rounds of options; the option pages are in `notes/logo-*.html`.
- **Blueprint look** (CSS section 13b and JS section 5), chosen by the owner on 28 Nov 2026. It replaced the old aurora, orbs and particles.
  - **Background motion (28 Nov 2026, owner asked for more):** a slowly drifting blue light, marching dashed construction lines, small yellow dots travelling along them, a faint scan line sweeping down, and sketches (floor plan, roof, stair, dimension, compass) that draw in and fade at the screen edges. It's lighter on phones and all of it is off for reduced motion.
  - **Background:** drawing-sheet border with zone ticks, a few dashed construction lines, and drafting symbols (north arrow, section mark, scale bar, dimension) that drift slightly on scroll. Also a vignette and grain. **No full grid**: the owner doesn't want a "gridded screen".
  - **Panels:** solid cards with corner registration marks. Dimension-line dividers between sections and under page heroes. Hatched corners on the call-to-action boxes. No glass and no glows.
  - **Hero turned up (28 Nov 2026, CSS section 20):** a bigger headline, and a yellow marker ring that draws round the last word of the headline. After the phone rises, an "Incoming call" pop-up appears and the phone's Call button pulses. The owner said to keep the current colours and fonts.
  - **Home hero** (`.plan`): a house elevation drawing with dimension lines and a phone showing the "Roofing Co." concept. It draws itself in on load; this is the one authored motion. The title block says "CONCEPT".
  - Decorative `// labels` above headings were removed. The "Step N" labels on How It Works were kept, because they show the order.
  - **Home page order (28 Nov 2026):**
    1. Hero.
    2. Scrolling trades strip.
    3. Trust badges.
    4. Job journey: a dot runs along search → site → call → booked, in a loop. JS section 6 lines the dot up with each step on phones.
    5. What's included: builder photo with an "example" enquiry popping in.
    6. Three trade concept sites: real pages in `concepts/` (roofer, plumber, electrician) shown live in the cards at phone width, scrolling slowly. No "view full design" links (owner removed them).
    7. CRM.
    8. One-per-area (panel).
    9. Review page.
    10. Contact.
    11. Final call to action.
    No prices on the home page (owner's choice, 29 Nov 2026): they're only on the Pricing page.
  - **Photos:** free Unsplash photos in `images/` (roofer, plumber, electrician, builder), with credits in `images/CREDITS.md`. They're never shown as client work.
  - **Voice:** agency "we" everywhere. Only one founder line on About, plus the legal pages.
  - **Phones and tablets:** a fixed "Call now / Free consultation" bar shows below 1100px (CSS section 15).
  - Respects `prefers-reduced-motion`.
  - **Concept sites (`concepts/`, 29 Nov 2026):** built on our own `style.css` layout, with `concepts/concept.css` giving each trade its own look to show range: roofer = slate and terracotta, Zilla Slab + Work Sans; plumber = white and teal, Red Hat Display/Text; electrician = charcoal and safety yellow, Barlow Condensed capitals. Each has a before/after slider with its own animation (tiles landing on the roof, boiler pipes running in, fuse board breakers flipping on). They're `noindex`, have no phone numbers, the forms don't send, and a yellow "Concept design… not a real business" strip shows when opened on their own. The pages are generated from a one-off script (not kept), so edit the HTML directly.
  - **Services before/after:** a dated "Roofing Co." site against the live roofer concept page.
  - **Pricing page order (owner's choice, 29 Nov 2026):** headline "A website that pays for itself." → price cards → "£2,000+ typical agency vs £250" comparison (the £2,000+ figure is the owner's) → payback calculator ("Worried about £175 a month? Here's the maths.", marked as an example, not a promise) → small print → book a call.
  - **Home headline (29 Nov 2026, owner's own words):** "Websites that set you apart, build trust and win more business." The yellow ring goes round "business.".
  - Detector exceptions are recorded in `.impeccable/config.json`: grid and stripe gradients are allowed in style.css, because they're the blueprint ticks and hatching.

## Copywriting brief (apply to each section the owner names)
- Act as an elite copywriter and CRO strategist. The tone is premium, confident, expert, trustworthy and results-driven, with no jargon. It should never sound amateur or desperate.
- Sell benefits, not features: more enquiries, leads, traffic, visibility, trust and revenue. Start from the client's pain, then the fix. Answer objections early. Create a sense of opportunity, never fake urgency.
- Main button is always "Book your free consultation" (header and phone bar: "Free consultation"). Don't say "strategy consultation". Keep other CTAs in a confident, plain style.
- Work SEO keywords in naturally (UK website design etc.).
- Frame the copy around websites that win customers. Don't claim marketing services we don't offer.
- The owner likes to **pick from 3–4 options**, so offer choices before changing headline-type copy.

## Placeholders
- **Legal pages:** yellow `[...]` spots on privacy.html and terms.html still need the owner's company name, number, registered office address, ICO number, email provider, CRM provider and VAT status.
- Everything else is filled. All photo boxes were replaced with graphics drawn in code (CSS section 14: `.art`, `.devices`, `.phone`, `.concept`, `.flow`, `.ba`, `.founder`, `.board`, `.agenda`, `.offer`).
- Home "Concept work" shows 3 made-up sample sites (in `concepts/`), clearly labelled as not real clients. Swap in real projects once there are some.
- Removed for now (no clients yet): logo strip, recent work, client spotlight, testimonials, "we come to you" visits.
- Privacy and terms have starter wording, not legal advice. Defaults the owner confirmed on 28 Nov 2026: fee due before build, retainer billed monthly in advance from launch, no part-month refunds, client owns the design once paid and the domain is registered for them, enquiries deleted after 12 months, client records kept 6 years, England and Wales law.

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
  - New chat: reviewed where we left off.
  - Full "founding client" rewrite of all 8 pages: filled every placeholder, added CRM & Automation, real prices, founding offer, area exclusivity, community angle, Iwan's story, concept designs, FAQ, and proper starter privacy policy and terms.

- **28 Nov 2026 (later):**
  - Set up Impeccable: `PRODUCT.md` holds the business facts it designs to.
  - Ran two critiques of the home page (19/32), saved in `.impeccable/critique/`.
  - Switched to the blueprint look and the trades-first home page.
  - Added the call bar, Unsplash photos, agency voice and the bolder hero.
  - Removed the founding / free set-up offer.
  - Made colour, font and layout previews in `notes/`. The owner said **keep the current colours, fonts and layout**.
- **28 Nov 2026 (polish pass):**
  - The main action now has **one name everywhere**: "Book your free consultation", with the header and phone bar reading "Free consultation".
  - "Strategy consultation" was dropped everywhere.
  - The footer now says "UK trades".
  - On phones, the heading always comes before its picture.
  - Drafting symbols only show on screens 1400px or wider, so they never touch content.
  - Concept sites have labelled service tiles.
  - The review mock-up is branded "Roofing Co.".
  - One-per-area is now a panel.
  - The heading order is fixed: there are screen-reader-only h2s on pricing and how-it-works, and the duplicate "Step N" and service tags were removed.
  - Fade-ins only hide content when JS runs (`html.js`).
  - The price was added to the home page, then removed again on 29 Nov at the owner's request.

- **29 Nov 2026:**
  - Removed the falling scan line from the background, and the prices from the home page (prices only show on the Pricing page now).
  - About page: one "not taken on" row instead of two.
  - How It Works: one free call now covers the consultation AND the homepage demo, followed by set-up and company info. The free homepage demo is a real offer (confirmed by the owner).
  - Home concept cards are now full mini websites (`.ms`, CSS section 23) for a roofer, plumber and electrician. They scroll like real sites.
  - Services before/after: a made-up dated site ("AJ Roofing Services") against the rebuilt roofer mini site.
  - Chat box bottom right (JS section 7, CSS section 24): a guided assistant with no server or AI. Answers are in `CHAT_ANSWERS`, and the call-back request goes through mailto. There's no WhatsApp: the owner isn't on it.
  - Privacy and Terms rewritten as our own versions (same topics as innov8, not copied).
    - The owner said: limited company. ICO status unknown.
    - When a client leaves, the site comes down and the domain is cancelled. We own the design and code, and the client owns their content.
    - Yellow placeholders still to fill: [COMPANY NAME], [COMPANY NUMBER], [REGISTERED OFFICE ADDRESS] (legally required on a Ltd's website), [ICO NUMBER], [EMAIL PROVIDER], [CRM PROVIDER], and VAT status.
  - The design checker now allows the owner's choices: fonts, blueprint ticks and hatching, and the trades strip (`.impeccable/config.json`).
  - Everything is committed, but **not yet pushed**: the owner needs to click Push origin in GitHub Desktop.

- **29 Nov 2026 (later):**
  - Home headline changed to the owner's own wording (see above).
  - Concept cards rebuilt as full trade websites on our own template, each with its own colours and fonts, plus before/after sliders. The old hand-drawn `.ms` mini sites were deleted.
  - Services "after" now shows the live roofer concept.
  - Pricing: new headline, £2,000+ comparison, payback calculator, new section order.
  - Design checker: allowed the scrolling strips on the home and concept pages.
  - All committed, **not pushed**.

- **30 Nov 2026:**
  - Split the offer into two packages, Website Build & Care and Website + CRM (website included), on Pricing, Services, Terms, the home and contact forms, and the chat box. The owner set the Website + CRM price at £450 + £275/month.
  - Saved the owner's customer set-up checklist in `notes/client-process/customer-setup-steps.md` (private). The owner wants **only the steps** there.
  - Talked through (no site changes):
    - **Reviews:** Google is the main source, plus a short feedback form for website quotes and permission. Ask on launch day, then again at 6–8 weeks for results. Follow UK fake-review rules.
    - **CRM tool:** recommended GoHighLevel over building our own. Claude can build the review page and embed a free booking tool, but missed-call texts and quote follow-ups need an always-on platform.
    - **Basics:** SEO, local SEO, GEO, Google Business Profile, and domains/DNS (change the A/CNAME records only, never MX).
  - The owner tried installing the terminal version of Claude Code. It isn't installed yet: the install command hadn't been run. Optional, since the desktop app does everything.
  - Owner said to leave the chat box's "WhatsApp buttons" line and the Services "Go further" cards as they are for now.
  - GoHighLevel plan agreed. To avoid its complexity: build only the 4 automations plus the job board, start from a trades snapshot or pay a freelancer for the first one, use GHL's onboarding and HighLevel University, practise on Blueprint Workflows first, and go one step a day.
  - Connecting Claude Code to GHL: (1) the built-in browser pane, with the owner signing in, for set-up screens; (2) GHL's own MCP server for data (contacts, pipeline, calendars, messages), not in the connector registry here, which needs a Private Integration key the owner adds themselves; (3) the API for custom bits later.
  - Everything is committed, **not pushed**.

- **1 Dec 2026:**
  - Owner is staying a **sole trader for now** (no Ltd yet: too much admin). The legal pages still say "limited company" and need changing to "Iwan Price trading as Blueprint Workflows".
  - Bought blueprintworkflows.co.uk on GoDaddy and connected it to GitHub Pages. HTTPS is enforced, and the site is live at https://blueprintworkflows.co.uk.
  - Email: chose Google Workspace Business Starter (monthly), with the main user iwan@ and hello@ as an alias. Google was still verifying the account at the end of the day. The domain verification and MX records aren't done yet.
  - The GoDaddy connector here can't edit DNS (it only reads domains and does mailboxes). It also wasn't signed in yet.
  - Site contact email changed to iwan@ everywhere (pages, forms, chat, legal pages).
  - Terms section 11 now has an **optional £500 buy-out** (the owner's price): the client keeps the site, gets the files and the domain moved to their own account, then pays their own running costs, does their own edits and maintenance, and adds their own card to anything we were paying for. It covers the website and domain only, never the CRM (owner, 1 Dec 2026). Cancelling without the buy-out is still allowed (so "no contract, cancel any time" stays true).
  - Added the domain, hosting and email steps for clients to the private set-up checklist. For client sites, use Netlify (real forms and redirects), not GitHub Pages.
  - Client process agreed with the owner (it's in the checklist):
    - **New domain:** buy it in our GoDaddy account with our email, with the client's business name as the owner.
    - **Build:** build here, test on a Netlify link, then point the DNS at Netlify.
    - **Email:** on the client's own card, with them as the admin.
    - **Google Business Profile:** just add the web address.
    - **Existing domain:** look up the registrar, nameservers and MX; get Delegate Access; screenshot the DNS; change only A and www; add redirects; check for a bundled domain, email or DNS at the old host and save old photos and text before cancelling.
  - All of today's work is pushed and live (checked 1 Dec).
- **2 Dec 2026:**
  - Google Workspace email is live (iwan@); all records checked.
  - New logo on all 8 pages (header and footer) plus a favicon, after three rounds of options. The owner picked "B: corner marks" (see "Logo" above).
  - Email branding:
    - **Profile picture:** redrawn to fit Google's round crop (`images/profile-picture.png`/`.jpg`). The owner couldn't set it on myaccount ("managed by your organisation"), so it's set in admin.google.com → Directory → Users. It shows on the account but not yet on received emails. Wait up to 48h; Outlook and Apple Mail never show it anyway.
    - **Gmail signature:** works. The navy B icon (`images/email-signature-icon.png`, hosted on the site), a blue line, then the name, "Blueprint Workflows", phone and website. The copy-paste source is `notes/email-signature.html`. The fix was that the "Signature defaults" were set to "No signature"; they're now "Main".
  - Logo kit: one file per upload spot, at the right size: `notes/brand-kit/` (PNG) and `~/Documents/Blueprint Workflows Logos/` (JPEG). These are: 1 Google profile 512², 2 Gmail logo 320×132 (Google needs PNG/GIF for this one), 3 signature 440×150, 4 Google Business logo 720², 5 Google Business cover 1024×576 ("Websites for UK trades"), and 6/7 logo on white/navy 1200×400 for GHL and documents. To edit the logo, ask Claude, who re-renders all the sizes from the design. Don't edit the images directly.
  - The owner committed stray copies of `email-signature-logo.png`, `profile-picture.png` and `profile-picture.jpg` at the repo root (commits "logo"). They're harmless, but ask before deleting them.
  - Everything is pushed and live.

- **3 Dec 2026:**
  - Talked through UK laws (UK GDPR, PECR, ICO fee, E-Commerce Regs needing a geographic address, business-name rules, DMCC Act). Owner to do: ICO fee self-assessment, get a virtual business address, then Claude fixes the legal pages.
  - Owner will use Google Analytics, the GHL chat widget, a GHL booking calendar and an ads pixel, so we built our own cookie banner (Accept all / Reject all / Choose), a "Cookie settings" link in all 8 footers, and rewrote privacy section 10 with the cookie list. All tool IDs are blank, so nothing tracks yet. The GHL cookie names are a yellow placeholder.

- **4–12 Dec 2026 (no site changes):**
  - **ICO:** web design needs the ICO fee (about £52 a year). Advice: stay a sole trader and register with the ICO now, before the first client.
  - **Cold email:** the owner picked "Option A" ("I looked at your site"). Emails 1–3, the "thing I noticed" red-flag list and the rules are in `notes/outreach/cold-email-option-a.md` (private). Cold email only to Ltd companies (PECR), always with an opt-out.
  - **Outreach process:** Claude gives the owner **10 leads at a time** as a CSV (first_name, company_name, email, phone, website, website_observation, tags). The full opening line goes in website_observation, and the owner sends them in GHL. No drip-finder workflow. An optional lead-finder script is offered, but it needs Google Places and Companies House keys that the owner pastes in themselves.
  - **Cold domain:** the owner doesn't want the main domain touched at all. Plan: a lookalike domain (top pick **getblueprintworkflows.co.uk**, then tryblueprintworkflows.co.uk; buy the .com only to protect the brand; no hyphens), at most 5 inboxes per domain and 30 emails per inbox per day. Start with 1 domain and 2 inboxes, with a separate Google Workspace (not GoDaddy's Microsoft 365). Warm up at 10, then 20, then 30 a day. Use a separate GHL sub-account, "Blueprint Workflows – Outreach". Interested replies move to iwan@. **Not bought yet.**
  - **GHL email (main sub-account):**
    - **Never** add GHL/Mailgun MX, SPF or DMARC on `@` of blueprintworkflows.co.uk, because it would break Google email. The owner deleted the root-domain entry in GHL.
    - **Manual emails** use the Gmail two-way sync (user profile, "Send from that address" and "Sync the mailbox to conversations"), so they send from iwan@ and replies land in GHL. **Works** (tested).
    - **Automated emails:** the plan is to re-add `hello.blueprintworkflows.co.uk` as the LC Email dedicated domain (From iwan@hello…, Reply-to iwan@). Its DNS records still exist at GoDaddy, so don't delete them. A DKIM record at `smtp._domainkey.hello` may still need adding.
  - **GHL workflow:** the cold-outreach workflow uses Settings → Stop on response, not an If/Else. A separate "Cold outreach – replies" workflow (trigger Customer Replied, Email channel, tag cold-outreach) creates an opportunity in Sales at New Lead and sends an internal notification. Handle "no thanks" by setting DND by hand.
  - **GHL "Demo call" calendar:** made for calls agreed on the phone. It's being set up with Google Meet as the location (Zoom optional, but the free plan stops at 40 minutes), confirmation emails to the contact and to Iwan, and reminders 24h and 1h before. Put `{{appointment.meeting_location}}` in the email templates so the join link shows. The first test had **no join link**. Fixes were given; retest not confirmed.
  - Talked through: inbound lead ideas, a plain one-line description of what we sell, payment processors and Loom.

- **12–13 Dec 2026 (outreach set-up, no site changes):**
  - **Cold domain bought: `blueprintworkflows.uk`** (GoDaddy), instead of getblueprintworkflows.co.uk. It forwards (301) to https://blueprintworkflows.co.uk (tested).
  - **Separate Google Workspace** for it. First inbox **hello@blueprintworkflows.uk**. Recovery contact is the owner's personal email, not the main domain. A second person-named inbox (iwan@blueprintworkflows.uk) is optional, for later.
  - **DNS on blueprintworkflows.uk (checked by Claude, all correct):** MX smtp.google.com (priority 1); SPF via GoDaddy's SPF manager (`@` includes `dc-bdaca08905._spfm`, which includes `_spf.google.com`); DKIM `google._domainkey`; DMARC `p=quarantine` with reports to GoDaddy (left as is). The main domain was not touched.
  - **GHL sub-account "Blueprint Workflows – Outreach"** created (location id `r2MHCLWmq9Ke1lxGMHEU`).
  - **Mailgun / LC Email was turned down for outreach.** GHL's Ask AI kept pushing a dedicated sending domain on blueprintworkflows.uk. We said no: it sends from GHL's shared servers (wasting the Google warm-up), GHL's rules don't suit cold email, and its MX records would break the hello@ inbox. **Never add Mailgun MX on blueprintworkflows.uk.**
  - **How sending works (tested, works):** outreach has its **own GHL user, hello@blueprintworkflows.uk** (Account type, Admin, Outreach sub-account only). Its Gmail is connected under **Settings → My Profile → Email and conversations → Email two way sync** (this is the place, not Settings → Integrations → Google Marketplace, which is only Drive/Sheets). Test 4 arrived from hello@blueprintworkflows.uk, mailed-by and signed-by blueprintworkflows.uk.
    - Before that, emails sent while logged in as iwan@ went out through the main iwan@ Gmail, and emails from the hello@ user with no sync went via GHL's shared `mail.msgsndrs.org`. Both wrong.
  - **Rule:** outreach = a separate "Outreach" Chrome profile, logged in to GHL as **hello@**. Main business = normal Chrome, logged in as **iwan@**. Never send email from the iwan@ login inside Outreach.
  - **Google sign-in trouble:** passkeys caused a loop (clicking "Approve passkey" switched to the iwan@ account). A pending passkey on the main iwan@ account is waiting 6 days; the owner can delete it in myaccount → Security → Passkeys. For "We couldn't verify it's you" on hello@: admin.google.com (new Workspace) → Directory → Users → hello → Security → Login challenge → Turn off for 10 mins.
  - **No links in cold emails**, including the signature (no website, no hosted logo image). Outreach signature: "Iwan Price / Blueprint Workflows · 07375 796136". Send the website link only after an interested reply.
  - **Done by the owner (13 Dec):** reply test (replies land in Outreach → Conversations) and DKIM "Authenticating email".
  - **Warm-up tool: Mailreach** (owner's choice, 13 Dec; warm-up only, priced per inbox, so no overlap with GHL). Sign up and connect hello@ in the Outreach Chrome profile, then turn warm-up on with default settings. If Google blocks the app: new Workspace admin → Security → Access and data control → API controls → Manage Third-Party App Access → set Mailreach to Trusted. Mailreach's warm-up emails show in the hello@ inbox and GHL Conversations; that's normal, leave them alone. **Not yet confirmed connected.** If it starts 13 Dec, the first cold emails are possible from about 27 Dec, realistically early January after Christmas.
  - **Warm-up plan given:** a warm-up tool, always on. Weeks 1–2: no cold email. Week 3: 10 a day, week 4: 20, then 30 per inbox max. Plain text, weekdays, bounces under 2%. Also Google Postmaster Tools (postmaster.google.com, verify with a TXT record) and a mail-tester.com check (aim 9/10+).

- **14–16 Dec 2026 (GHL set-up and planning, no site changes):**
  - **Company plan changed:** the owner now wants a **Ltd company** (this replaces the 1 Dec "sole trader for now" decision). Their short list is: set up the Ltd (Companies House needs a registered office address, so get a virtual address first), open Tide, set up Stripe, then buy the GHL phone numbers. Also needed before the first client: ICO fee in the company's name, billing details moved to the Ltd on GoDaddy, Google, GHL and Mailreach, professional indemnity insurance, and then Claude fills the legal pages with the company name, number, address and ICO number.
  - **Two GHL accounts, two jobs:** Main (iwan@, `.co.uk`) is for the owner's own business and paying clients. Outreach (hello@`.uk`) is for cold contact only. Leads stay in the Outreach pipeline (New → Emailed → Interested → Call booked → Demo done → Won / Lost) until they pay, then are added as a contact in Main. Calls for outreach leads are set up with a Google Calendar invite and Meet link from hello@. Each Website + CRM client gets their own sub-account from a trades snapshot; website-only clients don't.
  - **No dedicated sending domain in Outreach** (decided again). For Main, `hello.blueprintworkflows.co.uk` is still to be re-added, with Reply-to set to iwan@.
  - **Open risk:** hand-sent emails go through Google, but **workflow emails may go through GHL's own mail system**. The mailed-by test is still to do: make a workflow (trigger: tag `test-email` added; action: Send Email from hello@blueprintworkflows.uk with the text-only signature), publish it, tag a test contact using the owner's personal email, then check "mailed-by" in Gmail. If it says msgsndrs, add Google SMTP as the sending provider in Outreach (the owner types the app password). A blank workflow was created in Outreach but not built.
  - **Snapshots:** import in Agency view, then push into each sub-account (can't import straight into one). Never push the outreach snapshot into Main. After pushing, check workflows are Draft, the From address is right, there are no links, and overwrite is off. The owner is replacing the Demo call calendar from a snapshot: add the new one, test the join link and reminders, then delete the old one.
  - **White label:** the owner was going to set up `app.blueprintworkflows.co.uk` (Agency → Settings → Company → Whitelabel domain) and `link.blueprintworkflows.co.uk` (API domain). CNAME records only at GoDaddy, never MX. **Not confirmed done.**
  - **Website template in GHL:** the snapshot brought in a SaaS website template ("Your Agency SAAS Website - StoneScaling V2", Main → Sites → Websites). The owner connected `go.blueprintworkflows.co.uk` to it (CNAME to `sites.ludicrous.cloud`; checked: DNS right, HTTPS not yet loading). **Never remove the A records on the bare domain**: GHL's "conflicting DNS" message is about the bare domain, and those records are what serve the real site on GitHub Pages. Don't publish the template until it is cleaned of anything made up. The real site stays on GitHub Pages.
  - **Forms:** the site's contact form only opens the visitor's email app, so leads can be lost. Plan: the owner makes a GHL form (Sites → Forms), copies the embed code, and Claude pastes it into the site (js/main.js section 3 and the forms on consultancy.html and the home page).
  - **Phone numbers:** each sub-account has its own numbers and wallet. Plan: one GHL number in Main (client calls, booking reminders), one in Outreach later for cold calls and texts, and one per client in their own sub-account. Clients keep their own number and forward missed calls to the GHL number, which sends the text-back. Cost goes into the £275 retainer. UK number price not confirmed (US local is about $1.15 a month, UK texts about $0.05 each). UK numbers need a business name and address check. Buy the Outreach number only when cold calling starts. **Correction to earlier advice:** cold texts to Ltd companies are allowed under PECR with identification and an opt-out, like cold email (sole traders need consent); check TPS and CTPS before cold calls.
  - **WhatsApp:** skip the full integration (needs Meta approval and fees, and isn't one of the packages). A "Chat on WhatsApp" link button on a client's site is fine if they ask.
  - Extra: a GHL pricing and usage check, and the ICO fee explained (about £52 a year, needed because the business stores personal data).

## Next up
- **Right now (16 Dec 2026):**
  1. **Owner:** virtual address → Ltd company → Tide → Stripe → GHL number in Main. These are the only four things on the owner's list for now.
  2. **Owner:** confirm Mailreach is connected and warm-up is on (screenshot), and note the start date here.
  3. **Together:** finish the test workflow and the mailed-by check (see the 14–16 Dec log).
  4. **Owner:** make the GHL form and paste the embed code, then Claude adds it to the site.
  5. Once the Ltd exists, Claude updates privacy.html and terms.html (this replaces the sole-trader wording item below).
- **Older items:**
- **Next chat (start here):**
  1. **Email is done** (2 Dec): Workspace, DNS records, signature and profile photo. Check that the profile photo shows on received emails by about 4 Dec. Optional: upload `2-gmail-logo-320x132.png` in admin → Account settings → Personalisation, and add a hello@ alias.
  2. ~~Sole-trader wording~~ **Superseded (16 Dec):** the owner is now forming a Ltd, so the legal pages keep "limited company" and just need the company name, number, registered office address, ICO number, VAT status and email provider (now Google Workspace).
  3. ~~Register as self-employed with HMRC~~ **Superseded (16 Dec):** not needed if trading through the Ltd.
  4. **Owner:** do the ICO fee self-assessment (ico.org.uk) and get a virtual business address (the E-Commerce Regs need a geographic address on the site). Then Claude adds both to the legal pages.
  5. **Cookies:** when each tool is ready, paste its ID into `CONSENT` in js/main.js, and fill the GHL cookie names in privacy section 10.
- **Outreach (start here next chat, 14 Dec):**
  1. ~~Reply test~~ and 2. ~~DKIM "Authenticating email"~~: **both done** (owner, 13 Dec).
  3. **Warm-up:** owner chose **Mailreach** (13 Dec). Check that hello@ shows as connected with warm-up ON (ask for a screenshot) and note the start date here. Day 1 of warm-up = the day it's connected; no cold email for 2 weeks. If Mailreach offers a spam/deliverability test, review the score.
  4. **Outreach signature** in hello@ Gmail: text only, no links or images.
  5. Optional: Postmaster Tools, mail-tester.com check, delete the test contacts, delete the pending passkey on iwan@.
  6. **While warming up, build in Outreach (logged in as hello@):** custom field "Website observation" (multi-line), Sales pipeline (New Lead → Call booked → Demo done → Won → Lost), tag `cold-outreach`, then the two workflows (emails 1–3 with Stop on response; "Cold outreach – replies"). Test that a **workflow** email also goes out through Google (check mailed-by), not msgsndrs.
  7. **Update `notes/outreach/cold-email-option-a.md`:** remove the website from the email 1 signature and change "Send from iwan@" to hello@blueprintworkflows.uk (offered, not done yet).
  8. Claude gives the first 10 leads as a CSV when the owner asks (ready for week 3).
- **GHL main sub-account:**
  1. **Demo call calendar:** make a new test booking and check that the confirmation has a Meet (or Zoom) link and that the 24h reminder sends.
  2. Re-add `hello.blueprintworkflows.co.uk` in GHL Email Services for automated emails, and send Claude a screenshot of any unverified record.
- **Then GHL (the GHL trial and the Blueprint Workflows sub-account are already set up):**
  3. **Together:** build the job board (pipeline: New lead → Quoted → Booked → Done), with Claude guiding screen by screen in the browser pane. The owner signs in; never handle their password.
  4. Then, one a day: website form → pipeline, missed-call text-back, booking calendar and reminder, quote follow-up, review request, then save as a snapshot.
- **Owner:** check the live site on a real phone, especially the new logo, the animations, the chat box and the mini websites.
- **Owner:** send the legal details for the privacy and terms placeholders: company name, number, registered office, ICO number, email provider and VAT status. Check the ICO register at ico.org.uk.
- **Owner:** get the legal pages checked by someone qualified before taking on real clients.
- Still open from the critique:
  - calmer motion on phones;
  - a shorter middle section on the home page (CRM, one-per-area and review page);
  - the Services "Go further" cards use a template icon pattern (icon box stacked above each heading; the checker flags it);
  - the Pricing small-print cards still repeat "No contract / No hidden costs / No page limits".
- Check the concept cards and the pricing calculator on a real phone after pushing. On phones the concept cards can't be dragged or scrolled by hand (on purpose).
- The forms, chat call-back and email links all use iwan@blueprintworkflows.co.uk, which works now (2 Dec).
- Tweak any headline the owner doesn't like (offer 3–4 options).
- Owner to confirm the CRM tool (likely GoHighLevel) and start the trial on Blueprint Workflows' own leads.
- Offered, not started: add a review page and a booking section to the roofer concept site, to show what Website + CRM looks like.
- For real clients, use a proper form service (Netlify Forms, Formspree or the CRM's forms), not mailto.
- Once real clients exist: add testimonials and case studies, and replace the concept designs.
- **Soon (recommended next after the legal wording):** Google Search Console (10 minutes), then a Google Business Profile with the address hidden (the logo and cover are ready in the logo kit).

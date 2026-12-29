# Task: rewrite the content of keelbit.com

You are working in `C:\work\_other\keelbit.com`: the website of Keelbit Software
s. r. o. (React 17, Create React App, Tailwind 3, published to GitHub Pages).
Rewrite its copy to match where the company is heading. Read every file under
`src/pages`, `src/components` and `public/index.html` before you change anything.

## Why

The site describes a generic cloud consultancy. The company now does two things,
and the site should say both within the first screen:

1. **It builds and runs its own AI-powered products**: Foxuki today, autonomous
   online shops next.
2. **It builds, modernizes and runs software for clients**: the existing business,
   which continues.

The link between them is the argument of the page: we run our own products in
production, so clients get engineering that has been tested on ourselves.

Two readers matter most: a company looking for someone to build or modernize an
application, and a reviewer at a payment provider (Stripe) checking what the
company sells and who is behind it. Both should have their answer without
scrolling far.

## Facts you may use

**Company:** Keelbit Software s. r. o., Jablonec 36, 900 86 Jablonec, Slovakia.
IČO 47994762, DIČ 2024172722. Contact: info@keelbit.com.

**Foxuki** (<https://foxuki.com>): an app that keeps a family's calendar, money,
chores and games in one place, with an optional AI assistant. In public beta, in
English and Slovak, runs in the browser. There is a free plan and a paid
subscription. Operated by Keelbit Software. Do not state its prices here, they
are changing; link to foxuki.com.

**Autonomous online shops** (in development, first shop planned for Q1 2027):
online shops set up on demand, where AI agents do the daily work around the shop:
- choosing products from supplier offers, pricing and margins
- product texts, articles and SEO
- product feeds and advertising campaigns within an approved budget
- stock, orders, invoicing and returns connected in one system

People stay in charge of the decisions that matter: refunds, raising a budget and
legal documents always need a person's approval. Built on WooCommerce. The first
shops are Keelbit's own; shops for clients follow.

**Services for clients** (all four existing ones stay, plus AI):
- AI integration and automation: assistants, agents and automated workflows in
  existing systems, with permissions, spending limits and human approval
- Application development
- Application modernization: legacy systems moved step by step to maintainable,
  cloud-ready architecture (containers, microservices or serverless where they
  pay off)
- Hosting and managed services
- Database services: migration, modernization, high availability

## Wording

- Use **"AI-powered"** for the products and the company. Do not use "AI-first":
  Foxuki works fully without its assistant, so the claim would be untrue.
- "Autonomous" is for the online shops only. Say next to it what a person still
  approves.
- English, plain and concrete. Say what the thing does for the reader. Drop the
  current slogans ("take your business to the next level", "Building Scalable Tech
  for the Future", "Fast, secure, and future-ready").
- Do not invent anything: no clients, testimonials, numbers, years of experience,
  certifications, partnerships or team size. Mark what is in beta and what is in
  development.
- The current copy promises "24/7 support". Remove it; the owner has not
  confirmed it.

## Pages and sections

Keep the single home page plus `/contact`. Suggested order and draft copy, which
you may improve:

1. **Hero** (`Hero.js`). Headline: "We build and run AI-powered software." Under
   it: "Keelbit creates its own digital products, from the family app Foxuki to
   autonomous online shops, and builds and modernizes applications for other
   companies." Primary button "Talk to us" to `/contact`, secondary "See our
   products" to `#products`.
2. **Products** (new `Products.js`, `id="products"`). Two cards: Foxuki, badge
   "Beta", link to foxuki.com; Autonomous online shops, badge "In development",
   link to `/contact`.
3. **Services** (`Services.js`, `id="services"`). The five services above, two or
   three sentences each. Application modernization gets the same weight as AI,
   not a footnote.
4. **How we work with AI** (short, new or inside About). Agents get only the
   access they need, spending has limits set in the system, changes are recorded,
   and a person approves money and legal matters.
5. **About** (`Intro.js`, `id="about"`). Who the company is, in Slovakia, and
   the argument from "Why". Shorten the two "keel" paragraphs at the end of
   `Services.js` to one sentence about the name and move it here.
6. **Call to action** (`Cta.js`) and **footer** (`Footer.js`). Keep the company
   details in the footer and add info@keelbit.com and a link to Foxuki.

Update `NavLinks.js` and the footer links to: Products, Services, About, Contact.

## Metadata

- `public/index.html` still has the Create React App defaults: the title is "React
  App", which is all that a visitor without JavaScript sees. Set a real title and
  description, Open Graph tags, and a `noscript` text that says in two sentences
  what the company does, with its name, address and e-mail.
- Make the page titles in `App.js` and `Contact.js`, the `name` in
  `manifest.json` and `site.webmanifest`, and the intro of `README.md` agree with
  the new copy.

## Limits

- This is a content task. Keep the stack, the colours, the logo and the visual
  style. Do not upgrade dependencies. Reuse existing images; five service cards
  must still look balanced on every width.
- Do not add analytics, cookies, forms to outside services or new dependencies.
- Do not change `public/CNAME` or the 404 fallback in `postbuild`.
- Do not commit, push or run `npm run deploy` until the owner says so. The deploy
  publishes the live site.

## Done when

- `npm run build` passes without new warnings.
- You have looked at the home page and `/contact` in a browser at phone, tablet and
  desktop width, and every navigation link lands on its section.
- A search of `src` and `public` finds no "React App", "24/7", "AI-first" or the
  dropped slogans.
- You have shown the owner the final copy, and listed anything you were unsure of.

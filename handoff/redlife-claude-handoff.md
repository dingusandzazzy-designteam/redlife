# RedLife Landing Page Handoff

## Project

Static RedLife webinar landing page.

Repository root:

`E:\DZ\Redlife`

Main files:

- `index.html`
- `styles.css`
- `script.js`
- `assets/images/image_1.png` through `image_7.png`
- `documents/01.copy/RedLife- Redlight Funnel Flow _ Landing Page Copy V2.md`
- `PRODUCT.md`
- `DESIGN.md`

GitHub remote:

`https://github.com/dingusandzazzy-designteam/redlife.git`

Use this git safety flag when needed:

`git -c safe.directory=E:/DZ/Redlife ...`

## Current Status

The site has been refactored into a more cohesive webinar funnel:

1. Hero with H1, subheadline, CTA, YouTube-style video placeholder, and registration strip below.
2. Bridge section: "A Practical Wellness Tool Many People Overlook."
3. Root cause section with full background image using `assets/images/image_5.png`.
4. "What You'll Learn" section in cards.
5. Host authority section with photo and chips.
6. Bonus section without the mockup image.
7. Final CTA with repeated form.
8. Footer compliance disclaimer.

Latest user request before this handoff:

- Create this handoff because work will continue in Claude.

## Non-Negotiable Copy Rules

The user repeatedly emphasized:

- Do not alter approved copy unless explicitly asked.
- Do not invent data, claims, testimonials, bonuses, credentials, or medical/scientific claims.
- Maintain compliance-friendly wellness language.
- Avoid implying diagnosis, treatment, cure, or prevention of disease.

Approved copy source:

`documents/01.copy/RedLife- Redlight Funnel Flow _ Landing Page Copy V2.md`

Visible page text should be limited to that V2 copy plus explicitly authorized additions:

- `01` through `06` labels in What You'll Learn cards.
- Host chips:
  - `Research-led approach`
  - `Holistic wellness routines`
  - `Practical daily guidance`
- Footer disclaimer:
  - `This content is for educational purposes only and is not intended to diagnose, treat, cure, or prevent any disease. Individual results may vary.`

Useful validation command:

```powershell
node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); const copy=fs.readFileSync('documents/01.copy/RedLife- Redlight Funnel Flow _ Landing Page Copy V2.md','utf8').replace(/\r/g,''); const allowed=new Set(['Redlight Funnel Flow | Landing Page Copy','01','02','03','04','05','06','Research-led approach','Holistic wellness routines','Practical daily guidance','This content is for educational purposes only and is not intended to diagnose, treat, cure, or prevent any disease. Individual results may vary.']); const visible=[]; const text=html.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,''); const re=/>\s*([^<>]+?)\s*</g; let m; while((m=re.exec(text))){ const s=m[1].replace(/\s+/g,' ').trim(); if(s) visible.push(s); } const missing=[...new Set(visible)].filter(s=>!copy.includes(s)&&!allowed.has(s)); if(missing.length){ console.log('Unexpected visible text:'); missing.forEach(s=>console.log('- '+s)); process.exitCode=1; } else { console.log('Visible text is V2 copy plus authorized additions only.'); }"
```

## Design Direction

Current direction requested by user:

- Premium educational wellness webinar funnel.
- Deep black / near-black, red light therapy mood, warm off-white sections.
- Avoid generic SaaS look.
- Keep gradients only in the hero.
- Remove gradients elsewhere.
- Hero video placeholder should be larger and vertically centered with hero text.
- Root cause section currently uses `image_5.png` as full background.
- Bonus section should be calmer: no strong gradients and no mockup image.

Design context files were created for Impeccable:

- `PRODUCT.md`
- `DESIGN.md`
- `.impeccable/design.json` (ignored)

## Current CSS Notes

Important current patterns:

- `:root` tokens define red, ink, charcoal, paper, bone, rose, line, muted, radius.
- Hero keeps gradients:
  - `.hero`
  - `.hero::before`
  - `.youtube-placeholder`
  - `.youtube-placeholder::before`
  - `.hero-media::after`
- Outside hero, gradients should generally be removed or avoided.
- `root-section` currently uses:
  - `linear-gradient(...)` overlay plus `url("assets/images/image_5.png") center / cover`
  - User asked to make this image full background. If strict "gradients only in hero" is enforced, replace overlay with a pseudo-element or solid rgba background layer rather than CSS gradient.
- H1 was reduced for better wrapping:
  - `font-size: clamp(36px, 4.25vw, 62px)`
  - `max-width: 700px`
  - `line-height: 1.03`

## Assets

Current image usage:

- `image_1.png`: hero background.
- `image_2.png`: lifestyle image in intro.
- `image_3.png`: product detail image in root section.
- `image_4.png`: host image.
- `image_5.png`: root section background.
- `image_6.png`: bonus mockup, currently removed from page.
- `image_7.png`: mobile hero source.

## Tracking / Forms

`script.js`:

- Loads Meta Pixel only when `window.REDLIFE_META_PIXEL_ID` is not placeholder.
- Tracks `ViewContent`.
- Tracks `Lead` on `.lead-form` submit.
- Prevents default form submission and disables submitted button.

`index.html` has two forms:

- Hero registration strip.
- Final CTA form.

## Git / Ignore Notes

`.gitignore` ignores:

- `documents/`
- `prompts/`
- `.agents/`
- `.codex/`
- `.impeccable/`
- `.tools/`
- `codex-skills/`
- build/dependency/editor noise.

At time of handoff, likely modified/untracked files include:

- `.gitignore`
- `index.html`
- `styles.css`
- `PRODUCT.md`
- `DESIGN.md`
- `handoff/redlife-claude-handoff.md`

Documents and prompts are ignored and local.

## Suggested Next Steps

1. Run a visual preview locally.
2. Check hero desktop/mobile:
   - Video placeholder size.
   - Text contrast.
   - Registration strip spacing.
3. Check root cause background readability.
4. Enforce "gradients only in hero" if desired by removing the non-hero root-section gradient overlay.
5. Validate copy with the command above.
6. Commit/push only the files needed by the repo/site plus any chosen context docs.

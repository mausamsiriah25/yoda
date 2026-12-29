# PROJECT: YODA — Premium Browser Gaming Platform

Act as a senior full-stack engineer, UI/UX designer, brand designer, SEO specialist and technical architect.

I am building **YODA**, a premium browser-based gaming platform. Your task is to inspect my existing project folder, understand the six game design documents, and build a polished, production-oriented gaming website around them.

Do not treat this as a generic gaming template. YODA must have its own memorable brand identity, distinctive interface, responsive experience and scalable architecture.

---

# 1. FIRST: INSPECT THE EXISTING PROJECT

My project folder is named `yoda`.

Inside it, I have a folder:

`yoda/Games/`

It contains six game design documents:

1. `2048_Game_Plan.txt`
2. `Arrow_Escape_Game_Plan.txt`
3. `Happy_Glass_Game_Plan.txt`
4. `Last_Fighter_Game_Plan.txt`
5. `Minesweeper_Game_Plan.txt`
6. `Snake_Game_Plan.txt`

IMPORTANT:

- Open and read ALL six documents before designing or implementing any game.
- Understand the actual mechanics, rules, controls, progression, scoring and visual requirements of each game.
- Treat these documents as the source of truth.
- Do not invent replacement game concepts.
- Do not simplify or remove important features described in the documents.
- Do not rename `Last_Fighter`.
- Use the game information to create accurate game descriptions, cards, instructions, individual game pages and SEO content.
- Preserve the original game plan files.
- Do not overwrite or delete existing project files without permission.

First inspect the project structure and report your findings. Then prepare a short implementation plan and proceed in logical phases.

# 2. BRAND IDENTITY — YODA

Brand name: YODA

Brand category: Online browser gaming platform and gaming community.

Brand vision:

Create a place where people can discover, play, enjoy and compete in interesting browser games. Players should be able to build their gaming identity, track their progress, earn achievements and eventually participate in a community.

Brand personality:

- Futuristic
- Intelligent
- Playful
- Premium
- Innovative
- Community-oriented
- Modern and memorable

Create a unique visual identity for YODA.

## Logo and mascot

Design an original YODA logo and mascot.

Creative direction:

- A distinctive green mascot inspired by the broad archetype of a wise, mysterious, friendly alien mentor.
- Memorable silhouette.
- Modern geometric design.
- Intelligent and playful expression.
- Suitable for a gaming platform.
- A clean logo that works on dark backgrounds.
- A simplified version suitable for favicon, app icon and profile/avatar use.

IMPORTANT INTELLECTUAL PROPERTY RESTRICTION:

The brand should have an original mascot. Do NOT reproduce or closely imitate the Star Wars Yoda character, its face, ears, clothing, lightsaber, distinctive design, logos or artwork. Do not use Star Wars branding or claim an affiliation with it.

Create an original character with its own proportions, silhouette and personality. The inspiration is limited to the general idea of a wise green alien mentor.

Create:
- Primary logo.
- Secondary logo/icon.
- Mascot illustration.
- Favicon.
- Appropriate transparent logo assets where possible.

Keep the design system consistent throughout the website.

Note: The YODA brand name itself must be reviewed for trademark availability before commercial launch. Do not assume that the name is legally available.

# 3. UI/UX DESIGN DIRECTION

This is one of the most important requirements.

The website must have a BLACK + GREEN theme.

Primary visual direction:

- Deep black backgrounds.
- Dark charcoal surfaces.
- Distinctive YODA green accents.
- Subtle green glow effects.
- Premium typography.
- Carefully designed gradients.
- Glass effects only where they improve the interface.
- Smooth, meaningful animations.
- Strong visual hierarchy.
- Clean spacing and excellent readability.

Suggested starting palette (you may refine it):

- Background: #080B09
- Secondary background: #101612
- Card background: #141C17
- Primary green: #75E36A
- Secondary green: #39B54A
- Text: #F2F5F2
- Muted text: #9BA79D
- Borders: #26342A

Do not make every element neon green. Use green strategically.

Avoid:
- Generic AI-generated dashboard layouts.
- Excessive gradients.
- Excessive glowing borders.
- Unnecessary glassmorphism.
- Huge empty sections.
- Cluttered layouts.
- Random animations.
- Oversized cards.

The result should feel like a carefully designed premium gaming brand.

## Responsive design

Build mobile-first and ensure excellent experiences on:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.
- Wide screens.

Requirements:

- Responsive navigation.
- Mobile menu.
- Touch-friendly controls.
- Responsive game cards.
- Appropriate typography scaling.
- No horizontal overflow.
- Proper game viewport sizing.
- Accessible buttons and forms.
- Responsive profile and leaderboard layouts.

Do not simply shrink the desktop layout. Design a proper mobile experience.

# 4. WEBSITE STRUCTURE

Build the following pages and sections.

## A. Homepage

Create a visually impressive landing page.

Include:

1. Premium navbar with YODA logo.
2. Hero section introducing YODA.
3. Strong headline and call-to-action.
4. Featured games.
5. Explore all games section.
6. Recently added or popular games section, using real platform data when available.
7. Short section introducing the gaming experience.
8. How YODA works.
9. Community/competition preview.
10. Blog preview.
11. Feedback call-to-action.
12. Complete footer.

Do not fabricate popularity statistics, player counts or community numbers.

## B. Games library

Create a dedicated `/games` page.

Display all six games using the information collected from their design documents.

Each game card should contain:

- Game title.
- Original thumbnail or illustration.
- Short description.
- Category.
- Relevant difficulty or mode information.
- Play Now button.
- Appropriate game-specific details.

Games:

- 2048
- Arrow Escape
- Happy Glass
- Last_Fighter
- Minesweeper
- Snake

Create a good filtering/search experience if appropriate.

## C. Individual game pages

Create a dedicated route for each game:

- `/games/2048`
- `/games/arrow-escape`
- `/games/happy-glass`
- `/games/last-fighter`
- `/games/minesweeper`
- `/games/snake`

Each page should contain:

- Game title and introduction.
- Playable game area when the game is implemented.
- Instructions.
- Controls.
- Rules.
- Difficulty or level information.
- Relevant game information.
- Related games.
- Appropriate SEO metadata.

IMPORTANT: Do not create fake playable games just to make the pages look complete. If a game is not implemented yet, clearly indicate that it is coming soon.

Keep each game modular and independent.

## D. Player profile

Plan a shared YODA player identity.

Profile page should eventually display:

- Profile avatar.
- Username.
- Display name.
- Player ID.
- Registration date.
- Total games played.
- Achievements.
- Personal bests.
- Recently played games.
- Favorite games.
- Leaderboard rankings.

## E. Authentication

Prepare the interface for:

- Sign up.
- Login.
- Logout.
- Forgot password.
- Email verification.
- Google authentication (future integration).

Registration should request only necessary information:

- Username.
- Email.
- Password.

Profile avatar and display name can be optional.

Do not collect unnecessary personal information.

Use Supabase Auth when credentials and project configuration are available. Never expose service-role keys or other secrets in client-side code.

## F. Leaderboards

Create a dedicated leaderboard interface.

Prepare for:

- Global leaderboard.
- Individual game leaderboards.
- Player rankings.
- Score.
- Rank.
- Player profile links.

Do not fabricate real leaderboard data. Clearly distinguish sample/demo data from actual player results.

## G. Feedback system

I specifically want a feedback feature.

Add a visible Feedback option in the navbar, footer or an accessible floating control.

Create a professional feedback form.

Fields:

- Name (optional).
- Email (optional).
- Feedback category.
- Subject.
- Message.
- Optional screenshot attachment if supported.

Feedback categories:

- General Feedback.
- Bug Report.
- Game Suggestion.
- Feature Request.
- UI/UX Suggestion.
- Other.

Add:
- Input validation.
- Success confirmation.
- Error handling.
- Spam protection.
- Rate limiting where supported.
- Mobile-friendly form design.

Prepare a secure backend integration for storing feedback in Supabase.

Do not expose private credentials.

If Supabase is not configured yet, create a clearly documented integration boundary rather than pretending submissions are being saved.

# 5. FOOTER AND CREATOR CREDIT

Create a complete, well-organized footer.

It must contain:

- YODA logo.
- Short brand description.
- Games links.
- Important website links.
- Feedback link.
- Contact information placeholder if necessary.
- Social links only when actual URLs are provided.
- Copyright notice.

Include this exact credit:

**Developed by Mausam Siriah**

Make it visible but tasteful and professional.

Also include links to:

- Terms & Conditions.
- Privacy Policy.
- Cookie Policy.
- Cookie Settings.
- Feedback.

# 6. LEGAL, PRIVACY AND COOKIE MANAGEMENT

Create dedicated routes:

- `/terms`
- `/privacy`
- `/cookies`

Create a cookie consent interface that is responsive and visually consistent with YODA.

It must support:

- Accept All.
- Reject Non-Essential.
- Customize Preferences.

Cookie categories:

1. Strictly Necessary.
2. Analytics.
3. Functional.
4. Marketing.

Requirements:

- Necessary cookies must remain available where required for the service.
- Non-essential cookies and tracking scripts must not load before the required consent.
- Store consent preferences appropriately.
- Allow users to reopen Cookie Settings from the footer.
- Allow users to withdraw or change consent.
- Clearly explain cookie purposes.
- Do not treat simply visiting the website as consent.
- Ensure the consent choices actually control the relevant scripts and cookies.

## Privacy and compliance

Prepare privacy documentation and technical foundations considering:

- GDPR where applicable.
- Applicable Indian data protection requirements, including the DPDP framework.
- User data access and deletion processes.
- Account deletion.
- Data minimization.
- Data retention.
- Security.
- Third-party services.
- Cookie and analytics preferences.

Do not falsely claim that YODA is legally certified or fully GDPR compliant.

Do not invent a company address, legal entity, contact email, data controller details or legal guarantees.

Use clearly marked placeholders for information that the owner must supply.

Add an implementation checklist identifying items that require legal review before launch.

# 7. SEO — VERY HIGH PRIORITY

SEO is one of the most important goals of this project.

Build YODA using SEO-friendly architecture from the beginning.

Research relevant search intent and popular keywords related to:

- Free online games.
- Browser games.
- Play games online.
- Puzzle games.
- Free puzzle games.
- 2048 online.
- Snake game online.
- Minesweeper online.
- Arrow puzzle games.
- Physics puzzle games.
- Stickman fighting games.
- Casual games.
- Brain games.
- HTML5 games.

Do not blindly stuff keywords.

Create a keyword-to-page mapping so every page targets a relevant topic.

## Metadata

Implement unique metadata for every indexable page.

Include:

- Meta title.
- Meta description.
- Relevant keyword strategy.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Social sharing metadata.
- Robots metadata.

I also want meta keywords tags where technically appropriate, but do not treat them as a Google ranking factor. Avoid keyword stuffing.

Use the Next.js metadata system correctly.

Do not use identical titles and descriptions on every page.

## Technical SEO

Implement:

- Semantic HTML.
- Correct heading hierarchy.
- Descriptive page titles.
- Unique meta descriptions.
- Canonical URLs.
- Clean URL structure.
- Descriptive internal links.
- Optimized images.
- Alt text.
- Mobile-first indexing compatibility.
- Fast loading.
- Accessible content.
- Proper 404 page.
- Appropriate redirects.
- No broken internal links.
- No accidental duplicate pages.
- No accidental noindex on public pages.

Make sure important text content is available in crawlable HTML and not hidden only inside canvas or images.

## Sitemap

Generate a valid XML sitemap.

It must include relevant public, canonical pages:

- Homepage.
- Games library.
- Individual game pages.
- Public blog index.
- Published blog articles.
- Public legal pages where appropriate.

Do not include:

- Login pages.
- Private dashboards.
- Internal API endpoints.
- Private account data.
- Duplicate or non-canonical URLs.
- Unpublished articles.

Keep the sitemap updated when public content changes.

Use a configurable production base URL instead of hardcoding an imaginary domain.

## Robots

Create the correctly named file:

`robots.txt`

Allow all public search engine crawlers to access public website content.

Use a sensible baseline:

User-agent: *
Allow: /

Sitemap: https://YOUR-DOMAIN/sitemap.xml

Replace the placeholder only when the actual production domain is configured.

Do not block CSS, JavaScript or other resources needed to render public pages.

Do not rely on robots.txt to protect private information. Protect private pages using authentication and authorization.

## Structured data

Add valid structured data where appropriate:

- Organization.
- WebSite.
- VideoGame.
- Article.
- BreadcrumbList.
- FAQPage only when the visible page genuinely contains eligible FAQ content.

Use accurate information only.

Validate JSON-LD and avoid fabricated ratings, reviews or awards.

## Google and Bing

Prepare the website for:

- Google Search Console.
- Google Analytics only if configured and consent requirements are respected.
- Bing Webmaster Tools.
- XML sitemap submission.
- Bing IndexNow integration where appropriate.
- Search engine indexing checks.

Do not claim that SEO implementation guarantees rankings, traffic or indexing.

# 8. BLOG — CONTENT MARKETING

Create a dedicated `/blog` section.

I want at least five substantial, useful and original articles prepared for launch.

Suggested article topics:

1. Best Free Browser Games to Play Online in 2027.
2. How to Master 2048: Strategies, Tips and Tricks.
3. Minesweeper for Beginners: Rules, Numbers and Winning Strategies.
4. Why Puzzle Games Are Great for Improving Problem-Solving Skills.
5. Classic Snake Game: How to Play, Improve Your Strategy and Beat Your High Score.

These are initial topics, not mandatory final titles. Research search intent and refine them for relevance.

Requirements for every article:

- Original and useful content.
- Clear introduction.
- Proper heading hierarchy.
- Useful examples.
- Natural keyword placement.
- Relevant internal links.
- Links to relevant YODA games.
- Unique title and meta description.
- Article thumbnail.
- Author and publication date.
- Reading-time estimate.
- Related articles.
- Article structured data where appropriate.

Avoid:
- Thin content.
- Repetitive AI-generated filler.
- Keyword stuffing.
- Fake facts.
- Fake author credentials.
- Copied content.
- Unsubstantiated claims.

Make the five articles genuinely useful to readers.

The blog should be designed so more articles can be added later without changing the architecture.

# 9. TECHNOLOGY AND ARCHITECTURE

Use the following preferred stack unless an existing project requirement makes a change necessary.

- Next.js with App Router.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui where appropriate.
- Motion for animations.
- Zustand for shared client-side state where needed.
- Supabase for future authentication, database and storage.
- Phaser 3 for appropriate game implementations.
- Matter.js for Happy Glass physics.

Architecture requirements:

- Modular and maintainable.
- Reusable components.
- Independent game modules.
- Shared design system.
- Shared player account system.
- Shared score and achievement interfaces.
- Reusable navigation and footer.
- Clear separation of UI, game logic and backend integrations.
- Proper TypeScript types.
- Environment variables for secrets and configuration.
- No unnecessary dependencies.
- No monolithic components.

Do not build all six games inside one giant component.

Keep the website architecture ready for future features such as community discussions, player profiles, achievements and leaderboards.

# 10. PERFORMANCE, ACCESSIBILITY AND SECURITY

Performance:

- Optimize images.
- Lazy-load suitable assets.
- Avoid unnecessary client-side JavaScript.
- Minimize layout shifts.
- Optimize fonts.
- Use efficient rendering.
- Aim for strong Core Web Vitals.

Accessibility:

- Semantic elements.
- Keyboard navigation.
- Visible focus indicators.
- Proper contrast.
- Accessible labels.
- Appropriate ARIA only when needed.
- Reduced-motion support.
- Touch-friendly controls.

Security:

- Validate user input.
- Protect private routes.
- Apply authorization checks.
- Never expose secret keys.
- Do not trust browser-submitted scores.
- Prepare server-side score validation.
- Add appropriate rate limits to public submissions.
- Avoid unsafe HTML rendering.
- Protect against spam and common web vulnerabilities.

# 11. DEVELOPMENT WORKFLOW

Work in phases.

PHASE 1:
- Inspect project folder.
- Read all six game plans.
- Identify existing files and tools.
- Propose architecture.
- Establish YODA design system.
- Create original logo and mascot concepts.
- Build responsive website shell.

PHASE 2:
- Homepage.
- Navbar.
- Footer.
- Games library.
- Individual game information pages.
- Feedback interface.
- Legal pages.

PHASE 3:
- Blog architecture.
- Five original articles.
- Metadata.
- Structured data.
- Sitemap.
- robots.txt.
- Technical SEO.

PHASE 4:
- Prepare Supabase integration.
- Authentication architecture.
- Profile structure.
- Score and leaderboard data model.
- Cookie preference persistence.

PHASE 5:
- Implement the games in separate modules according to their game plans.
- Integrate them into the shared YODA platform.
- Test desktop and mobile experiences.

Do not skip testing.

Do not leave non-functional buttons, fake links or misleading features.

If an integration requires credentials, ask me for them and explain exactly where to obtain them. Never invent credentials.

# 12. FINAL QUALITY REQUIREMENTS

Before considering a phase complete:

- Run the project.
- Check the browser console.
- Fix build errors.
- Fix TypeScript errors.
- Test navigation.
- Test mobile responsiveness.
- Check all routes.
- Check forms.
- Check broken links.
- Validate metadata.
- Validate sitemap and robots.txt.
- Test accessibility basics.
- Check performance.
- Document incomplete integrations.

Maintain a `PROJECT_STATUS.md` file showing:

- Completed tasks.
- Pending tasks.
- Known issues.
- Integration requirements.
- Next recommended development step.

Do not claim a feature is complete unless it has actually been implemented and tested.

## FINAL INSTRUCTION

Build YODA as a distinctive, polished and scalable gaming brand.

Prioritize quality over speed.

Do not generate an entire unfinished platform in one uncontrolled operation. Inspect, plan, implement, test and document each phase.

Preserve my original six game plans in the project.

The website must feel like a real product created by a professional development team, not a generic AI-generated template.

Creator credit throughout the appropriate website footer:

**Developed by Mausam Siriah**
# Ishika's Birthday Card React Project – Design Documentation

This document outlines the design and implementation plan for an interactive birthday card web app celebrating Ishika's 24th birthday on 11 September 2025. The site will be built with React (using Create React App) and Tailwind CSS, hosted on Netlify. It will feature soft, pastel colors, handwritten-style fonts, and smooth animations (confetti, sparkles, etc.) for a charming, feminine aesthetic.

Each segment of Ishika's life story will be a separate React component (class) with its own JS (JSX), CSS, and HTML structure, enabling modularity and clarity. Users will land on a celebratory page with animated effects, then click "Click me to see your journey so far" to navigate through 15 sequential story pages (with Next and Back controls). A final screen will display a birthday message. All pages will use placeholder images (to be replaced later) alongside descriptive text.

## Tech Stack and Tools

- **Framework**: Create React App (CRA) for quick startup of a React SPA (single-page application). CRA sets up a build pipeline and development server out-of-the-box.
- **Styling**: Tailwind CSS, a utility-first CSS framework. Tailwind's many utility classes allow us to style directly in JSX for rapid, consistent design. We will configure `tailwind.config.js` to include custom color palettes (soft pinks, lavender, gold) and ensure tree-shaking of unused classes for performance.
- **Animations**: Framer Motion (recently rebranded as Motion). It's a production-grade animation library for React, offering easy-to-use APIs for transitions and physics-based motion. For confetti/celebration effects, we can use `react-confetti` or `canvas-confetti`, or Tailwind-based components (e.g. Silly UI Confetti) which leverage Framer Motion. For a party popper or other animated illustration, Lottie JSON animations (via `react-lottie` or Motion's component) can provide high-quality vector animations (many "party popper" and confetti Lottie files are available).
- **Fonts**: A handwritten script font (e.g. Delius, Gloria Hallelujah, or a custom Google Font) will be used for headings/important text to add a personal, authentic feel. Body text can use a clean sans-serif (Tailwind's defaults or Google Fonts) for readability. Handwriting fonts mimic penmanship and create warmth and personal connection.
- **Hosting**: Netlify for deployment. Netlify seamlessly supports CRA apps; when linking a Git repo, it auto-detects React and sets `react-scripts build` as the build command. We'll use Netlify CLI (`netlify init` and `netlify deploy`) for continuous deployment. All environment setup and CLI commands will be documented below.

## Visual Design & Aesthetic

### Color Palette
Soft pastel tones inspired by Pinterest-style "girl aesthetic" themes. We'll use:
- Light pinks: `#ffe4e1`, `#f9e0e6`
- Lavender: `#e6e6fa`
- Creamy whites: `#fffaf0`
- Subtle gold accents: `#ffd700` for highlights

Pastel backgrounds convey calmness, warmth, and femininity. For example, a gradient from lavender to soft pink can serve as a page background. Text and interactive elements (buttons) can use gold or deeper pink for contrast.

### Typography
- **Headers**: A cursive or script font for headings ("Ishika's Birthday!") to emulate handwriting. This adds a personal, heartfelt tone to the card.
- **Body text**: Story descriptions will use a simple, legible sans-serif.
- **Contrast**: We must ensure sufficient contrast (e.g. dark gray text on pastel backgrounds) for readability. Avoid placing text on very similar pastel backgrounds to ensure clarity.

### Layout
A clean, minimal layout with plenty of white/pastel space. Each story page will likely have:
- **Desktop**: Image (left) and text box (right)
- **Mobile**: Stacked vertically

We'll keep the design uncluttered: large images and short paragraphs. Use rounded corners and subtle drop-shadows on images/text boxes for a soft look.

### Animations & Effects
Subtle, joyful animations throughout:

#### Landing Page
Explosive celebratory animation (e.g. party popper, confetti, sparkles). We can trigger a Framer Motion animation sequence: e.g. balloons rising, confetti falling, or a Lottie file of a party popper playing once. Libraries like `react-confetti` or a Tailwind/Canvas component can produce falling confetti particles. The landing page text ("It's 11 September… It's Ishika's birthday!") can fade/zoom in.

#### Button Effects
The "Click me to see your journey" button can animate on hover (scale-up or glow) to invite clicking, using Framer Motion's hover effects.

#### Page Transitions
Use Framer Motion's `AnimatePresence` to fade out one story and fade in the next when navigating. Each story page can slide in from right (next) or left (back) for smooth sequencing.

#### Content Animations
Within each story, the image and text can have slight entrance animations (e.g. fade-up or slide) when the page loads.

#### Final Message
The concluding text ("Happy Birthday Ishika, I love you Ishika ~ Kartikeya") will appear after a delay and gracefully fade in over 3 seconds as specified. Possibly use a gentle pulsing or sparkle effect behind the text.

All animations will be subtle and elegant, not gaudy. We aim for a smooth, responsive experience (60fps animations) to feel polished and not "stupid" or over-the-top.

## 🎞️ Story Transitions & Animation Approach

To make the birthday story feel like a dreamy, movie-style timeline, transitions between story pages should be smooth, aesthetic, and immersive. Instead of abrupt page changes, each scene should gracefully flow into the next, giving the feeling of a magical scrapbook opening up or a soft memory unfolding.

### 🌈 Approach
- **Timeline scenes**: Treat each story page as a “scene” on a timeline.
- **Cinematic flow**: Navigating between scenes should feel like flipping a memory book or moving along a film reel.
- **No hard cuts**: Prefer fades, gentle slides, soft scaling, and subtle parallax.
- **Aesthetic cohesion**: Use pastel gradients and handwritten-style fonts to keep the dreamy mood.

### 🎬 Recommended Animation Library
- **Framer Motion**: Primary library for page and element animations.

Install:
```bash
npm install framer-motion
```

### ✨ Animation Techniques to Use
1) **Scene entry animation**
   - Fade in with a slight scale-up from 0.9 → 1.0 to simulate a memory appearing.
   - Example:
```jsx
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.95 }}
  transition={{ duration: 0.8, ease: "easeInOut" }}
>
  {children}
</motion.div>
```

2) **Timeline navigation**
   - Next → slide in from the right (moving forward in time)
   - Back → slide in from the left (rewind effect)

3) **Background transitions**
   - Use subtle gradient shifts (e.g., pastel pink → lavender → peach) between scenes.
   - Implement with Tailwind gradient utilities or CSS keyframes.

4) **Text animation**
   - Introduce text via typewriter effect or fade-up with staggered lines.
   - Use Framer Motion `staggerChildren` for sequencing.

5) **Parallax/depth**
   - Stagger image and text entrances slightly to create depth (image floats in a bit after text).

6) **Dreamy extras**
   - Floating sparkles/particles via lightweight canvas or CSS keyframes.
   - Soft shadows and rounded “photo frame” cards for each story block.

### 📖 Suggested Flow
1. Start → fade-in intro (birthday wishes / date).
2. Progress through story pages → each slides like a film reel.
3. Background gradients shift softly between scenes.
4. Text appears with typewriter or fade-up stagger.
5. Images float in with a slight delay for depth.
6. Finale → fade into the big Happy Birthday scene.

This approach turns the site into a mini animated movie—warm, cohesive, and heartfelt—rather than a static card.

## Component Architecture (High-Level Design)

The app will be structured as a single-page React app with multiple components:

### Routing/Navigation
We can use React Router or simple state logic. For clarity, we'll keep it straightforward: maintain a `currentStep` state (0 = landing, 1-15 = story pages, 16 = final message). The App component will render the appropriate component based on this index. Each page includes "Next" and "Back" buttons to increment/decrement `currentStep`. (Alternatively, React Router could map each step to a route, but stateful navigation is simpler here.)

### Top-Level Components
- **LandingPage**: Hero page with today's date, birthday announcement, and animations. Renders first.
- **StoryPage1 through StoryPage15**: Fifteen sequential pages, each a separate component (class) with its own content. Each includes an image placeholder and a descriptive text box.
- **FinalPage**: The concluding screen displaying "Here we are today…" text followed by the big "Happy Birthday" message.
- **App**: Main component managing state and rendering the above pages. It holds the `currentStep` index in state and passes navigation handlers to children.

### Shared Components
If needed, we can create reusable smaller components (e.g. a `NavButtons` component for the Next/Back buttons, or a `StoryTemplate` that takes props). However, per requirements, each story segment is separate, so we will duplicate minimal boilerplate and allow small differences in styling or content per segment.

### State Management
A simple `useState` in `App.js` to track step. Clicking Next/Back updates this. On reaching the final step and clicking Next, we trigger the final message fade-in.

### Data/Props
Text for each story could be hardcoded in its component, or stored in a JSON and passed as props to a generic StoryPage. But the prompt suggests each page is its own module, so we'll hardcode in each JSX for clarity.

### Responsive Design
Use Tailwind's responsive classes (`md:`, `lg:`) to ensure mobile-friendly layouts. The pastel color background and element sizes will adapt.

This high-level design ensures modularity: each story page is isolated in its own folder (per the requested file structure below), making it easy to edit or reorder.

## Component Details (Low-Level Design)

### LandingPage (`src/components/LandingPage`)

#### JSX
A full-screen hero view. Shows a headline (e.g. "What is today?!"), subtext ("It's 11 September… It's Ishika's birthday!"), and a centered button ("Click me to see your journey so far").

#### Content
The text is styled in large, hand-lettered script font for headings; supportive text in a sans-serif or the same script at smaller size. The button uses Tailwind for rounded corners, pastel fill, and gold border/hover effect.

#### Animations
On mount, trigger Framer Motion animations: e.g. balloons (SVG or images) float upward, confetti falls. We can use a `<ReactConfetti />` component to fill the screen momentarily. The text can fade/slide into view. The party popper Lottie (from LottieFiles) could play once at entry.

#### Styling
Light pink-lavender gradient background. Soft drop-shadow on text and button. Padding/margins to center content.

#### Files
`LandingPage.jsx` and optional `LandingPage.css` (or Tailwind classes inline) for any custom styling.

### StoryPage1 – StoryPage15 (`src/components/StoryPageX`)

For each step 1 through 15, we create `StoryPage1.jsx`, `StoryPage2.jsx`, …, `StoryPage15.jsx`. A small `.css` file per page is optional (most styling is via Tailwind classes). All follow the same layout:

#### Layout
Typically a two-column card (on md+ screens): left side an image (`<img src="/images/storyX.jpg" alt="..."/>`), right side a text box. On small screens, stack image on top of text.

#### Content

1. **StoryPage1: Birth**: "Ishika was born in Delhi on 11 September 2001." (Image: cute baby girl placeholder)
2. **StoryPage2: Toddler Years**: "She spent her early childhood growing up in Delhi…" (toddler photo placeholder)
3. **StoryPage3: School in Noida**: "She moved to Noida and attended Rayan International School." (school or child with books image)
4. **StoryPage4: Good Girl**: "Ishika is a very good girl who always keeps her sister, parents, and cousins happy." (happy family image)
5. **StoryPage5: Humor**: "She has the best jokes and humor among the cousins." (group of laughing kids)
6. **StoryPage6: Commerce Stream**: "In school, she chose Commerce in her final years and excelled in it." (graduation or study image)
7. **StoryPage7: University (DU)**: "Her hard work earned her admission to Delhi University, where she pursued B.Com Honors." (Delhi University campus or books)
8. **StoryPage8: College Life**: "She led college societies, did social work, made friends, and studied hard at Delhi University." (college events image)
9. **StoryPage9: First Job**: "She worked hard and cracked a job at KPMG as an auditor." (professional woman working)
10. **StoryPage10: Auditor Role**: "As a KPMG auditor, she helped catch financial misdeeds." (office or audit-themed image)
11. **StoryPage11: Inspiration**: "Her time at KPMG inspired her to delve deeper into finance." (inspired/looking-forward image)
12. **StoryPage12: MBA Prep**: "She prepared day and night for the CAT MBA entrance exam." (studying books, exam theme)
13. **StoryPage13: IIM Admission**: "She got admission to one of India's finest business schools, IIM Amritsar." (IIM campus image)
14. **StoryPage14: College Life II**: "At IIM Amritsar she enjoyed fresher's and began a new chapter." (college freshers event image)
15. **StoryPage15: Alumni Connection**: "She was selected for the Alumni Committee (Alcom) at college." (students networking image)

#### Content text for above scenes
# 🌸 Storyline Content for Ishika’s Birthday Website

Each **StoryPage** will have its own image (placeholder) and warm, aesthetic text.  
Use **handwritten fonts + pastel colors** + soft animations to bring these pages alive.  

---

## 🎀 **StoryPage1: Birth**  
*"👶 On a bright September morning in 2001, a little angel named **Ishika** was born in Delhi.  
Her arrival filled the world with joy, laughter, and infinite love.  
From the very beginning, she was truly special — a gift wrapped in the softest smiles."*  

_Image: Cute baby girl placeholder_

---

## 🧸 **StoryPage2: Toddler Years**  
*"As a tiny toddler, Ishika’s giggles could light up an entire room ✨.  
She spent her early years in Delhi, learning to walk, talk, and spread happiness everywhere.  
Her innocence and charm made every moment magical for her family 💕."*  

_Image: Toddler photo placeholder_

---

## 🎒 **StoryPage3: School in Noida**  
*"Soon, a new chapter began when Ishika moved to Noida 🌸.  
She stepped into the classrooms of **Ryan International School**, carrying curiosity in her heart.  
Bright-eyed and eager 📚, she started her journey of learning and growing."*  

_Image: School or child with books_

---

## 👨‍👩‍👧 **StoryPage4: Good Girl**  
*"Ishika has always been the soul of her family 💖 —  
a daughter who made her parents proud,  
a sister who shared endless love,  
and a cousin who kept every bond alive with joy and kindness 🌷."*  

_Image: Happy family photo_

---

## 😂 **StoryPage5: Humor**  
*"Among all the cousins, Ishika was the one with the sparkling wit 🌟.  
Her jokes and playful humor would turn any dull moment into laughter.  
She carried sunshine ☀️ in her words, making memories brighter for everyone."*  

_Image: Group of laughing kids_

---

## 📖 **StoryPage6: Commerce Stream**  
*"As school years passed, Ishika chose the **Commerce stream** with courage and confidence 📊.  
Her dedication shone through late-night study sessions and endless hard work.  
She proved that excellence comes from both passion and persistence 🌼."*  

_Image: Graduation or study theme_

---

## 🎓 **StoryPage7: University (DU)**  
*"Her efforts opened the doors of **Delhi University** 🏛️,  
where Ishika began her **B.Com Honors** journey.  
Walking through the grand campus, she carried dreams that sparkled with ambition 🌟."*  

_Image: Delhi University campus_

---

## 🎭 **StoryPage8: College Life**  
*"College was more than books for Ishika — it was life itself 🌸.  
She led societies, engaged in social work, made beautiful friendships,  
and still shined academically 🌷.  
She became a leader with both heart and purpose."*  

_Image: College events_

---

## 💼 **StoryPage9: First Job**  
*"With determination, Ishika cracked her very first job at **KPMG** as an auditor ✨.  
It was the beginning of her professional journey,  
where she stepped into the world of finance with strength and pride 🌟."*  

_Image: Professional woman working_

---

## 🕵️ **StoryPage10: Auditor Role**  
*"As an auditor, Ishika’s sharp eyes and bright mind uncovered truths hidden in numbers 📊.  
She helped bring honesty into finance,  
making an impact that went far beyond the office walls 🌍."*  

_Image: Audit or office theme_

---

## 🌈 **StoryPage11: Inspiration**  
*"Her time at KPMG was more than just work — it was inspiration 🌸.  
Each challenge reminded her of her limitless potential.  
Ishika began to dream even bigger, ready to embrace new horizons ✨."*  

_Image: Inspired girl looking forward_

---

## 📚 **StoryPage12: MBA Prep**  
*"When it came to chasing dreams, Ishika never held back 🌷.  
Day and night 🌙☀️, she poured her heart into preparing for the **CAT exam**.  
Her resilience was her magic — and her dreams began to take flight 🕊️."*  

_Image: Studying books, exam theme_

---

## 🎓 **StoryPage13: IIM Admission**  
*"The hard work blossomed into success when Ishika was admitted to **IIM Amritsar** 🎉.  
It was one of India’s finest business schools,  
and she entered with the sparkle of achievement in her eyes 💖."*  

_Image: IIM campus_

---

## 🌸 **StoryPage14: College Life II**  
*"At IIM, Ishika embraced a new chapter full of colors 🎀.  
She enjoyed her fresher’s days 🎶, built bonds, and created lifelong memories.  
It was a celebration of growth, courage, and joy ✨."*  

_Image: Freshers event_

---

## 🤝 **StoryPage15: Alumni Connection**  
*"Her journey of leadership continued when she was chosen for **Alcom** 💼,  
the Alumni Committee of IIM Amritsar.  
Here, she strengthened connections, built bridges 🌉,  
and left her mark of grace 🌷."*  

_Image: Students networking_

---

## 🎇 **Final Page (Grand Reveal)**  
*"And here we are today... 🌸  
On this special day — **11 September 2025**,  
we celebrate not just your birthday, but the incredible journey of **Ishika** 💖.  

✨ *Happy 24th Birthday Ishika!* ✨  

And then, as the screen fades softly,  
appears the message from Kartikeya…  

💌 **Happy Birthday Ishika, I love you Ishika ~ Kartikeya** 💌"*

---

#### Navigation
Each page includes a "Back" button (except StoryPage1 where Back returns to landing) and a "Next" button. Buttons styled similarly to landing (pastel, animated).

#### Animations
On page load, image and text can animate in (fade/slide). The Next/Back buttons can have hover animations (scale or color change). Transition to next/prev page uses Motion `AnimatePresence`.

#### Styling
Background could alternate between two light pastels for visual variety, but still cohesive (e.g. odd pages pink gradient, even pages lavender). Text box with white/translucent card behind text for readability.

#### Files
`StoryPageX.jsx` and `StoryPageX.css`. Each component imports its CSS or uses Tailwind classes.

### FinalPage (`src/components/FinalPage`)

#### Content
A big heading: "Here we are today – 11 September 2025 – Happy 24th Birthday Ishika!" This appears after clicking Next from StoryPage15.

After 3 seconds (via a `setTimeout` or Motion delay), fade out that text and fade in another message: "Happy Birthday Ishika, I love you Ishika ~ Kartikeya" in large handwritten script.

#### Animations
Use Framer Motion to sequence: text fade-in, hold 3s, then fade-out and replace with final message fade-in. Add sparkles or gentle confetti behind the final message.

#### Styling
Full-screen celebratory layout. Perhaps gold sparkles or a subtle confetti overlay. The final text in a large, ornate script with gold color.

#### Files
`FinalPage.jsx`, possibly with minimal CSS (background image or gradient).

### App (`src/App.jsx`)

- Manages `currentStep` state. Renders one of the above components based on step.
- Passes handlers like `goNext = () => setStep(step+1)`, `goBack = () => setStep(step-1)` to children.
- Contains the logic to trigger FinalPage after step 16.
- Imports and initializes Tailwind CSS base and components in `index.css` or `App.css` as per Tailwind setup.

## Assets

All images are placeholders stored in `public/images/` (or `src/assets/images/` if imported). E.g. `public/images/story1.jpg`, `story2.jpg`, …, `story15.jpg`. We'll reference them by path in JSX (`/images/story1.jpg`).

Placeholder image names should correspond to content (e.g. `birth.jpg`, `toddler.jpg`, etc.), but using a consistent naming scheme like `story1.jpg` is fine since we're writing instructions for later replacement.

This low-level design ensures each page's structure and purpose is clear. It also establishes a modular component-per-page architecture, which aids future maintenance or redesign.

## File Structure

Below is the recommended directory layout for this project. Each story page has its own folder with a component and optional CSS. Tailwind's base files and config are included at the root.

```
ishika-birthday-card/
├── public/
│   ├── index.html
│   ├── _redirects            # Netlify SPA routing: /* -> /index.html 200
│   └── images/                # placeholders e.g., story1.jpg ... story15.jpg
├── src/
│   ├── index.js               # React root
│   ├── index.css              # @tailwind base; components; utilities; globals
│   ├── App.jsx                # step-based navigation; AnimatePresence
│   ├── components/
│   │   ├── common/
│   │   │   └── NavButtons.jsx # shared Back/Next
│   │   ├── LandingPage/
│   │   │   ├── LandingPage.jsx
│   │   │   └── LandingPage.css
│   │   ├── StoryPage1/
│   │   │   ├── StoryPage1.jsx
│   │   │   └── StoryPage1.css
│   │   ├── StoryPage2/
│   │   │   ├── StoryPage2.jsx
│   │   │   └── StoryPage2.css
│   │   ├── StoryPage3/
│   │   │   ├── StoryPage3.jsx
│   │   │   └── StoryPage3.css
│   │   ├── StoryPage4/  ...  StoryPage15/
│   │   │   ├── StoryPageX.jsx
│   │   │   └── StoryPageX.css
│   │   └── FinalPage/
│   │       ├── FinalPage.jsx
│   │       └── FinalPage.css
├── netlify.toml               # Netlify build config and caching headers
├── tailwind.config.js         # pastel theme, fonts
├── postcss.config.js
├── package.json
└── README.md
```

### File Map and Purpose

- `src/App.jsx`: Maintains `currentStep` (0–16), renders the current page, wraps output with `AnimatePresence`, supplies `goNext`/`goBack`.
- `src/components/common/NavButtons.jsx`: Reusable navigation buttons showing “step of total”.
- `src/components/LandingPage/LandingPage.jsx`: Hero with confetti/balloons and CTA.
- `src/components/StoryPageX/StoryPageX.jsx`: Per-scene content; uses consistent layout and animations; imports `NavButtons`.
- `src/components/FinalPage/FinalPage.jsx`: Two-phase finale (here-we-are → happy birthday) with confetti and floating icons.
- `src/index.css`: Tailwind directives, typewriter keyframes, custom globals.
- `tailwind.config.js`: Pastel colors (`pastelPink`, `lavender`, `gold`), font families, simple keyframes.
 - `src/components/common/TypewriterText.jsx`: Reusable typewriter component used to reveal paragraphs across all story pages.
 - `src/components/common/LottiePlayer.jsx`: Safe Lottie loader supporting inline JSON or URL; only renders if data present; respects reduced-motion.
 - `src/components/common/PlaceholderImage.jsx`: Minimal placeholder for stories until real images are added.

### Progress Indicator (NavButtons) Props

`src/components/common/NavButtons.jsx` renders the lightweight progress indicator ("Page X of 15") and navigation controls. Standard props:

- `onBack` (function): Called when Back is clicked
- `onNext` (function): Called when Next is clicked
- `step` (number): Current 1-based story page index (1–15)
- `totalSteps` (number): Total count of story pages (15)

Example:

```jsx
<NavButtons onBack={goBack} onNext={goNext} step={5} totalSteps={15} />
```

Or derived from app state:

```jsx
<NavButtons onBack={goBack} onNext={goNext} step={currentStep} totalSteps={15} />
```

### Implementation Status (Running Checklist)

- [x] CRA scaffold and Tailwind setup (manual config works under CRA)
- [x] Google Fonts wired in `public/index.html`
- [x] Global Tailwind directives and custom keyframes in `src/index.css`
- [x] Navigation with `currentStep` in `src/App.jsx` and `AnimatePresence`
- [x] `LandingPage` with confetti, balloons, CTA
- [x] `StoryPage1`–`StoryPage15` components scaffolded with consistent layout/animations
- [x] Shared `NavButtons` component
- [x] `FinalPage` two-phase reveal + confetti
- [x] Framer Motion transitions (fade/scale, directional slides), typewriter, subtle parallax
- [x] Circular mask page transitions (soft reveal) with `AnimatePresence` and `clip-path`
- [x] Timeline progress bar from 11 Sep 2001 → 11 Sep 2024 with tick marks
- [x] Typewriter text applied to all story page paragraphs via `TypewriterText`
- [x] Ken Burns effect class and animated border glow for story image/cards
- [x] Aurora animated gradient overlay (subtle, background-only)
- [x] Sparkle cursor (fairy dust) via `cursor-effects`, disabled for reduced motion
- [ ] Placeholder images in `public/images/` (add `story1.jpg` … `story15.jpg`)
- [ ] Optional Lottie animation on landing/finale (library installed)

To keep files small and modular, each page resides in its own folder with a small `.jsx` and optional `.css`. Shared behaviors (navigation) live in `components/common/`.

### File Details

- **`index.html`**: Root HTML (mostly boilerplate from CRA).
- **`index.js`**: Renders `<App />` into the DOM.
- **Tailwind Config**: `tailwind.config.js` includes custom colors (pastel palette) and purge paths (`./src/**/*.{js,jsx,css}`).
- **Components Folder**: Each component in its own subfolder for modularity. For example, `LandingPage.jsx` might import its CSS or use Tailwind class names directly.
- **Styles**: We can use Tailwind via `@tailwind base; @tailwind components; @tailwind utilities;` in `index.css`. Custom CSS (in `.css` files) is minimal – most styles use Tailwind classes.

#### New/updated UX effects (implemented)
- Page transitions: circular wipe masks between steps using Motion `AnimatePresence` with `clip-path` animations.
- Timeline bar: fixed top progress timeline mapping steps 1–15 to 2001–2024, with tick marks every ~3 years and gradient fill.
- Typewriter: `TypewriterText` streams paragraph text character-by-character across all story pages. Caret blinks; speeds tuned per line.
- Ken Burns: slow pan/zoom on story image area via `.kenburns` keyframes; animated conic-gradient border glow on content cards.
- Aurora: low-opacity, blurred radial blobs moving subtly in background; no interaction; reduced-motion safe.
- Cursor sparkle: `cursor-effects` fairy-dust initialized in `src/index.js`; disabled when `prefers-reduced-motion` is set.

This structure is scalable and organized, aligning with React best practices of keeping components self-contained.

## Development & Deployment Steps

### Initial Setup

1. **Create React App:**
   ```bash
   npx create-react-app ishika-birthday-card
   cd ishika-birthday-card
   ```

2. **Install Tailwind CSS:**
   ```bash
   npm install tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

   This creates `tailwind.config.js` and `postcss.config.js`.

   In `tailwind.config.js`, set the content paths to include all JSX/CSS files:

   ```javascript
   module.exports = {
     content: ["./src/**/*.{js,jsx,css}"],
     theme: {
       extend: {
         colors: {
           pink: { /* pastel pink shades */ },
           lavender: "#E6E6FA",
           gold: "#FFD700",
           // ...custom if needed
         },
       },
     },
     plugins: [],
   }
   ```

   In `src/index.css`, add:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

   Remove unused CSS from `App.css` or adjust as needed.

3. **Install Animation Libraries:**
   ```bash
   npm install framer-motion react-confetti react-lottie
   ```

   - **Framer Motion** (Motion.dev) will handle smooth page and element animations.
   - **react-confetti** (or similar) can handle easy confetti effects.
   - **react-lottie** (if desired) lets us embed Lottie JSON animations (party popper, sparkles).

4. **Set Up Fonts:**
   Add a link to a Google Font (handwriting style) in `public/index.html`:

   ```html
   <link href="https://fonts.googleapis.com/css2?family=Gloria+Hallelujah&display=swap" rel="stylesheet">
   ```

   Or install a package. Then use e.g. `font-family: 'Gloria Hallelujah', cursive;` in relevant components (Tailwind can use font-family classes).

5. **Create Component Files**: Follow the file structure above. Initialize each `.jsx` with a React component (e.g. `export default function StoryPage1() { return (...); }`). Import images from `/public/images/...` or `src/assets`.

6. **Add Tailwind Classes**: In JSX, use Tailwind utility classes for styling (e.g. `className="bg-gradient-to-br from-pink-100 to-purple-100 text-gray-800"`). Minimize separate CSS if possible.

### Running and Testing Locally

- **Start dev server**: `npm start`
- Check each component is rendering at the correct step. Use console.logs or temporary buttons to navigate steps until Next/Back logic is implemented.
- Ensure responsive design by testing different viewport sizes (mobile vs desktop).

### Deployment (Netlify)

1. **Build:**
   ```bash
   npm run build
   ```
   This creates an optimized `build/` folder.

2. **Netlify CLI:**
   ```bash
   npm install netlify-cli -g
   netlify login
   netlify init
   ```

   During `netlify init`, link to a new site (or existing team), and set the build command to `npm run build` and publish directory to `build/` (Netlify often auto-detects this for CRA).

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

   Or use `netlify deploy` to get a draft URL before final production.

4. **Continuous Deployment (optional):**
   Alternatively, push the project to GitHub/GitLab and connect the repo to Netlify via the web UI for automatic CI/CD on each push.

5. **SPA Routing (Netlify)**
   Create `public/_redirects` with:
   ```
   /* /index.html 200
   ```
   This ensures client-side routes render correctly on refresh.

6. **Optional: Caching headers via netlify.toml**
   At project root, create `netlify.toml`:
   ```toml
   [build]
     command = "npm run build"
     publish = "build"

   [[headers]]
     for = "/images/*"
     [headers.values]
       Cache-Control = "public, max-age=604800"

   [[headers]]
     for = "/static/*"
     [headers.values]
       Cache-Control = "public, max-age=31536000, immutable"
   ```

All required packages and configs (React scripts, Tailwind, Framer Motion, etc.) are listed in `package.json`. Netlify's documentation confirms that CRA sites are fully supported. Once deployed, the site will be live at the Netlify domain (or custom domain if configured).

### Housekeeping (completed)
- Resolved `App` entry conflict by removing CRA stub `src/App.js` so `src/App.jsx` is used.
- Added missing `src/components/FinalPage/FinalPage.css` matching import.
- Pinned React/ReactDOM to v18 for CRA 5 compatibility.

### Pending
- Provide placeholder images under `public/images/` and swap emoji blocks with real images as desired.
- (Optional) Supply Lottie JSON URLs for Landing/Final `LottiePlayer` to display actual animations.

---

## References

### Compatibility Note (React & CRA)

This project uses Create React App 5 (`react-scripts@5`). CRA 5 targets React 18. To avoid compatibility issues, pin React to v18 in `package.json`:

```json
"react": "^18.3.1",
"react-dom": "^18.3.1"
```

If React 19+ is desired, consider migrating to Vite instead of CRA.

We use Tailwind and React best practices for modular, utility-first styling, pastel color guidelines for a feminine, welcoming look, and Framer Motion for high-performance animations. Each component is isolated for clarity and reusability. This design ensures a beautiful, animated birthday experience that feels handcrafted and heartfelt.
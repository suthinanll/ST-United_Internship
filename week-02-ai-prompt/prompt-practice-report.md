# AI Prompt Practice Report – Prompt #1: LearnRWD Home Page

> Week 2 – AI Prompt Engineering (Google AI Studio, ChatGPT)
> ST United IT Internship (CWIE × FPT Global Internship Program)

---

## 1. Objective

Write and refine a prompt that makes an AI tool generate a **responsive Home page** for a website that teaches Responsive Web Design (RWD). The page must use:

- HTML5 semantic tags
- CSS Flexbox and Grid
- JavaScript ES6+
- Mobile-first responsive design

The prompt was improved step by step until the AI could produce the page with no guessing.

**Live result:** https://learnrwd.ai.studio/

---

## 2. Prompt Structure Used

Every version of the prompt follows six parts:

| Part | Question it answers |
|---|---|
| **1. Role** | Who should the AI act as? |
| **2. Task** | What should it create? |
| **3. Context** | What does the AI need to know about me? |
| **4. Requirements** | What must the result include? |
| **5. Constraints** | What is not allowed? |
| **6. Output format** | What should the answer look like? |

---

## 3. Prompt Iterations

### Version 1 – First draft

**Prompt (summary, translated from Thai):**

| Part | Content |
|---|---|
| Role | "Web" |
| Task | Create the Home page of a website that teaches responsive web design: screen sizes, writing with CSS, or writing with a framework. Colors: #F4F0E2, #619DC6, #fffff |
| Context | I am an IT intern learning HTML5 semantic tags, Flexbox/Grid, ES6+, responsive design |
| Requirements | HTML5 semantic tags, Flexbox/Grid, ES6+, responsive |
| Constraints | No frameworks such as Bootstrap or React; separate HTML/CSS/JS files |
| Output | Code in separate files for HTML5, CSS, and JS |

**Problems found in review:**

- Role was incomplete ("Web").
- Color code `#fffff` was invalid (only 5 characters).
- The prompt did not say which color is used where.
- The task asked to teach "writing with a framework", which conflicted with the "no frameworks" constraint.
- It did not list the page sections.
- It did not say what JavaScript should do.
- It gave no responsive breakpoints.
- Context and Requirements repeated the same content.

---

### Version 2 – Added colors and grid rules

**What changed:**

- Each color now has a purpose:
  - `#F4F0E2` – the lessons/articles section, shown as a grid
  - `#619DC6` – an intro section explaining what a responsive website is, with icons
- Grid columns per device: **4 on desktop, 3 on tablet, 1 on mobile**.
- A **reference screenshot** of a minimal landing page was attached to show the wanted layout style.

**Problems still open:**

- Role was still "Web".
- `#ffffff` still had no assigned use.
- The framework conflict was still there.
- No breakpoint sizes in px.
- JavaScript behaviour was still not defined.
- File names were not given.

---

### Version 3 – Final prompt

**What changed:**

- **Role:** a senior front-end developer and a friendly coding teacher.
- **Layout from the reference image described in words**, so any AI tool can follow it, not only tools that read images. The reference was used for layout style only, not for brand, logos, or text.
- **Clear sections:** Header, Hero, "What is RWD?", Lessons grid, Footer.
- **Every color assigned** to a specific part of the page.
- **Framework conflict fixed:** frameworks are text content only, not used in the code.
- **Breakpoints:** 768px (tablet) and 1024px (desktop), mobile-first.
- **JavaScript defined:** hamburger menu and smooth scrolling, using `const`/`let`, arrow functions, and `querySelector`.
- **File names:** `index.html`, `style.css`, `script.js`.
- **No external images:** emoji or inline SVG icons only.
- **Output:** code with comments, followed by a short explanation.
- Hero label spelling fixed: "LernRWD" → **"LearnRWD"**.

**Final prompt:**

```
You are a senior front-end web developer and a friendly coding teacher.

Context:
I am an IT intern learning HTML5 semantic tags, CSS Flexbox/Grid,
JavaScript ES6+, and responsive design.

Task:
Create the Home page of a website that teaches how to build responsive
websites: screen sizes, writing layouts with pure CSS, and an overview
of CSS frameworks (text content only — do not use frameworks in the code).

Layout and style (minimal, clean, lots of white space, thin border lines
between sections, large headings, small monospace labels):
1. Header: logo on the left, menu in the center, "Start Learning" button
   on the right (use Flexbox).
2. Hero: small label "LearnRWD", a big two-line heading (first line dark,
   second line lighter), a short description, two buttons
   (one filled, one outlined), and an illustration below.
3. "What is Responsive Web Design?" section — background #619DC6,
   white text, with icons showing mobile, tablet, and desktop.
4. Lessons / articles section — background #F4F0E2, cards in a Grid:
   4 columns on desktop, 3 on tablet, 1 on mobile.
   Each card has a small label, an icon, a title, and a short description.
5. Footer with copyright text.

Colors:
- #619DC6: intro section background, buttons, links
- #F4F0E2: lessons section background
- #FFFFFF: header, cards, and text on #619DC6

Requirements:
- HTML5 semantic tags: header, nav, main, section, article, footer
- CSS: Flexbox for the header and buttons, Grid for the cards
- Responsive: mobile-first, breakpoints at 768px (tablet) and 1024px (desktop)
- JavaScript (ES6+): hamburger menu on mobile and smooth scrolling
  to sections, using const/let, arrow functions, and querySelector

Constraints:
- No frameworks or libraries (no Bootstrap, Tailwind, React, jQuery)
- Separate files: index.html, style.css, script.js
- Use placeholder text and simple icons (emoji or inline SVG),
  no external images

Output:
- Full code for each file in its own code block, with short comments
- After the code, briefly explain where Flexbox, Grid, ES6+, and
  media queries are used
```

---

## 4. Version Comparison

| Version | Main improvement | Clarity (1–5) |
|---|---|---|
| v1 | Basic six-part structure | 2 |
| v2 | Color usage, grid columns per device, reference image | 3 |
| v3 | Full layout description, breakpoints, JS behaviour, file names, conflict fixed | 5 |

---

## 5. Result

**Tool:** Google AI Studio
**Live page:** https://learnrwd.ai.studio/

### Requirement check

| Requirement from the prompt | Result |
|---|---|
| Header with logo, center menu, "Start Learning" button | ✅ Pass |
| Hero with "LearnRWD" label, two-line heading, description, two buttons, illustration | ✅ Pass |
| "What is Responsive Web Design?" section on #619DC6 with mobile/tablet/desktop info | ✅ Pass |
| Lessons section on #F4F0E2 with cards (label, title, description) | ✅ Pass (4 lesson cards) |
| Grid: 4 columns on desktop | ✅ Pass (checked at 1024px) |
| Grid: 3 columns on tablet | ✅ Pass (checked at 768px) |
| Grid: 1 column on mobile | ✅ Pass (checked at 375px) |
| Hamburger menu on mobile | ✅ Pass (menu hidden, toggle button shown at 375px) |
| Breakpoints at 768px and 1024px | ✅ Pass |
| Footer with copyright | ✅ Pass |
| No frameworks | ✅ Pass |

### Page content generated

- **Hero:** "Build Websites That Fit / Every Screen Size Naturally"
- **01 · Core Concept:** What is Responsive Web Design? (Mobile < 768px, Tablet 768–1023px, Desktop 1024px+)
- **02 · Curriculum:** Screen Sizes & Breakpoints, Layouts With Flexbox, Two-Dimensional CSS Grid, CSS Frameworks Overview

---

## 6. Lessons Learned

1. **Be specific.** Vague words like "Web" or "responsive" make the AI guess. Exact values such as `768px`, `#619DC6`, or "4 columns" remove guessing.
2. **Give every detail a purpose.** Listing colors is not enough; say where each one is used.
3. **Check for conflicts.** "Teach frameworks" and "do not use frameworks" confused the task until it was clear that frameworks are content only.
4. **Describe images in words.** A reference image helps, but a written layout description works with every AI tool and gives more control.
5. **Define behaviour, not just technology.** "Use ES6+" is unclear; "hamburger menu and smooth scrolling with arrow functions" is clear.
6. **Ask for an explanation.** Asking the AI to explain the code turns the output into a learning resource.
7. **Improve step by step.** Each version fixed the problems found in the previous one.

---

## 7. Next Steps

- Run the same final prompt in **ChatGPT** and compare the result with Google AI Studio.
- Review the generated code line by line and note the Flexbox, Grid, and ES6+ parts.
- Reuse this page for Week 3 (HTML/CSS/JS responsive static pages).

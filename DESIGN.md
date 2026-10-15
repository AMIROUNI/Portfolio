# DESIGN.md — Amir Ouni · Software & Systems Engineer Portfolio

## 1. Concept: "The Engineer's Workbench in the Cloud"
Not a template, not a cyber/hacker look. The site feels like **a living cloud-native system**: a code editor, a Kubernetes cluster, a request flowing through microservices. Every section demonstrates what Amir builds (Java/Spring Boot, Kubernetes, Linux, DevOps) instead of just describing it.

Tone: modern, polished, confident, a little playful. Goal: a recruiter or CTO thinks "this person ships real systems" and contacts him.

## 2. Color palette
```css
:root {
  --bg-0: #070914;      /* deep midnight */
  --bg-1: #0d1122;      /* surfaces */
  --bg-2: #141a33;      /* cards */
  --line: rgba(255,255,255,.08);
  --text: #e8ecff;
  --muted: #8f9ac2;
  --violet: #7c5cff;    /* primary */
  --blue: #3b82f6;
  --cyan: #22d3ee;
  --orange: #ff8a3d;    /* Java / Red Hat warmth, CTA highlights */
  --lime: #a3e635;      /* "running / healthy" status */
  --grad: linear-gradient(120deg, #7c5cff 0%, #3b82f6 45%, #22d3ee 100%);
  --grad-warm: linear-gradient(120deg, #ff8a3d, #ff4d8d);
}
```
- **Dark theme default + Light theme** toggle (bg #f6f7fd, text #12162b, same accents, softer glows).
- Background: animated **aurora gradient blobs** (blurred, slowly morphing) + faint dotted grid; subtle noise texture.

## 3. Typography
- Display / headings: **Space Grotesk** (bold, tight tracking)
- Body: **Inter**
- Code / labels / chips: **JetBrains Mono**
- Big hero name with gradient text fill; section titles like code comments: `// 02 — experience`.

## 4. Signature features (vanilla CSS/JS only)
1. **Intro loader:** short "deploying portfolio..." progress sequence — `docker build ✓` → `kubectl apply ✓` → `pods 3/3 Running` — then a curtain reveal. Skippable, shown once per session.
2. **Hero = split screen:**
   - Left: greeting, giant gradient name, typing roles (`Software Engineer` · `Spring Boot Developer` · `Kubernetes & DevOps` · `Linux / RHCSA`), pitch, CTAs (*Download CV* with magnetic hover, *Let's talk*), social icons.
   - Right: **photo in an organic morphing blob frame** (CSS border-radius animation) with gradient ring, floating glass chips orbiting it (`Java`, `K8s`, `Spring`, `Linux`), and behind it a **floating code-editor window** (macOS/VS Code style, tabs `UserController.java`, `deployment.yaml`) typing a real Spring Boot controller and a K8s manifest in loop.
3. **Command palette (Ctrl/Cmd + K):** fuzzy search to jump to sections, switch language, toggle theme, download CV, copy email. Hint pill in the navbar.
4. **"Live Architecture" section (the wow moment):** interactive SVG/Canvas diagram of his FaaS platform internship: Client → Istio (mTLS) → Fission functions / Spring Boot microservices → PostgreSQL, Redis, Kafka, Keycloak (OAuth2), with Prometheus + Grafana on the side. **Animated packets** flow along the paths; hovering a node highlights its connections and shows a tooltip (role of the tech, what Amir did with it). A "Send request" button fires an animated request through the whole chain with a mini log output.
5. **kubectl mini-terminal:** commands `help`, `whoami`, `get skills`, `get pods`, `describe experience`, `cat contact`, `neofetch`, `clear`. Fake-but-fun outputs (e.g., `get pods` lists his skills as pods with `Running` status). Bilingual, command history with arrow keys.
6. **Skills as a "cluster":** grid of pod-like chips grouped into namespaces (`software`, `databases`, `linux`, `delivery`) with status dot `● Running`, hover lift + glow; filter tabs.
7. **Bento-grid About:** asymmetric tiles — bio, location Ariana/Tunisia, "currently learning", cert badges, language tiles, a GitHub-style contribution mini-graph (decorative), and a tile with a rotating 3D tech cube/globe (CSS 3D).
8. **Experience timeline:** vertical glowing line that **draws itself on scroll** (scroll-linked), cards that slide alternately, tech chips, a "deployed" badge on each.
9. **Projects:** large cards with 3D tilt + glare, gradient border that follows the cursor, browser/phone mockup frames (pure CSS), hover reveals tech stack and a "View code" button. Filter by tech.
10. **Micro-interactions:** custom cursor (dot + trailing ring, grows on links), magnetic buttons, scroll-progress bar on top, reveal-on-scroll with stagger, animated number counters, marquee strip of technologies (infinite scroll, pause on hover), parallax on blobs, smooth anchor scroll, toast notifications, confetti burst when the CV is downloaded.
11. **Konami easter egg / `sudo hire amir`** in the terminal → fun celebratory animation + contact CTA.
12. **Status badge** in hero: `● Open to work — Junior Software / Systems Engineer` with pulsing lime dot.

## 5. Layout & components
- **Navbar:** floating glass pill (blur), logo `<Amir />` , links, **EN | FR** switch with sliding highlight, theme toggle, Ctrl+K hint. Mobile: full-screen animated menu.
- **Sections order:** Hero → Tech marquee → About (bento) → Experience → Live Architecture → Projects → Skills (cluster) → Certifications → Education → Terminal → Contact → Footer.
- **Certifications:** two large badge cards (RHCSA 2024 with red accent, CKAD 2025 with blue accent), shine sweep animation on hover.
- **Contact:** big headline "Let's build something reliable." + email/phone/location cards (click to copy) + form that opens `mailto:` prefilled (no backend) + GitHub/LinkedIn buttons.
- **Footer:** `© 2026 Amir Ouni`, back-to-top rocket button.

## 6. Quality rules
- Mobile-first; breakpoints 480/768/1024/1280; all animations adapt on touch (no custom cursor on mobile).
- `prefers-reduced-motion`: disable blobs, tilt, marquee, packets, typing loops (show static content).
- Accessibility: semantic HTML, focus-visible rings, AA contrast, keyboard access to palette and terminal, aria-labels on icon buttons.
- Performance: no heavy libs, `requestAnimationFrame` for canvas, pause animations when tab hidden or element off-screen (IntersectionObserver). Target Lighthouse ≥ 90 / 95 / 95.
- Only external resource: Google Fonts. Icons = inline SVG.

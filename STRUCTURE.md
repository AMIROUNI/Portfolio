# STRUCTURE.md — Amir Ouni portfolio: structure, content & i18n

## 0. Existing folder cleanup (IMPORTANT)
The current folder `C:\Users\hp\Desktop\portfolio-amir\Portfolio` contains an old Bootstrap CV template:
`bootstrap-cv-resume-template.jpg`, `index.html`, `css/`, `js/`, `lib/`, `scss/`, `.vs/`, `LICENSE.txt`, `READ-ME.txt`.
**Delete all of it** (keep ONLY the `img/` folder). The owner's photo is inside `img/` and is named **`link`** (extension may be .jpg/.jpeg/.png/.webp — detect it with a file listing and use the real name, e.g. `img/link.jpg`). Do not delete or rename the photo.

## 1. Target folder tree
```
Portfolio/
├── index.html
├── README.md
├── img/
│   ├── link.(jpg|png|webp)     <- OWNER PHOTO (keep as is)
│   └── favicon.svg
├── assets/
│   └── Amir_Ouni_CV.pdf        <- owner will drop his CV here
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── sections.css
│   └── animations.css
└── js/
    ├── config.js        <- links (GitHub, LinkedIn, repos) editable in one place
    ├── i18n.js          <- translations EN/FR + switch
    ├── main.js          <- nav, theme, reveal, counters, cursor, magnetic, toast, confetti
    ├── hero.js          <- loader, typing, code-editor animation, blob/orbit chips
    ├── architecture.js  <- live architecture diagram + packet animation
    ├── terminal.js      <- kubectl-style terminal
    └── palette.js       <- Ctrl+K command palette
```

## 2. i18n rules (EN / FR)
- `data-i18n="key"` on every translatable node (+ `data-i18n-placeholder`, `data-i18n-aria`).
- `translations = { en: {...}, fr: {...} }` in `js/i18n.js`; persist in `localStorage`; default = browser language, fallback EN.
- Update `<html lang>`, `<title>`, meta description on switch. No reload; soft fade transition.
- Also translate: typing roles, terminal outputs, command palette entries, toasts, architecture tooltips.
- Dev console warning for any missing key.

## 3. Section IDs
`#hero` → `#stack` (marquee) → `#about` → `#experience` → `#architecture` → `#projects` → `#skills` → `#certifications` → `#education` → `#terminal` → `#contact`

## 4. CONTENT (source of truth — never invent facts, metrics, employers or links)

### Identity
- **Amir Ouni** — Junior Software & Systems Engineer / Ingénieur Logiciel & Systèmes Junior
- Location: Ariana, Tunisia
- Email: amirouni162@gmail.com
- Phone: +216 25 267 414
- GitHub / LinkedIn: URLs are NOT known — put placeholders in `js/config.js` (`github: "https://github.com/"`, `linkedin: "https://www.linkedin.com/"`) with a clear `TODO` comment so the owner fills them in. Never leave dead `#` links.

### Hero / profile
- EN: "Software Engineering graduate from TEK-UP (2026), RHCSA and CKAD certified, with hands-on experience in Linux/RHEL administration and Java/Spring Boot development. I build REST APIs and web applications on relational databases, and deploy them with Docker and Kubernetes."
- FR: "Diplômé en génie logiciel de TEK-UP (2026), certifié RHCSA et CKAD, avec une expérience pratique de l'administration Linux/RHEL et du développement Java/Spring Boot. Je conçois des API REST et des applications web sur bases de données relationnelles, et je les déploie avec Docker et Kubernetes."
- Goal line — EN: "Seeking a junior software and systems role to contribute to application development, Linux operations, troubleshooting and user-focused technical support." / FR: "À la recherche d'un poste junior en développement logiciel et systèmes : développement d'applications, exploitation Linux, dépannage et support technique orienté utilisateur."
- Badge — EN: "Open to work · Junior Software / Systems Engineer" / FR: "Disponible · Ingénieur Logiciel / Systèmes Junior"
- Typing roles — EN: Software Engineer · Spring Boot Developer · Kubernetes & DevOps · Linux / RHCSA ; FR: Ingénieur Logiciel · Développeur Spring Boot · Kubernetes & DevOps · Linux / RHCSA

### Stats (counters, derived from CV only)
2 internships · 2 certifications (RHCSA, CKAD) · 3 languages · 3 featured projects

### Experience

**1. NextStepIT — Final-Year Internship: Multi-Tenant FaaS Platform** · Jan 2026 – Jul 2026
- Intro EN: "Contributed to the development and deployment of a multi-tenant Function-as-a-Service platform based on Fission and Kubernetes." / FR: "Contribution au développement et au déploiement d'une plateforme Function-as-a-Service multi-tenant basée sur Fission et Kubernetes."
- EN bullets:
  - Developed Spring Boot REST microservices backed by PostgreSQL and secured service access with Keycloak/OAuth2.
  - Integrated Kafka, Redis and Istio/mTLS into a distributed application architecture and collaborated within a Scrum team.
  - Deployed services with Docker and Kubernetes; automated CI/CD delivery; monitored services using Prometheus and Grafana.
- FR bullets:
  - Développement de microservices REST Spring Boot adossés à PostgreSQL et sécurisation de l'accès aux services avec Keycloak/OAuth2.
  - Intégration de Kafka, Redis et Istio/mTLS dans une architecture applicative distribuée, au sein d'une équipe Scrum.
  - Déploiement des services avec Docker et Kubernetes ; automatisation de la livraison CI/CD ; supervision avec Prometheus et Grafana.
- Tags: Spring Boot, PostgreSQL, Keycloak, OAuth2, Kafka, Redis, Istio, mTLS, Docker, Kubernetes, CI/CD, Prometheus, Grafana, Fission, Scrum

**2. TEK-UP — Linux/RHCSA and Java Training Internship** · 2023–2024
- EN bullets:
  - Administered Linux/RHEL environments, managed system services and performed routine system configuration.
  - Automated system tasks with Bash/Python and managed Podman containers.
  - Developed Java REST APIs as part of software development training.
- FR bullets:
  - Administration d'environnements Linux/RHEL, gestion des services système et configuration courante.
  - Automatisation de tâches système avec Bash/Python et gestion de conteneurs Podman.
  - Développement d'API REST Java dans le cadre de la formation en développement logiciel.
- Tags: Linux, RHEL, Bash, Python, Podman, Java, REST

### Projects
1. **Deephire — Web & Mobile Recruitment Platform** · 2024
   - EN: "Built web and Android applications connected to a shared REST API; contributed unit tests and technical documentation." FR: "Développement d'applications web et Android connectées à une API REST commune ; contribution aux tests unitaires et à la documentation technique."
   - Tech: Java, Spring Boot, Angular, Retrofit, Firebase, MySQL, JWT
2. **OptiPlan — Project Management Application** · 2024–2025
   - EN: "Developed task and user management modules for an academic .NET backend and Angular/TypeScript frontend; integrated frontend and backend components." FR: "Développement des modules de gestion des tâches et des utilisateurs pour un backend .NET académique et un frontend Angular/TypeScript ; intégration frontend/backend."
   - Tech: .NET, Angular, TypeScript
3. **BQube.its — RFID Access Control System** · 2022–2023
   - EN: "Developed an RFID system with a web dashboard; communicated with the client and prepared technical documentation." FR: "Développement d'un système RFID avec tableau de bord web ; échanges avec le client et rédaction de la documentation technique."
   - Tech: RFID, Web dashboard
- Repo links from `config.js` (`projects.deephire`, etc.); if empty, hide the "View code" button instead of showing a dead link.

### Skills (namespaces)
- **software:** Java, Spring Boot, REST API development, microservices, Istio/mTLS, Angular, TypeScript
- **databases:** SQL, PostgreSQL, MySQL
- **linux:** Linux/RHEL, system administration, Bash, Python, Podman
- **quality & teamwork:** Unit testing, Git/GitHub, technical documentation, Scrum
- **delivery:** Docker, Kubernetes, GitHub Actions/CI-CD, Argo CD (basic familiarity — label it "basic"), Prometheus, Grafana
- Do NOT show percentage levels (none are provided); show chips with status only.

### Certifications
- **RHCSA — Red Hat Certified System Administrator** · 2024
- **CKAD — Certified Kubernetes Application Developer** · 2025

### Education
- **TEK-UP University, Tunis — Software Engineering Degree** · 2023–2026. Coursework: software development, systems, DevOps, industrial computing, security.
- **ISET Kef, Tunisia — Bachelor's Degree in Electrical Engineering, Industrial Computing** · 2020–2023

### Languages
Arabic (native / langue maternelle) · French / Français · English / Anglais — no invented CEFR levels; show as three tiles, Arabic tagged "Native".

## 5. Live Architecture diagram spec (`architecture.js`)
Nodes: Client → Istio Gateway (mTLS) → Fission Router → Spring Boot microservices (x2) → PostgreSQL · Redis · Kafka; Keycloak (OAuth2) connected to the gateway/services; Prometheus → Grafana scraping services; a "CI/CD → Docker → Kubernetes" strip at the bottom. Draw with SVG paths + animated `stroke-dashoffset` / moving circles. Tooltip per node: short role + "what Amir did" **only where the CV supports it** (Spring Boot, PostgreSQL, Keycloak/OAuth2, Kafka, Redis, Istio/mTLS, Docker, Kubernetes, CI/CD, Prometheus, Grafana). Label the diagram "Simplified illustration of the platform architecture" in both languages.

## 6. SEO / meta
- Title EN: "Amir Ouni — Software & Systems Engineer | Java, Spring Boot, Kubernetes" / FR: "Amir Ouni — Ingénieur Logiciel & Systèmes | Java, Spring Boot, Kubernetes"
- Meta description, Open Graph, Twitter card, JSON-LD `Person`, favicon SVG (`<A/>`).

## 7. Deliverables checklist
- [ ] Old template files deleted, `img/` photo preserved and used.
- [ ] Opens by double-clicking `index.html` (no server, no fetch of local files).
- [ ] EN/FR complete; no missing keys.
- [ ] Photo fallback: gradient avatar with initials "AO" if image fails.
- [ ] CV button → `assets/Amir_Ouni_CV.pdf`.
- [ ] No dead links, no invented data.
- [ ] Responsive 375px → 1440px+, reduced-motion safe, no console errors.
- [ ] `README.md`: how to edit config/content, add CV, deploy (GitHub Pages / Netlify / Vercel).

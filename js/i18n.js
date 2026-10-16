/* =========================================================
   i18n.js — EN/FR translations + language switch (no reload)
   - data-i18n          → textContent
   - data-i18n-placeholder → placeholder
   - data-i18n-aria     → aria-label
   Content source of truth: STRUCTURE.md (verbatim where specified).
   ========================================================= */

window.I18N = (function () {
  'use strict';

  /* ---------------------------------------------------------
     TRANSLATIONS
  --------------------------------------------------------- */
  var translations = {
    en: {
      /* --- meta --- */
      'meta.title': 'Amir Ouni — Software & Systems Engineer | Java, .NET, Angular, Kubernetes',
      'meta.description': 'Portfolio of Amir Ouni, Junior Software & Systems Engineer — Java/Spring Boot, .NET, Angular, Django, Kubernetes, Linux/RHEL and DevOps. Ariana, Tunisia.',

      /* --- a11y --- */
      'a11y.skip': 'Skip to content',
      'a11y.nav': 'Main navigation',
      'a11y.lang': 'Language',
      'a11y.theme': 'Switch theme',
      'a11y.palette': 'Open command palette',
      'a11y.menu': 'Menu',
      'a11y.scroll': 'Scroll down',
      'a11y.top': 'Back to top',

      /* --- loader --- */
      'loader.title': 'deploying portfolio…',
      'loader.skip': 'press any key to skip',

      /* --- nav --- */
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.architecture': 'Architecture',
      'nav.projects': 'Projects',
      'nav.skills': 'Skills',
      'nav.terminal': 'Terminal',
      'nav.contact': 'Contact',
      'nav.paletteHint': 'command palette',

      /* --- hero --- */
      'hero.badge': 'Open to work · Junior Software / Systems Engineer',
      'hero.hello': "Hello, I'm",
      'hero.iam': 'I am a',
      'hero.pitch': 'Software Engineering graduate from TEK-UP (2026), RHCSA and CKAD certified, with hands-on experience in Linux/RHEL administration and full-stack development — Java/Spring Boot, .NET, Angular and Django — deployed with Docker and Kubernetes.',
      'hero.goal': 'Seeking a junior software and systems role to contribute to application development, Linux operations, troubleshooting and user-focused technical support.',
      'hero.cv': 'Download CV',
      'hero.talk': "Let's talk",
      'roles': ['Software Engineer', 'Spring Boot Developer', 'Kubernetes & DevOps', 'Linux / RHCSA'],

      /* --- stats --- */
      'stats.internships': 'internships',
      'stats.certs': 'certifications',
      'stats.languages': 'languages',
      'stats.projects': 'featured projects',

      /* --- marquee --- */
      'stack.aria': 'Technology stack',
      'stack.title': 'Technologies I work with',

      /* --- about --- */
      'about.tag': '// 01 — about',
      'about.title': 'The engineer behind the cluster',
      'about.sub': "A quick overview of who I am, where I'm based and what I bring to a team.",
      'about.bioTitle': 'Bio',
      'about.bio': 'Final-year Software Engineering student at TEK-UP University (2023–2026), RHCSA (2024) and CKAD (2025) certified. I spent my final-year internship building a multi-tenant FaaS platform on Kubernetes — Spring Boot microservices, Keycloak/OAuth2, Kafka, Redis, Istio/mTLS — with Docker, CI/CD and Prometheus/Grafana around it.',
      'about.fact1': 'Microservices & REST APIs',
      'about.fact2': 'Linux/RHEL administration',
      'about.fact3': 'Containers, CI/CD & observability',
      'about.locationKicker': 'Location',
      'about.location': 'Tunisia · open to remote & relocation',
      'about.nowKicker': 'Now',
      'about.nowTitle': 'Open to work',
      'about.now': 'Junior software & systems roles — development, Linux operations, troubleshooting and technical support.',
      'about.langsTitle': 'Languages',
      'lang.arabic': 'Arabic',
      'lang.french': 'French',
      'lang.english': 'English',
      'lang.native': 'Native',
      'lang.working': 'Working',
      'about.certsTitle': 'Certified',
      'about.certsNote': 'Red Hat & Kubernetes application development track.',
      'about.stackTitle': 'Stack in 3D',
      'about.graphTitle': 'Workbench activity',
      'about.graphNote': 'Decorative pattern · not contribution data.',

      /* --- experience --- */
      'exp.tag': '// 02 — experience',
      'exp.title': 'Shipped, deployed, observed',
      'exp.sub': 'Internships where I built and operated real services.',
      'exp.deployed': 'deployed',
      'exp1.title': 'Final-Year Internship: Multi-Tenant FaaS Platform',
      'exp1.intro': 'Contributed to the development and deployment of a multi-tenant Function-as-a-Service platform based on Fission and Kubernetes.',
      'exp1.b1': 'Developed Spring Boot REST microservices backed by PostgreSQL and secured service access with Keycloak/OAuth2.',
      'exp1.b2': 'Integrated Kafka, Redis and Istio/mTLS into a distributed application architecture and collaborated within a Scrum team.',
      'exp1.b3': 'Deployed services with Docker and Kubernetes; automated CI/CD delivery; monitored services using Prometheus and Grafana.',
      'exp2.title': 'Linux/RHCSA and Java Training Internship',
      'exp2.b1': 'Administered Linux/RHEL environments, managed system services and performed routine system configuration.',
      'exp2.b2': 'Automated system tasks with Bash/Python and managed Podman containers.',
      'exp2.b3': 'Developed Java REST APIs as part of software development training.',

      /* --- architecture --- */
      'arch.tag': '// 03 — live architecture',
      'arch.title': 'Watch a request cross the platform',
      'arch.sub': 'The multi-tenant FaaS platform I contributed to — hover a node for its role, or fire a live request.',
      'arch.svgTitle': 'Simplified diagram of the multi-tenant FaaS platform architecture',
      'arch.note': 'Simplified illustration of the platform architecture',
      'arch.send': 'Send request',
      'arch.logAria': 'Request log',
      'arch.nodes.client.title': 'Client',
      'arch.nodes.client.body': 'Browser or mobile app calling the platform over HTTPS.',
      'arch.nodes.istio.title': 'Istio Gateway · mTLS',
      'arch.nodes.istio.body': 'I integrated Istio/mTLS into a distributed architecture — mutual TLS encrypts and authenticates service traffic.',
      'arch.nodes.keycloak.title': 'Keycloak · OAuth2',
      'arch.nodes.keycloak.body': 'I secured service access with Keycloak/OAuth2 — tokens issued and validated at the edge.',
      'arch.nodes.fission.title': 'Fission Router',
      'arch.nodes.fission.body': 'Router of the multi-tenant FaaS platform — routes invocations to functions and services.',
      'arch.nodes.svc1.title': 'Spring Boot · service-a',
      'arch.nodes.svc1.body': 'I developed Spring Boot REST microservices backed by PostgreSQL.',
      'arch.nodes.svc2.title': 'Spring Boot · service-b',
      'arch.nodes.svc2.body': 'Second microservice in the distributed application architecture.',
      'arch.nodes.postgres.title': 'PostgreSQL',
      'arch.nodes.postgres.body': 'Relational store for the Spring Boot microservices I developed.',
      'arch.nodes.redis.title': 'Redis',
      'arch.nodes.redis.body': 'I integrated Redis into the distributed application architecture.',
      'arch.nodes.kafka.title': 'Kafka',
      'arch.nodes.kafka.body': 'I integrated Kafka for asynchronous, event-driven communication between services.',
      'arch.nodes.prom.title': 'Prometheus',
      'arch.nodes.prom.body': 'I monitored services using Prometheus — metrics scraped from every workload.',
      'arch.nodes.grafana.title': 'Grafana',
      'arch.nodes.grafana.body': 'Dashboards on top of Prometheus for service monitoring.',
      'arch.nodes.cicd.title': 'CI/CD',
      'arch.nodes.cicd.body': 'I automated CI/CD delivery for the platform.',
      'arch.nodes.docker.title': 'Docker',
      'arch.nodes.docker.body': 'I deployed services with Docker and Kubernetes.',
      'arch.nodes.k8s.title': 'Kubernetes',
      'arch.nodes.k8s.body': 'The cluster hosting the FaaS platform — workloads I deployed and operated.',
      'arch.r1': '▸ GET /api/functions/hello',
      'arch.r2': '✓ mTLS established — Istio gateway',
      'arch.r3': '✓ OAuth2 token validated — Keycloak',
      'arch.r4': '✓ routed by Fission router',
      'arch.r5': '✓ handler executed — spring-boot service-a',
      'arch.r6': '✓ 200 OK · request complete',

      /* --- projects --- */
      'proj.tag': '// 04 — projects',
      'proj.title': 'Things I built',
      'proj.sub': 'Web, mobile and embedded work — from recruitment platforms to RFID access control.',
      'proj.filterAria': 'Project filters',
      'proj.all': 'All',
      'proj.viewCode': 'View code',
      'proj.fullstack': 'Full-stack',
      'proj.modules': 'Modules',
      'proj.embedded': 'Embedded + web',
      'proj.webDash': 'Web dashboard',
      'proj1.kind': 'Web & Mobile Recruitment Platform',
      'proj1.desc': 'Built web and Android applications connected to a shared REST API; contributed unit tests and technical documentation.',
      'proj2.kind': 'Project Management Application',
      'proj2.desc': 'Developed task and user management modules for an academic .NET backend and Angular/TypeScript frontend; integrated frontend and backend components.',
      'proj3.kind': 'RFID Access Control System',
      'proj3.desc': 'Developed an RFID system with a web dashboard; communicated with the client and prepared technical documentation.',

      /* --- skills --- */
      'skills.tag': '// 05 — skills',
      'skills.title': 'The cluster',
      'skills.sub': 'Every skill as a pod, grouped by namespace. Filter the cluster below.',
      'skills.tabAria': 'Skill namespaces',
      'skills.all': 'All',
      'skills.nsQuality': 'quality & teamwork',
      'skills.running': 'Running',
      'skills.basic': 'basic',
      'skills.rest': 'REST API development',
      'skills.micro': 'microservices',
      'skills.sysadmin': 'system administration',
      'skills.unittest': 'Unit testing',
      'skills.docs': 'technical documentation',

      /* --- certifications --- */
      'cert.tag': '// 06 — certifications',
      'cert.title': 'Verified by the vendors',
      'cert.sub': 'Two official certifications — systems and containers.',
      'cert.rhcsa': 'Red Hat Certified System Administrator',
      'cert.ckad': 'Certified Kubernetes Application Developer',

      /* --- education --- */
      'edu.tag': '// 07 — education',
      'edu.title': 'Formal training',
      'edu1.school': 'TEK-UP University, Tunis',
      'edu1.degree': 'Software Engineering Degree',
      'edu1.notes': 'Coursework: software development, systems, DevOps, industrial computing, security.',
      'edu.inProgress': 'In progress',
      'edu2.school': 'ISET Kef, Tunisia',
      'edu2.degree': "Bachelor's Degree in Electrical Engineering, Industrial Computing",
      'edu.completed': 'Completed',

      /* --- terminal --- */
      'term.tag': '// 08 — terminal',
      'term.title': 'kubectl get amir',
      'term.sub': "A real kubectl-style shell. Type help to see what's available.",
      'term.placeholder': 'type `help`',
      'term.clearAria': 'Clear terminal',
      'term.bodyAria': 'Terminal output',
      'term.inputAria': 'Terminal command',
      'term.welcome': "Welcome to amir@portfolio — a kubectl-style shell.\nType 'help' to list commands.",
      'term.help': 'Available commands:\n  help                 show this help\n  whoami               who is Amir\n  get skills           skills grouped by namespace\n  get pods             skills as pods in the cluster\n  describe experience  internship details\n  cat contact          contact card\n  neofetch             system info\n  sudo hire amir       start the hiring flow\n  clear                clear the screen',
      'term.whoami': 'uid=amir(amir) gid=engineers(engineers)\nfullname    : Amir Ouni\nrole        : Junior Software & Systems Engineer\nlocation    : Ariana, Tunisia\ncertificates: RHCSA (2024), CKAD (2025)\nstatus      : open-to-work',
      'term.skills': 'software         : Java, Spring Boot, REST API development, microservices, Istio/mTLS, Angular, TypeScript, C#/.NET, ASP.NET Core/MVC, Django\ndatabases        : SQL, PostgreSQL, MySQL\nmobile           : Android (Java), Ionic, Flutter\nlinux            : Linux/RHEL, system administration, Bash, Python, Podman\nquality & teamwork: Unit testing, Git/GitHub, technical documentation, Scrum\ndelivery         : Docker, Kubernetes, GitHub Actions/CI-CD, Argo CD (basic), Prometheus, Grafana',
      'term.pods': 'NAMESPACE    NAME                      READY   STATUS    AGE\nsoftware     java-7f9c4                1/1     Running   2y\nsoftware     spring-boot-6d4b2         1/1     Running   2y\nsoftware     rest-api-5k8p1            1/1     Running   2y\nsoftware     microservices-9x2q7       1/1     Running   2y\nsoftware     istio-mtls-3m6r5          1/1     Running   1y\nsoftware     angular-2w7t9             1/1     Running   2y\nsoftware     typescript-8v4n6          1/1     Running   2y\nsoftware     dotnet-5d1e7             1/1     Running   2y\nsoftware     aspnet-core-8f2g4        1/1     Running   1y\nsoftware     django-3h6j9             1/1     Running   2y\ndatabases    sql-1a2b3                 1/1     Running   3y\ndatabases    postgresql-4c5d6          1/1     Running   2y\ndatabases    mysql-7e8f9               1/1     Running   3y\nlinux        linux-rhel-0g1h2          1/1     Running   4y\nlinux        sysadmin-3i4j5            1/1     Running   4y\nlinux        bash-6k7l8                1/1     Running   4y\nlinux        python-9m0n1              1/1     Running   3y\nlinux        podman-2o3p4              1/1     Running   2y\nmobile       android-7k1m5             1/1     Running   2y\nmobile       ionic-2n8p3               1/1     Running   1y\nmobile       flutter-9q4r6             1/1     Running   1y\nquality      unit-testing-5q6r7        1/1     Running   2y\nquality      git-github-8s9t0          1/1     Running   4y\nquality      technical-docs-1u2v3      1/1     Running   3y\nquality      scrum-4w5x6               1/1     Running   1y\ndelivery     docker-7y8z9              1/1     Running   3y\ndelivery     kubernetes-0a1b2          1/1     Running   2y\ndelivery     github-actions-3c4d5      1/1     Running   2y\ndelivery     argo-cd-6e7f8             1/1     Running   1y (basic)\ndelivery     prometheus-9g0h1          1/1     Running   1y\ndelivery     grafana-2i3j4             1/1     Running   1y\n\n31 pods running — 0 failed.',
      'term.experience': 'NAME: nextstepit-final-year-internship\nSTATUS: Running\nPERIOD: Jan 2026 – Jul 2026\nROLE: Final-Year Internship — Multi-Tenant FaaS Platform\nSTACK: Fission, Kubernetes, Spring Boot, PostgreSQL, Keycloak/OAuth2,\n       Kafka, Redis, Istio/mTLS, Docker, CI/CD, Prometheus, Grafana, Scrum\n---\nNAME: tekup-linux-java-training\nSTATUS: Completed\nPERIOD: 2023 – 2024\nROLE: Linux/RHCSA and Java Training Internship\nSTACK: Linux, RHEL, Bash, Python, Podman, Java, REST',
      'term.contact': 'email   : amirouni162@gmail.com\nphone   : +216 25 267 414\nlocation: Ariana, Tunisia\nstatus  : open to work',
      'term.neofetch': '       ####        Amir Ouni\n     ########      ------------\n    ##  ######     OS      : Portfolio Linux 1.0\n    ##    ####     Role    : Junior Software & Systems Engineer\n    ##     ##      Distro  : TEK-UP University (2023–2026)\n    ##     ##       Shell   : kubectl-sh 1.0\n    ##    ##        Uptime  : 2 internships, 2 certifications\n    ##  ##          Languages: Arabic (native), French, English\n     ####            Certs  : RHCSA (2024), CKAD (2025)\n       ####',
      'term.hire': 'Access granted. Scheduling interview…\n\n✓ Amir Ouni is ready to ship.\n→ amirouni162@gmail.com · +216 25 267 414\n→ scroll down: the contact section is waiting.',
      'term.unknown': "command not found: '{0}' — type 'help' for available commands.",
      'term.cleared': '',

      /* --- contact --- */
      'contact.tag': '// 09 — contact',
      'contact.title': "Let's build something reliable.",
      'contact.sub': 'Open to junior software & systems roles — freelance, apprenticeship or full-time.',
      'contact.email': 'Email',
      'contact.phone': 'Phone',
      'contact.location': 'Location',
      'contact.city': 'Ariana, Tunisia',
      'contact.name': 'Name',
      'contact.namePh': 'Your name',
      'contact.emailLabel': 'Email',
      'contact.emailPh': 'you@company.com',
      'contact.message': 'Message',
      'contact.msgPh': 'Tell me about the role or project…',
      'contact.send': 'Send via email',
      'contact.formNote': 'Opens your mail app — no data leaves your browser.',

      /* --- footer --- */
      'footer.made': 'Built with vanilla HTML, CSS & JS',

      /* --- palette --- */
      'pal.aria': 'Command palette',
      'pal.placeholder': 'Type a command…',
      'pal.inputAria': 'Command palette input',
      'pal.listAria': 'Commands',
      'pal.empty': 'No matching command',
      'pal.navigate': 'navigate',
      'pal.select': 'select',
      'pal.close': 'close',
      'pal.jump': 'Jump to',
      'pal.actions': 'Actions',
      'pal.action.cv': 'Download CV',
      'pal.action.email': 'Copy email',
      'pal.action.theme': 'Toggle dark / light theme',
      'pal.action.lang': 'Switch language (EN / FR)',
      'pal.action.top': 'Back to top',
      'pal.tag': 'action',

      /* --- toasts --- */
      'toast.copied.t': 'Copied',
      'toast.copied.m': '{0} is on your clipboard.',
      'toast.copyFail.t': 'Copy failed',
      'toast.copyFail.m': 'Select the text manually: {0}',
      'toast.cv.t': 'CV download',
      'toast.cv.m': 'Starting download — Amir_Ouni_CV.pdf',
      'toast.cvMissing.t': 'CV not found',
      'toast.cvMissing.m': 'Add the file assets/Amir_Ouni_CV.pdf to enable downloads.',
      'toast.theme.t': 'Theme switched',
      'toast.theme.m': 'Now using the {0} theme.',
      'toast.themeDark': 'dark',
      'toast.themeLight': 'light',
      'toast.lang.t': 'Language switched',
      'toast.lang.m': 'Interface language set to {0}.',
      'toast.hire.t': 'Hiring flow started',
      'toast.hire.m': 'Amir is ready when you are — see the contact section.',
      'toast.form.t': 'Email client',
      'toast.form.m': 'Opening your mail app with the message pre-filled.',
      'toast.formMissing.t': 'Missing fields',
      'toast.formMissing.m': 'Please fill in your name, email and message.'
    },

    fr: {
      /* --- meta --- */
      'meta.title': 'Amir Ouni — Ingénieur Logiciel & Systèmes | Java, .NET, Angular, Kubernetes',
      'meta.description': "Portfolio d'Amir Ouni, Ingénieur Logiciel & Systèmes Junior — Java/Spring Boot, .NET, Angular, Django, Kubernetes, Linux/RHEL et DevOps. Ariana, Tunisie.",

      /* --- a11y --- */
      'a11y.skip': 'Aller au contenu',
      'a11y.nav': 'Navigation principale',
      'a11y.lang': 'Langue',
      'a11y.theme': 'Changer de thème',
      'a11y.palette': 'Ouvrir la palette de commandes',
      'a11y.menu': 'Menu',
      'a11y.scroll': 'Défiler vers le bas',
      'a11y.top': 'Retour en haut',

      /* --- loader --- */
      'loader.title': 'déploiement du portfolio…',
      'loader.skip': 'appuyez sur une touche pour passer',

      /* --- nav --- */
      'nav.about': 'À propos',
      'nav.experience': 'Expérience',
      'nav.architecture': 'Architecture',
      'nav.projects': 'Projets',
      'nav.skills': 'Compétences',
      'nav.terminal': 'Terminal',
      'nav.contact': 'Contact',
      'nav.paletteHint': 'palette de commandes',

      /* --- hero --- */
      'hero.badge': 'Disponible · Ingénieur Logiciel / Systèmes Junior',
      'hero.hello': 'Bonjour, moi c’est',
      'hero.iam': 'Je suis',
      'hero.pitch': "Diplômé en génie logiciel de TEK-UP (2026), certifié RHCSA et CKAD, avec une expérience pratique de l'administration Linux/RHEL et du développement full-stack — Java/Spring Boot, .NET, Angular et Django — déployés avec Docker et Kubernetes.",
      'hero.goal': "À la recherche d'un poste junior en développement logiciel et systèmes : développement d'applications, exploitation Linux, dépannage et support technique orienté utilisateur.",
      'hero.cv': 'Télécharger le CV',
      'hero.talk': 'Contactez-moi',
      'roles': ['Ingénieur Logiciel', 'Développeur Spring Boot', 'Kubernetes & DevOps', 'Linux / RHCSA'],

      /* --- stats --- */
      'stats.internships': 'stages',
      'stats.certs': 'certifications',
      'stats.languages': 'langues',
      'stats.projects': 'projets phares',

      /* --- marquee --- */
      'stack.aria': 'Stack technologique',
      'stack.title': 'Les technologies que j’utilise',

      /* --- about --- */
      'about.tag': '// 01 — à propos',
      'about.title': "L'ingénieur derrière le cluster",
      'about.sub': "Un aperçu de qui je suis, de où je suis basé et de ce que j'apporte à une équipe.",
      'about.bioTitle': 'Bio',
      'about.bio': "Étudiant en génie logiciel en dernière année à l'université TEK-UP (2023–2026), certifié RHCSA (2024) et CKAD (2025). J'ai consacré mon stage de fin d'études à la construction d'une plateforme FaaS multi-tenant sur Kubernetes — microservices Spring Boot, Keycloak/OAuth2, Kafka, Redis, Istio/mTLS — avec Docker, CI/CD et Prometheus/Grafana autour.",
      'about.fact1': 'Microservices & API REST',
      'about.fact2': 'Administration Linux/RHEL',
      'about.fact3': 'Conteneurs, CI/CD & observabilité',
      'about.locationKicker': 'Localisation',
      'about.location': 'Tunisie · ouvert au remote & à la mobilité',
      'about.nowKicker': 'Actuellement',
      'about.nowTitle': 'Disponible',
      'about.now': 'Postes juniors logiciel & systèmes — développement, exploitation Linux, dépannage et support technique.',
      'about.langsTitle': 'Langues',
      'lang.arabic': 'Arabe',
      'lang.french': 'Français',
      'lang.english': 'Anglais',
      'lang.native': 'Langue maternelle',
      'lang.working': 'Professionnel',
      'about.certsTitle': 'Certifié',
      'about.certsNote': 'Parcours Red Hat & développement d’applications Kubernetes.',
      'about.stackTitle': 'Stack en 3D',
      'about.graphTitle': "Activité de l'établi",
      'about.graphNote': 'Motif décoratif · pas des données de contributions.',

      /* --- experience --- */
      'exp.tag': '// 02 — expérience',
      'exp.title': 'Conçu, déployé, supervisé',
      'exp.sub': 'Des stages où j’ai construit et exploité de vrais services.',
      'exp.deployed': 'déployé',
      'exp1.title': 'Stage de fin d’études : plateforme FaaS multi-tenant',
      'exp1.intro': "Contribution au développement et au déploiement d'une plateforme Function-as-a-Service multi-tenant basée sur Fission et Kubernetes.",
      'exp1.b1': 'Développement de microservices REST Spring Boot adossés à PostgreSQL et sécurisation de l’accès aux services avec Keycloak/OAuth2.',
      'exp1.b2': 'Intégration de Kafka, Redis et Istio/mTLS dans une architecture applicative distribuée, au sein d’une équipe Scrum.',
      'exp1.b3': 'Déploiement des services avec Docker et Kubernetes ; automatisation de la livraison CI/CD ; supervision avec Prometheus et Grafana.',
      'exp2.title': 'Stage de formation Linux/RHCSA et Java',
      'exp2.b1': "Administration d'environnements Linux/RHEL, gestion des services système et configuration courante.",
      'exp2.b2': 'Automatisation de tâches système avec Bash/Python et gestion de conteneurs Podman.',
      'exp2.b3': 'Développement d’API REST Java dans le cadre de la formation en développement logiciel.',

      /* --- architecture --- */
      'arch.tag': '// 03 — architecture live',
      'arch.title': 'Regardez une requête traverser la plateforme',
      'arch.sub': 'La plateforme FaaS multi-tenant à laquelle j’ai contribué — survolez un nœud pour son rôle, ou envoyez une requête en direct.',
      'arch.svgTitle': "Schéma simplifié de l'architecture de la plateforme FaaS multi-tenant",
      'arch.note': 'Illustration simplifiée de l’architecture de la plateforme',
      'arch.send': 'Envoyer une requête',
      'arch.logAria': 'Journal des requêtes',
      'arch.nodes.client.title': 'Client',
      'arch.nodes.client.body': "Navigateur ou application mobile appelant la plateforme en HTTPS.",
      'arch.nodes.istio.title': 'Passerelle Istio · mTLS',
      'arch.nodes.istio.body': "J'ai intégré Istio/mTLS dans une architecture distribuée — le TLS mutuel chiffre et authentifie le trafic entre services.",
      'arch.nodes.keycloak.title': 'Keycloak · OAuth2',
      'arch.nodes.keycloak.body': "J'ai sécurisé l'accès aux services avec Keycloak/OAuth2 — jetons émis et validés à la frontière.",
      'arch.nodes.fission.title': 'Routeur Fission',
      'arch.nodes.fission.body': 'Routeur de la plateforme FaaS multi-tenant — aiguille les invocations vers les fonctions et services.',
      'arch.nodes.svc1.title': 'Spring Boot · service-a',
      'arch.nodes.svc1.body': "J'ai développé des microservices REST Spring Boot adossés à PostgreSQL.",
      'arch.nodes.svc2.title': 'Spring Boot · service-b',
      'arch.nodes.svc2.body': 'Second microservice de la architecture applicative distribuée.',
      'arch.nodes.postgres.title': 'PostgreSQL',
      'arch.nodes.postgres.body': 'Base relationnelle des microservices Spring Boot que j’ai développés.',
      'arch.nodes.redis.title': 'Redis',
      'arch.nodes.redis.body': "J'ai intégré Redis dans l'architecture applicative distribuée.",
      'arch.nodes.kafka.title': 'Kafka',
      'arch.nodes.kafka.body': "J'ai intégré Kafka pour la communication asynchrone et événementielle entre services.",
      'arch.nodes.prom.title': 'Prometheus',
      'arch.nodes.prom.body': "J'ai supervisé les services avec Prometheus — métriques collectées sur chaque charge de travail.",
      'arch.nodes.grafana.title': 'Grafana',
      'arch.nodes.grafana.body': 'Tableaux de bord au-dessus de Prometheus pour la supervision des services.',
      'arch.nodes.cicd.title': 'CI/CD',
      'arch.nodes.cicd.body': "J'ai automatisé la livraison CI/CD de la plateforme.",
      'arch.nodes.docker.title': 'Docker',
      'arch.nodes.docker.body': "J'ai déployé les services avec Docker et Kubernetes.",
      'arch.nodes.k8s.title': 'Kubernetes',
      'arch.nodes.k8s.body': "Le cluster qui héberge la plateforme FaaS — des charges que j'ai déployées et exploitées.",
      'arch.r1': '▸ GET /api/functions/hello',
      'arch.r2': '✓ mTLS établi — passerelle Istio',
      'arch.r3': '✓ jeton OAuth2 validé — Keycloak',
      'arch.r4': '✓ acheminé par le routeur Fission',
      'arch.r5': '✓ handler exécuté — spring-boot service-a',
      'arch.r6': '✓ 200 OK · requête terminée',

      /* --- projects --- */
      'proj.tag': '// 04 — projets',
      'proj.title': 'Ce que j’ai construit',
      'proj.sub': 'Du web au mobile et à l’embarqué — des plateformes de recrutement au contrôle d’accès RFID.',
      'proj.filterAria': 'Filtres de projets',
      'proj.all': 'Tous',
      'proj.viewCode': 'Voir le code',
      'proj.fullstack': 'Full-stack',
      'proj.modules': 'Modules',
      'proj.embedded': 'Embarqué + web',
      'proj.webDash': 'Tableau de bord web',
      'proj1.kind': 'Plateforme de recrutement web & mobile',
      'proj1.desc': "Développement d'applications web et Android connectées à une API REST commune ; contribution aux tests unitaires et à la documentation technique.",
      'proj2.kind': 'Application de gestion de projet',
      'proj2.desc': 'Développement des modules de gestion des tâches et des utilisateurs pour un backend .NET académique et un frontend Angular/TypeScript ; intégration frontend/backend.',
      'proj3.kind': "Système de contrôle d'accès RFID",
      'proj3.desc': "Développement d'un système RFID avec tableau de bord web ; échanges avec le client et rédaction de la documentation technique.",

      /* --- skills --- */
      'skills.tag': '// 05 — compétences',
      'skills.title': 'Le cluster',
      'skills.sub': 'Chaque compétence en pod, regroupée par namespace. Filtrez le cluster ci-dessous.',
      'skills.tabAria': 'Namespaces de compétences',
      'skills.all': 'Tout',
      'skills.nsQuality': 'qualité & collaboration',
      'skills.running': 'Running',
      'skills.basic': 'basique',
      'skills.rest': 'développement d’API REST',
      'skills.micro': 'microservices',
      'skills.sysadmin': 'administration système',
      'skills.unittest': 'Tests unitaires',
      'skills.docs': 'documentation technique',

      /* --- certifications --- */
      'cert.tag': '// 06 — certifications',
      'cert.title': 'Vérifiées par les éditeurs',
      'cert.sub': 'Deux certifications officielles — systèmes et conteneurs.',
      'cert.rhcsa': 'Red Hat Certified System Administrator',
      'cert.ckad': 'Certified Kubernetes Application Developer',

      /* --- education --- */
      'edu.tag': '// 07 — formation',
      'edu.title': 'Formation académique',
      'edu1.school': 'Université TEK-UP, Tunis',
      'edu1.degree': 'Diplôme en génie logiciel',
      'edu1.notes': 'Cours : développement logiciel, systèmes, DevOps, informatique industrielle, sécurité.',
      'edu.inProgress': 'En cours',
      'edu2.school': 'ISET Kef, Tunisie',
      'edu2.degree': "Licence en génie électrique, informatique industrielle",
      'edu.completed': 'Diplômé',

      /* --- terminal --- */
      'term.tag': '// 08 — terminal',
      'term.title': 'kubectl get amir',
      'term.sub': 'Un vrai shell style kubectl. Tapez help pour voir les commandes.',
      'term.placeholder': 'tapez `help`',
      'term.clearAria': 'Effacer le terminal',
      'term.bodyAria': 'Sortie du terminal',
      'term.inputAria': 'Commande du terminal',
      'term.welcome': "Bienvenue sur amir@portfolio — un shell style kubectl.\nTapez 'help' pour lister les commandes.",
      'term.help': 'Commandes disponibles :\n  help                 affiche cette aide\n  whoami               qui est Amir\n  get skills           compétences par namespace\n  get pods             compétences en pods dans le cluster\n  describe experience  détails des stages\n  cat contact          fiche contact\n  neofetch             infos système\n  sudo hire amir       lancer le processus d’embauche\n  clear                effacer l’écran',
      'term.whoami': 'uid=amir(amir) gid=engineers(engineers)\nnom complet : Amir Ouni\nrôle        : Ingénieur Logiciel & Systèmes Junior\nlocalisation: Ariana, Tunisie\ncertifications : RHCSA (2024), CKAD (2025)\nstatut      : disponible',
      'term.skills': 'software          : Java, Spring Boot, développement d’API REST, microservices, Istio/mTLS, Angular, TypeScript, C#/.NET, ASP.NET Core/MVC, Django\ndatabases         : SQL, PostgreSQL, MySQL\nmobile            : Android (Java), Ionic, Flutter\nlinux             : Linux/RHEL, administration système, Bash, Python, Podman\nqualité & collab. : tests unitaires, Git/GitHub, documentation technique, Scrum\ndelivery          : Docker, Kubernetes, GitHub Actions/CI-CD, Argo CD (basique), Prometheus, Grafana',
      'term.pods': 'NAMESPACE    NAME                      READY   STATUS    AGE\nsoftware     java-7f9c4                1/1     Running   2y\nsoftware     spring-boot-6d4b2         1/1     Running   2y\nsoftware     rest-api-5k8p1            1/1     Running   2y\nsoftware     microservices-9x2q7       1/1     Running   2y\nsoftware     istio-mtls-3m6r5          1/1     Running   1y\nsoftware     angular-2w7t9             1/1     Running   2y\nsoftware     typescript-8v4n6          1/1     Running   2y\nsoftware     dotnet-5d1e7             1/1     Running   2y\nsoftware     aspnet-core-8f2g4        1/1     Running   1y\nsoftware     django-3h6j9             1/1     Running   2y\ndatabases    sql-1a2b3                 1/1     Running   3y\ndatabases    postgresql-4c5d6          1/1     Running   2y\ndatabases    mysql-7e8f9               1/1     Running   3y\nlinux        linux-rhel-0g1h2          1/1     Running   4y\nlinux        sysadmin-3i4j5            1/1     Running   4y\nlinux        bash-6k7l8                1/1     Running   4y\nlinux        python-9m0n1              1/1     Running   3y\nlinux        podman-2o3p4              1/1     Running   2y\nmobile       android-7k1m5             1/1     Running   2y\nmobile       ionic-2n8p3               1/1     Running   1y\nmobile       flutter-9q4r6             1/1     Running   1y\nquality      unit-testing-5q6r7        1/1     Running   2y\nquality      git-github-8s9t0          1/1     Running   4y\nquality      technical-docs-1u2v3      1/1     Running   3y\nquality      scrum-4w5x6               1/1     Running   1y\ndelivery     docker-7y8z9              1/1     Running   3y\ndelivery     kubernetes-0a1b2          1/1     Running   2y\ndelivery     github-actions-3c4d5      1/1     Running   2y\ndelivery     argo-cd-6e7f8             1/1     Running   1y (basique)\ndelivery     prometheus-9g0h1          1/1     Running   1y\ndelivery     grafana-2i3j4             1/1     Running   1y\n\n31 pods en cours d’exécution — 0 en échec.',
      'term.experience': 'NOM  : stage-fin-etudes-nextstepit\nSTATUT: Running\nPÉRIODE: janv. 2026 – juil. 2026\nRÔLE  : Stage de fin d’études — plateforme FaaS multi-tenant\nSTACK  : Fission, Kubernetes, Spring Boot, PostgreSQL, Keycloak/OAuth2,\n         Kafka, Redis, Istio/mTLS, Docker, CI/CD, Prometheus, Grafana, Scrum\n---\nNOM   : tekup-formation-linux-java\nSTATUT: Completed\nPÉRIODE: 2023 – 2024\nRÔLE  : Stage de formation Linux/RHCSA et Java\nSTACK  : Linux, RHEL, Bash, Python, Podman, Java, REST',
      'term.contact': 'email     : amirouni162@gmail.com\ntéléphone : +216 25 267 414\nlocalisation : Ariana, Tunisie\nstatut    : disponible',
      'term.neofetch': '       ####        Amir Ouni\n     ########      ------------\n    ##  ######     OS      : Portfolio Linux 1.0\n    ##    ####     Rôle    : Ingénieur Logiciel & Systèmes Junior\n    ##     ##      Distro  : Université TEK-UP (2023–2026)\n    ##     ##       Shell   : kubectl-sh 1.0\n    ##    ##        Uptime  : 2 stages, 2 certifications\n    ##  ##          Langues : Arabe (maternelle), Français, Anglais\n     ####            Certs  : RHCSA (2024), CKAD (2025)\n       ####',
      'term.hire': 'Accès autorisé. Planification de l’entretien…\n\n✓ Amir Ouni est prêt à livrer.\n→ amirouni162@gmail.com · +216 25 267 414\n→ descendez : la section contact vous attend.',
      'term.unknown': "commande inconnue : '{0}' — tapez 'help' pour les commandes disponibles.",
      'term.cleared': '',

      /* --- contact --- */
      'contact.tag': '// 09 — contact',
      'contact.title': 'Construisons quelque chose de fiable.',
      'contact.sub': 'Ouvert aux postes juniors logiciel & systèmes — freelance, alternance ou CDI.',
      'contact.email': 'E-mail',
      'contact.phone': 'Téléphone',
      'contact.location': 'Localisation',
      'contact.city': 'Ariana, Tunisie',
      'contact.name': 'Nom',
      'contact.namePh': 'Votre nom',
      'contact.emailLabel': 'E-mail',
      'contact.emailPh': 'vous@entreprise.com',
      'contact.message': 'Message',
      'contact.msgPh': 'Parlez-moi du poste ou du projet…',
      'contact.send': 'Envoyer par e-mail',
      'contact.formNote': 'Ouvre votre messagerie — aucune donnée ne quitte votre navigateur.',

      /* --- footer --- */
      'footer.made': 'Fait en HTML, CSS & JS vanilla',

      /* --- palette --- */
      'pal.aria': 'Palette de commandes',
      'pal.placeholder': 'Tapez une commande…',
      'pal.inputAria': 'Saisie de la palette de commandes',
      'pal.listAria': 'Commandes',
      'pal.empty': 'Aucune commande correspondante',
      'pal.navigate': 'naviguer',
      'pal.select': 'valider',
      'pal.close': 'fermer',
      'pal.jump': 'Aller à',
      'pal.actions': 'Actions',
      'pal.action.cv': 'Télécharger le CV',
      'pal.action.email': 'Copier l’e-mail',
      'pal.action.theme': 'Basculer thème clair / sombre',
      'pal.action.lang': 'Changer de langue (EN / FR)',
      'pal.action.top': 'Retour en haut',
      'pal.tag': 'action',

      /* --- toasts --- */
      'toast.copied.t': 'Copié',
      'toast.copied.m': '{0} est dans votre presse-papiers.',
      'toast.copyFail.t': 'Échec de la copie',
      'toast.copyFail.m': 'Sélectionnez le texte manuellement : {0}',
      'toast.cv.t': 'Téléchargement du CV',
      'toast.cv.m': 'Lancement du téléchargement — Amir_Ouni_CV.pdf',
      'toast.cvMissing.t': 'CV introuvable',
      'toast.cvMissing.m': 'Ajoutez le fichier assets/Amir_Ouni_CV.pdf pour activer le téléchargement.',
      'toast.theme.t': 'Thème modifié',
      'toast.theme.m': 'Utilisation du thème {0}.',
      'toast.themeDark': 'sombre',
      'toast.themeLight': 'clair',
      'toast.lang.t': 'Langue modifiée',
      'toast.lang.m': 'Langue de l’interface : {0}.',
      'toast.hire.t': 'Processus d’embauche lancé',
      'toast.hire.m': 'Amir est prêt quand vous l’êtes — voir la section contact.',
      'toast.form.t': 'Client e-mail',
      'toast.form.m': 'Ouverture de votre messagerie avec le message pré-rempli.',
      'toast.formMissing.t': 'Champs manquants',
      'toast.formMissing.m': 'Veuillez remplir votre nom, votre e-mail et votre message.'
    }
  };

  /* ---------------------------------------------------------
     STATE
  --------------------------------------------------------- */
  var STORE_KEY = 'amir-lang';
  var current = 'en';
  var listeners = [];

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === 'en' || saved === 'fr') return saved;
    } catch (e) { /* private mode */ }
    return (navigator.language || 'en').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';
  }

  function getLang() { return current; }

  /* Translate a key. Supports {0} {1}… placeholders.
     Missing keys warn once in dev and fall back to English. */
  var warned = {};
  function t(key) {
    var dict = translations[current] || translations.en;
    var val = dict[key];
    if (val === undefined) {
      val = translations.en[key];
      if (val === undefined) {
        if (!warned[key]) {
          warned[key] = true;
          console.warn('[i18n] missing key:', key);
        }
        return key;
      }
    }
    if (typeof val !== 'string') return key;
    var args = Array.prototype.slice.call(arguments, 1);
    return val.replace(/\{(\d+)\}/g, function (m, i) {
      return args[i] !== undefined ? args[i] : m;
    });
  }

  /* Arrays (e.g. typing roles) */
  function tArr(key) {
    var dict = translations[current] || translations.en;
    var val = dict[key];
    if (!Array.isArray(val)) val = translations.en[key];
    return Array.isArray(val) ? val : [];
  }

  /* ---------------------------------------------------------
     APPLY TO DOM
  --------------------------------------------------------- */
  function applyToDOM() {
    var root = document;
    var i, els;

    els = root.querySelectorAll('[data-i18n]');
    for (i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      var v = t(k);
      if (els[i].tagName === 'INPUT' || els[i].tagName === 'TEXTAREA') els[i].value = v;
      else els[i].textContent = v;
    }

    els = root.querySelectorAll('[data-i18n-placeholder]');
    for (i = 0; i < els.length; i++) {
      els[i].setAttribute('placeholder', t(els[i].getAttribute('data-i18n-placeholder')));
    }

    els = root.querySelectorAll('[data-i18n-aria]');
    for (i = 0; i < els.length; i++) {
      els[i].setAttribute('aria-label', t(els[i].getAttribute('data-i18n-aria')));
    }

    /* document-level metadata */
    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.description'));
    document.documentElement.lang = current;
    document.documentElement.setAttribute('data-lang', current);

    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', t('meta.title'));
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', t('meta.description'));
    var tw = document.querySelector('meta[name="twitter:title"]');
    if (tw) tw.setAttribute('content', t('meta.title'));
  }

  function setLang(lang, silent) {
    if (lang !== 'en' && lang !== 'fr') return;
    if (lang === current && silent !== true) { /* still re-apply */ }
    current = lang;

    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* noop */ }

    /* language switch buttons state */
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-lang') === lang;
      btns[i].classList.toggle('is-active', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    applyToDOM();

    for (var j = 0; j < listeners.length; j++) {
      try { listeners[j](lang); } catch (e) { console.error('[i18n] listener error', e); }
    }
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: lang } }));
  }

  function onChange(fn) { listeners.push(fn); }

  /* ---------------------------------------------------------
     BOOT
  --------------------------------------------------------- */
  function init() {
    current = detectLang();
    /* language switch buttons */
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
      })(btns[i]);
    }
    setLang(current, true);
    document.dispatchEvent(new CustomEvent('i18n:ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    t: t,
    tArr: tArr,
    setLang: setLang,
    getLang: getLang,
    onChange: onChange,
    apply: applyToDOM
  };
})();

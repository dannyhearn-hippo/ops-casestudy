/* ==========================================================================
   Hippo Digital — AI-Assisted Operational Tools Showcase (Interactive Prototype)
   ========================================================================== */

const LOOP_DATA = {
  voc: {
    badge: '01 · Feedback Reporting',
    badgeClass: 'tag-blue',
    handoff: 'Future link: Feed themes directly into Front Door briefs',
    title: 'Voice of the Customer (VoC)',
    desc: 'Built as a standalone feedback reporting tool capturing 50+ monthly items across tickets, webinars, emails, and forms. Copilot Studio splits notes into atomic points and clusters them into monthly thematic reports.',
    statValue: '150+',
    statLabel: 'user feedback items triaged in the first 3 months with 100% channel coverage',
    jump: '#app-voc'
  },
  reops: {
    badge: '02 · Research Operations',
    badgeClass: 'tag-pink',
    handoff: 'Future link: Sync session insights straight into VoC',
    title: 'User Research Operations (ReOps)',
    desc: 'Built independently to replace informal researcher spreadsheets with a centralised, GDPR-compliant participant panel, self-service booking, and automated flows enforcing a mandatory 45-day cooling-off period.',
    statValue: '400+',
    statLabel: 'engaged participants (scaled from under 60) while eliminating manual scheduling admin',
    jump: '#app-reops'
  },
  frontdoor: {
    badge: '03 · Demand Intake',
    badgeClass: 'tag-mint',
    handoff: 'Future link: Auto-populate Project Planner roadmap items',
    title: 'Service Front Door',
    desc: 'A dedicated product management intake tool unifying ad-hoc Teams messages and emails into a seven-stage triage, sizing, and prioritisation workflow with live Azure DevOps Epic sync.',
    statValue: '83%',
    statLabel: 'reduction in sizing workshop duration, cutting sessions from 3 hours down to 30 minutes',
    jump: '#app-frontdoor'
  },
  pmo: {
    badge: '04 · Delivery Reporting',
    badgeClass: 'tag-blue',
    handoff: 'Future link: Tie delivery milestones back to VoC & Research',
    title: 'Project Planner (PMO)',
    desc: 'A focused portfolio reporting tool replacing manual monthly slide decks and RAG status chasing, dynamically populating a live Gantt roadmap and standardised PMO governance exports.',
    statValue: '80%',
    statLabel: 'of monthly PMO reporting automated for 30+ distributed delivery team members',
    jump: '#app-pmo'
  }
};

const CASE_STUDIES = [
  {
    id: 'app-voc',
    number: '01 / 04',
    tag: 'Feedback Reporting',
    tagClass: 'tag-blue',
    title: 'Voice of the Customer (VoC) App',
    summary: 'Replaced manual monthly spreadsheet compilation across 50+ feedback items with automated multi-channel capture and AI thematic reporting inside M365.',
    highlights: [
      'Captures feedback via MS Forms, forwarded emails, and Teams chatbot',
      'Copilot Studio splits raw notes into tagged Atomic Signals and monthly themes',
      'Processed entirely inside accredited M365 boundaries, keeping DPIA simple'
    ],
    metrics: [
      { value: '100%', label: 'Coverage across all feedback channels' },
      { value: '150+', label: 'Feedback items triaged in 3 months' }
    ],
    stack: ['Power Apps', 'Copilot Studio', 'Power Automate', 'MS Lists & Forms'],
    screens: [
      {
        label: 'Signals to Decisions',
        img: 'assets/screens/voc-signals-flow.png',
        isDiagram: true,
        calloutTitle: 'How it works: from unstructured feedback to owned decisions',
        calloutText: 'Multi-channel feedback is processed by Copilot into catalogueable signals, grouped into themes, and tracked as actions.'
      },
      {
        label: 'Monthly Themes',
        img: 'assets/screens/voc-themes.png',
        calloutTitle: 'AI-driven monthly thematic reporting',
        calloutText: 'Copilot Studio clusters atomic signals into clear themes ready for stakeholder review and action tracking.'
      },
      {
        label: 'Atomic Signals',
        img: 'assets/screens/voc-signals.png',
        calloutTitle: 'Inspired by Atomic Research',
        calloutText: 'Long notes are automatically broken into tagged, searchable evidence points across user groups.'
      },
      {
        label: 'Multi-Channel Intake',
        img: 'assets/screens/voc-feedback.png',
        calloutTitle: 'Zero-friction feedback capture',
        calloutText: 'Teams submit via Forms, forwarded email, or Teams chatbot, with automatic confirmation summaries.'
      }
    ]
  },
  {
    id: 'app-reops',
    number: '02 / 04',
    tag: 'Research Operations',
    tagClass: 'tag-pink',
    title: 'User Research Operations (ReOps) App',
    summary: 'Replaced siloed researcher contact sheets across 100+ staff with a shared, GDPR-compliant participant panel and self-service booking.',
    highlights: [
      'Scaled active participants from under 60 to 400+ with tracked consent',
      'Automated 45-day cooling-off rule prevents over-contacting frontline staff',
      'Self-service booking eliminates manual scheduling admin for researchers'
    ],
    metrics: [
      { value: '400+', label: 'Active GDPR-compliant participants (up from <60)' },
      { value: '45-day', label: 'Automated cooling-off rule preventing fatigue' }
    ],
    stack: ['Power Apps', 'MS Lists', 'Power Automate', 'MS Bookings & Forms'],
    screens: [
      {
        label: 'Panel',
        img: 'assets/screens/reops-panel.png',
        calloutTitle: 'Shared panel with automated guardrails',
        calloutText: 'Filter across roles, segments, and availability while automation enforces the 45-day cooling-off rule.'
      },
      {
        label: 'Studies',
        img: 'assets/screens/reops-studies.png',
        calloutTitle: 'Coordinated recruitment across 100+ researchers',
        calloutText: 'Track active studies, participant holds, and session history without double-booking frontline staff.'
      },
      {
        label: 'Booking Portal',
        img: 'assets/screens/reops-book.png',
        calloutTitle: 'Eliminating manual scheduling admin',
        calloutText: 'Participants confirm consent and book sessions directly, freeing researchers to focus on synthesis.'
      }
    ]
  },
  {
    id: 'app-frontdoor',
    number: '03 / 04',
    tag: 'Demand Intake',
    tagClass: 'tag-mint',
    title: 'Service Front Door App',
    summary: 'Replaced ad-hoc Teams and email feature requests with a transparent seven-stage intake, sizing, and prioritisation workflow.',
    highlights: [
      'Unifies 50+ monthly stakeholder requests in one structured channel',
      'Cut sizing workshops from 3 hours down to 30 minutes with effort scoring',
      'Live Azure DevOps Epic sync and automated Teams decision updates'
    ],
    metrics: [
      { value: '83%', label: 'Shorter sizing workshops (3 hrs down to 30 mins)' },
      { value: '50+', label: 'Monthly requests unified in one channel' }
    ],
    stack: ['Power Apps', 'Power Automate', 'Azure DevOps Sync', 'MS Teams'],
    screens: [
      {
        label: 'Sizing Queue',
        img: 'assets/screens/frontdoor-sizing.png',
        calloutTitle: 'From 3-hour debates to 30-minute decisions',
        calloutText: 'Structured effort scoring (S/M/L) across teams moves validated requests straight onto the roadmap.'
      },
      {
        label: 'Executive Reporting',
        img: 'assets/screens/frontdoor-reporting.png',
        calloutTitle: 'Real-time demand & pipeline visibility',
        calloutText: 'Product owners see incoming volume, stage bottlenecks, and strategic vs. tactical balance at a glance.'
      },
      {
        label: 'All Requests',
        img: 'assets/screens/frontdoor-requests.png',
        calloutTitle: 'Single transparent intake channel',
        calloutText: 'Every request has a clear reference ID, owner, and automated Teams updates with decision rationale.'
      },
      {
        label: 'Roadmap Sync',
        img: 'assets/screens/frontdoor-roadmap.png',
        calloutTitle: 'Live Azure DevOps Epic synchronisation',
        calloutText: 'Approved work requests transition cleanly into engineering backlogs without double-keying.'
      }
    ]
  },
  {
    id: 'app-pmo',
    number: '04 / 04',
    tag: 'Delivery Reporting',
    tagClass: 'tag-blue',
    title: 'Project Planner (PMO) App',
    summary: 'Replaced manual monthly slide decks and RAG status chasing with a single delivery reporting tool and live Gantt roadmap.',
    highlights: [
      'Single source of truth for 30+ distributed delivery team members',
      'Synced with Azure DevOps Epics to populate live Gantt views and PMO exports',
      'Automated data quality checks flag stale updates before governance boards'
    ],
    metrics: [
      { value: '80%', label: 'Of monthly PMO reporting automated' },
      { value: '<1 hr', label: 'To push live updates and bug fixes' }
    ],
    stack: ['Power Apps', 'Azure DevOps Epics', 'Power Automate', 'MS Lists'],
    screens: [
      {
        label: 'Live Gantt Roadmap',
        img: 'assets/screens/pmo-roadmap.png',
        calloutTitle: 'Dynamic cross-team dependency view',
        calloutText: 'Filter by delivery team, inspect milestones, and export standardised governance packs in one click.'
      },
      {
        label: 'Monthly Review',
        img: 'assets/screens/pmo-review.png',
        calloutTitle: 'Single source of truth for 30+ people',
        calloutText: 'RAG status narratives and period rollovers replace hours of manual PowerPoint copy-pasting.'
      },
      {
        label: 'Data Quality',
        img: 'assets/screens/pmo-quality.png',
        calloutTitle: 'Built-in portfolio health checks',
        calloutText: 'Automatically flags missing dates, stale updates, or unowned risks before governance boards meet.'
      }
    ]
  }
];

const BLUEPRINT_STAGES = [
  {
    tag: 'Step 01 · Human-Centred Discovery',
    title: 'Co-creating processes before writing a line of code',
    desc: 'Every tool started with interviewing stakeholders, gathering real requirements, outlining and ideating solutions, validating assumptions, and co-creating new processes with the teams who run them.',
    artifacts: [
      { label: 'Research', value: 'Stakeholder interviews & requirements gathering' },
      { label: 'Ideation', value: 'Outlining solutions & validating assumptions early' },
      { label: 'Co-creation', value: 'New operational processes shaped with stakeholders' },
      { label: 'Data Model', value: 'Clean relational schemas & DPIA privacy guardrails' }
    ],
    speed: 'Feeds validated processes and requirements into Step 02'
  },
  {
    tag: 'Step 02 · Ideation & Prototyping',
    title: 'Interactive HTML prototypes in hours',
    desc: 'Using an Office 365 Copilot agent grounded in GOV.UK Design System patterns inside the standard Office suite, we turned co-created process maps into clickable HTML prototypes stakeholders could test the same day.',
    prototypeMockup: true
  },
  {
    tag: 'Step 03 · AI-Assisted Build',
    title: 'From HTML to Power Platform',
    desc: 'Validated HTML prototypes fed into an Office 365 Copilot Power Platform helper agent, generating ready-to-use Canvas YAML, Power Fx formulas, MS Lists setup steps, and Power Automate flows. Because the structure stays modular, every app is also exportable to Next.js or Docker.',
    buildDiagram: true
  },
  {
    tag: 'Step 04 · Alpha & Beta Testing',
    title: 'Feedback loops in hours instead of multiple sprints',
    desc: 'With real users testing live tools in alpha and beta, we gathered stakeholder feedback, rapidly iterated the design, and built new features continuously. Changes that typically take multiple sprints were turned around and re-tested in hours.',
    loopDiagram: true
  }
];

const VIDEO_BEATS = [
  {
    time: '0:00 to 0:12 · BEAT 1',
    label: '1. The Friction',
    title: 'When national services scale, spreadsheets break.',
    text: 'Manual feedback sorting, ad-hoc Teams requests, siloed research lists, and monthly PMO slide decks trap skilled teams in repetitive admin behind procurement and engineering bottlenecks.',
    img: 'assets/screens/voc-feedback.png'
  },
  {
    time: '0:12 to 0:25 · BEAT 2',
    label: '2. The Method',
    title: 'Three sequential steps from process map to production.',
    text: 'Pair human-centred service design with a GDS Prototype Helper Agent and AI-assisted production build, compressing months of operational tool building into weeks.',
    img: 'assets/screens/frontdoor-reporting.png'
  },
  {
    time: '0:25 to 0:55 · BEAT 3',
    label: '3. Four Tools',
    title: 'Four focused product management & reporting tools.',
    text: 'VoC triages 100% of feedback · ReOps scales to 400+ participants with a 45-day cooling-off rule · Front Door cuts sizing workshops by 83% · Project Planner automates 80% of PMO reporting.',
    img: 'assets/screens/pmo-roadmap.png'
  },
  {
    time: '0:55 to 1:10 · BEAT 4',
    label: '4. Deploy Anywhere',
    title: 'Portable across Power Platform, Next.js, and Docker, and ready to connect.',
    text: 'Reproduce these principles in any enterprise environment, extend standalone tools into an interconnected ecosystem, and free teams from spreadsheets for more discerning, complex work.',
    img: 'assets/screens/reops-panel.png'
  },
  {
    time: '1:10 to 1:25 · BEAT 5',
    label: '5. Call to Action',
    title: 'Move from process map to production in weeks, not months.',
    text: 'Designed for humans. Built for intelligence. Talk to the Hippo AI and Service Design team to deploy new operational capabilities inside your environment.',
    img: 'assets/screens/voc-themes.png'
  }
];

/* ==========================================================================
   Init & Event Wiring
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initHeroStage();
  initCapabilitiesMap();
  renderCaseStudies();
  initBlueprint();
  initVideoModal();
  initRevealAndCounters();
});

function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initHeroStage() {
  const stage = document.getElementById('heroStage');
  const buttons = document.querySelectorAll('[data-hero-mode]');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.heroMode;
      stage.dataset.mode = mode;
      buttons.forEach((b) => {
        const active = b.dataset.heroMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    });
  });

  document.querySelectorAll('[data-jump]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.jump.replace('#', '');
      if (window.selectShowcaseApp) window.selectShowcaseApp(id);
      const target = document.getElementById('case-studies');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initCapabilitiesMap() {
  const svg = document.getElementById('loopSvg');
  if (!svg) return;
  const nodes = document.querySelectorAll('.loop-node');
  const badge = document.getElementById('loopBadge');
  const handoff = document.getElementById('loopHandoff');
  const title = document.getElementById('loopTitle');
  const desc = document.getElementById('loopDesc');
  const statVal = document.getElementById('loopStatValue');
  const statLabel = document.getElementById('loopStatLabel');
  const jumpLink = document.getElementById('loopJumpLink');

  // Toggle between "Built Today: 4 Standalone Tools" and "Next Step: Interconnected Data"
  const modeBtns = document.querySelectorAll('[data-loop-view]');
  const centerKicker = document.getElementById('svgCenterKicker');
  const centerLine1 = document.getElementById('svgCenterLine1');
  const centerLine2 = document.getElementById('svgCenterLine2');
  const topLabel = document.getElementById('svgTopLabel');
  const bottomLabel = document.getElementById('svgBottomLabel');

  let currentView = 'today';
  let viewLockedByUser = false;

  function setLoopView(view) {
    currentView = view;
    svg.dataset.view = view;
    modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.loopView === view));
    if (view === 'future') {
      centerKicker.textContent = 'NEXT EVOLUTION';
      centerLine1.textContent = 'Interconnected';
      centerLine2.textContent = 'Shared Data Loop';
      topLabel.textContent = 'Shared schemas linking VoC Themes to Front Door Briefs';
      bottomLabel.textContent = 'Delivery Milestones informing Research and Feedback';
    } else {
      centerKicker.textContent = 'PRODUCT & PMO';
      centerLine1.textContent = 'Independent';
      centerLine2.textContent = 'Operational Tools';
      topLabel.textContent = 'Four standalone product management & reporting tools';
      bottomLabel.textContent = 'Reproducible blueprint across any enterprise environment';
    }
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      viewLockedByUser = true;
      setLoopView(btn.dataset.loopView);
    });
  });

  setLoopView('today');

  // Autoplay transition between Standalone Today -> Interconnected Next Step
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    setInterval(() => {
      if (!viewLockedByUser) {
        setLoopView(currentView === 'today' ? 'future' : 'today');
      }
    }, 4500);
  }

  const keys = ['voc', 'reops', 'frontdoor', 'pmo'];
  let activeIdx = 0;

  function selectLoop(key) {
    const data = LOOP_DATA[key];
    if (!data) return;
    nodes.forEach((n) => n.classList.toggle('is-active', n.dataset.loop === key));
    badge.textContent = data.badge;
    badge.className = `pill-tag ${data.badgeClass}`;
    handoff.textContent = data.handoff;
    title.textContent = data.title;
    desc.textContent = data.desc;
    statVal.textContent = data.statValue;
    statLabel.textContent = data.statLabel;
    jumpLink.setAttribute('href', '#case-studies');
    jumpLink.dataset.targetApp = `app-${key}`;
    activeIdx = keys.indexOf(key);
  }

  jumpLink.addEventListener('click', (e) => {
    const appId = jumpLink.dataset.targetApp || 'app-voc';
    if (window.selectShowcaseApp) window.selectShowcaseApp(appId);
  });

  nodes.forEach((node) => {
    node.addEventListener('click', () => selectLoop(node.dataset.loop));
  });

  let userInteracted = false;
  nodes.forEach((n) => n.addEventListener('pointerdown', () => { userInteracted = true; }));
  setInterval(() => {
    if (!userInteracted) {
      activeIdx = (activeIdx + 1) % keys.length;
      selectLoop(keys[activeIdx]);
    }
  }, 5500);
}

function renderCaseStudies() {
  // Lightbox elements (shared by both concepts for full-size inspection)
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  let lastLightboxTrigger = null;

  function openLightbox(src, title, desc) {
    if (!lightbox) return;
    lastLightboxTrigger = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc || '';
    lightbox.hidden = false;
    if (closeLightboxBtn) closeLightboxBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
      lastLightboxTrigger.focus();
    }
  }

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const vm = document.getElementById('videoModal');
      if (vm) vm.hidden = true;
      closeLightbox();
    }
  });

  function renderFauxBrowser(url, img, alt, paTitle, cropTop) {
    const paHeader = paTitle
      ? `<div class="faux-pa-header"><span>UK Gov Dept</span><span>${paTitle}</span></div>`
      : '';
    return `
      <div class="faux-browser" style="opacity:1; transform:none;">
        <div class="faux-browser-bar">
          <span class="faux-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="faux-browser-url">${url}</span>
        </div>
        ${paHeader}
        <div class="faux-browser-body ${cropTop ? 'crop-top' : ''}">
          <img src="${img}" alt="${alt}" />
          <div class="voc-pano-replay-wrap" id="vocPanoReplayWrap" hidden>
            <button type="button" class="voc-replay-btn" id="vocPanoReplayBtn">
              <span aria-hidden="true">↻</span> Replay animation
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     CONCEPT A: Apple-Style Horizontal Editorial Carousel (Varied Proportions)
     ======================================================================== */
  const APPLE_CARDS = [
    {
      size: 'wide',
      kind: 'browser',
      url: 'apps.powerapps.com / voice-of-the-customer',
      img: 'assets/screens/pa-voc-themes.png',
      alt: 'Voice of the Customer Power App monthly themes review',
      lead: 'Voice of the Customer App.',
      body: 'Replaced manual monthly spreadsheet compilation across 50+ feedback items with multi-channel intake, Office 365 Copilot signal tagging, and a monthly thematic review inside M365.'
    },
    {
      size: 'square',
      kind: 'diagram',
      img: 'assets/screens/voc-signals-flow.png',
      alt: 'Voice of the Customer signals to decisions workflow',
      lead: 'From raw notes to owned actions.',
      body: 'Unstructured feedback from webinars, service desk tickets, emails, and forms is automatically catalogued as atomic signals and tracked through to product decisions.'
    },
    {
      size: 'wide',
      kind: 'browser',
      url: 'apps.powerapps.com / research-operations / participants',
      paTitle: 'Research Operations | Study Participants',
      cropTop: true,
      img: 'assets/screens/pa-reops-study.png',
      alt: 'Research Operations Power App study participants view',
      lead: 'Research Operations App.',
      body: 'Scaled an informal pool of under 60 contacts to 400+ GDPR-compliant participants across 100+ researchers, with automated consent tracking and a 45-day cooling-off guardrail.'
    },
    {
      size: 'square',
      kind: 'dark',
      tag: 'Measured Impact',
      title: 'Cutting sizing workshops from 3 hours to 30 minutes.',
      text: 'Replacing ad-hoc Teams chats and emails with a structured seven-stage Front Door workflow unified 50+ monthly stakeholder requests.',
      stat: '83%',
      statLabel: 'faster sizing workshops across product and delivery teams',
      lead: 'Service Front Door App.',
      body: 'Gives product owners a single transparent intake channel with upfront Business Analysis alignment and live Azure DevOps Epic sync.'
    },
    {
      size: 'wide',
      kind: 'browser',
      url: 'apps.powerapps.com / service-front-door',
      img: 'assets/screens/pa-fd-signoff.png',
      alt: 'Service Front Door Power App sign off screen',
      lead: 'Clear governance sign-off.',
      body: 'Leaders review strategic alignment, cross-team effort estimates, and linked user research in one screen before approving work onto the roadmap.'
    },
    {
      size: 'wide',
      kind: 'browser',
      url: 'apps.powerapps.com / project-planner / delivery-plan',
      paTitle: 'Project Planner | Monthly Delivery Reporting',
      cropTop: true,
      img: 'assets/screens/pa-pmo-gantt.png',
      alt: 'Project Planner Power App live Gantt delivery plan',
      lead: 'Project Planner App.',
      body: 'Replaced manual monthly PowerPoint chasing with a live multi-team Gantt delivery plan synced to Azure DevOps, automating 80% of monthly PMO reporting for 30+ staff.'
    }
  ];

  const appleTrack = document.getElementById('appleCarouselTrack');
  if (appleTrack) {
    appleTrack.innerHTML = APPLE_CARDS.map((card, i) => {
      let mediaHtml = '';
      if (card.kind === 'browser') {
        mediaHtml = `
          <div class="apple-media apple-media-mat" data-apple-expand="${i}">
            ${renderFauxBrowser(card.url, card.img, card.alt, card.paTitle, card.cropTop)}
          </div>
        `;
      } else if (card.kind === 'diagram') {
        mediaHtml = `
          <div class="apple-media apple-media-diagram" data-apple-expand="${i}">
            <img src="${card.img}" alt="${card.alt}" />
          </div>
        `;
      } else {
        mediaHtml = `
          <div class="apple-media apple-media-dark">
            <div>
              <span class="pill-tag tag-pink">${card.tag}</span>
              <h3>${card.title}</h3>
              <p>${card.text}</p>
            </div>
            <div class="apple-dark-stat">
              <strong>${card.stat}</strong>
              <span>${card.statLabel}</span>
            </div>
          </div>
        `;
      }

      return `
        <article class="apple-card ${card.size === 'wide' ? 'apple-card-wide' : 'apple-card-square'}">
          ${mediaHtml}
          <p class="apple-caption"><strong>${card.lead}</strong> ${card.body}</p>
        </article>
      `;
    }).join('');

    appleTrack.querySelectorAll('[data-apple-expand]').forEach((el) => {
      el.addEventListener('click', () => {
        const card = APPLE_CARDS[Number(el.dataset.appleExpand)];
        if (card && card.img) openLightbox(card.img, card.lead, card.body);
      });
    });

    const prevBtn = document.getElementById('applePrevBtn');
    const nextBtn = document.getElementById('appleNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => appleTrack.scrollBy({ left: -540, behavior: 'smooth' }));
    if (nextBtn) nextBtn.addEventListener('click', () => appleTrack.scrollBy({ left: 540, behavior: 'smooth' }));
  }

  /* ========================================================================
     OPERATIONAL TOOLS SHOWCASE: Feature Bullets + Smooth Auto-Playing Reel
     ======================================================================== */
  const MS_APPS = [
    {
      id: 'app-voc',
      name: 'Voice of the Customer App',
      summary: 'Captures unstructured user feedback from across the department and turns it into monthly thematic reports with owned actions.',
      features: [
        'Multi-channel intake from webinars, service desk tickets, emails, interviews, and Microsoft Forms',
        'Voice of the Customer Power Platform app splits long submissions into tagged atomic signals, while Power Automate emails a confirmation summary',
        'Monthly Themes dashboard lets teams filter by month and review recurring pain points ranked by signal volume',
        'Dedicated Review Theme page captures owned decisions and syncs actions to the PMO tracker and MS Teams via Power Automate'
      ],
      kind: 'voc-panorama',
      frames: [
        {
          duration: 7800,
          stepLabel: '1. Feedback enters Power Platform'
        },
        {
          duration: 8200,
          stepLabel: '2. Power Automate splits into signals'
        },
        {
          duration: 9200,
          stepLabel: '3. Signals build monthly Themes'
        },
        {
          duration: 8800,
          stepLabel: '4. Decisions captured & synced'
        }
      ]
    },
    {
      id: 'app-reops',
      name: 'Research Operations App',
      summary: 'Centralises participant recruitment, GDPR consent, and session booking for a panel of over 400 users.',
      features: [
        'Single searchable participant panel replacing scattered recruitment spreadsheets',
        'Automated GDPR consent requests and self-service booking invites via Power Automate',
        'Live facilitator view tracking invited, consented, booked, and interviewed statuses',
        'Automatic contact spacing so the same users are never asked to take part too often'
      ],
      kind: 'product-reel',
      frames: [
        {
          stepLabel: '1. Active studies',
          kind: 'browser',
          url: 'apps.powerapps.com / research-operations / studies',
          paTitle: 'Research Operations | Studies',
          cropClass: 'crop-top',
          img: 'assets/screens/pa-reops-studies.png',
          alt: 'Research Operations Power App studies view'
        },
        {
          stepLabel: '2. Booked sessions',
          kind: 'browser',
          url: 'apps.powerapps.com / research-operations / sessions',
          paTitle: 'Research Operations | Sessions',
          cropClass: 'crop-top',
          img: 'assets/screens/pa-reops-sessions.png',
          alt: 'Research Operations Power App booked sessions view'
        },
        {
          stepLabel: '3. Study statuses',
          kind: 'browser',
          url: 'apps.powerapps.com / research-operations / participants',
          paTitle: 'Research Operations | Study Participants',
          cropClass: 'crop-top',
          img: 'assets/screens/pa-reops-study.png',
          alt: 'Research Operations Power App study participants view',
          toast: '✓ Consent, bookings & 45-day pool dates synced automatically'
        },
        {
          stepLabel: '4. Automated invite',
          kind: 'reops-email'
        }
      ]
    },
    {
      id: 'app-frontdoor',
      name: 'Service Front Door App',
      summary: 'Replaces ad-hoc Teams messages and emails with a structured seven-stage demand intake, sizing, and sign-off workflow.',
      features: [
        'Consistent Microsoft Forms intake capturing business need and user evidence upfront',
        'Seven-stage workflow guiding every request from triage through sizing, roadmap, and sign-off',
        'Governance decision screen showing strategic alignment, effort points, and linked research together',
        'Post-release evaluation checking delivered work against agreed success measures'
      ],
      stat: '83%',
      statLabel: 'faster sizing workshops, down from 3 hours to 30 minutes',
      kind: 'product-reel',
      frames: [
        {
          stepLabel: '1. Structured intake',
          kind: 'browser',
          url: 'forms.office.com / new-work-request',
          img: 'assets/screens/pa-fd-intake.png',
          alt: 'Service Front Door Microsoft Forms intake'
        },
        {
          stepLabel: '2. Governance sign-off',
          kind: 'browser',
          url: 'apps.powerapps.com / service-front-door / sign-off',
          img: 'assets/screens/pa-fd-signoff.png',
          alt: 'Service Front Door Power App stage 5 sign off'
        },
        {
          stepLabel: '3. Post-release evaluation',
          kind: 'browser',
          url: 'apps.powerapps.com / service-front-door / evaluate',
          img: 'assets/screens/pa-fd-evaluate.png',
          alt: 'Service Front Door Power App stage 7 evaluation',
          toast: '✓ Outcome recorded against agreed success measures'
        }
      ]
    },
    {
      id: 'app-pmo',
      name: 'Project Planner App',
      summary: 'Automates monthly PMO reporting for 30+ staff with a live multi-team delivery plan synced directly to Azure DevOps.',
      features: [
        'Live multi-team Gantt delivery plan replacing manual monthly PowerPoint chasing',
        'Direct Azure DevOps sync pulling milestone dates, dependencies, and RAG statuses automatically',
        'Built-in portfolio data quality checks flagging missing dates or stale updates before boards meet',
        'Standardised monthly governance exports ready for senior leadership review'
      ],
      stat: '80%',
      statLabel: 'of monthly PMO reporting automated across 30+ staff',
      kind: 'product-reel',
      frames: [
        {
          stepLabel: '1. Multi-team Gantt',
          kind: 'browser',
          url: 'apps.powerapps.com / project-planner / delivery-plan',
          paTitle: 'Project Planner | Monthly Delivery Reporting',
          cropClass: 'crop-top',
          img: 'assets/screens/pa-pmo-gantt.png',
          alt: 'Project Planner Power App live Gantt delivery plan'
        },
        {
          stepLabel: '2. Data quality review',
          kind: 'browser',
          url: 'apps.powerapps.com / project-planner / data-quality',
          paTitle: 'Project Planner | Monthly Delivery Reporting',
          cropClass: 'crop-top',
          img: 'assets/screens/pa-pmo-quality.png',
          alt: 'Project Planner Power App data quality view',
          toast: '✓ Azure DevOps RAG statuses & issues synced for monthly review'
        }
      ]
    }
  ];

  const msAppTabs = document.getElementById('msAppTabs');
  const msAccordion = document.getElementById('msAccordion');
  const msStage = document.getElementById('msVisualStage');

  let activeMsAppIdx = 0;
  let msJourneyTimers = [];
  let msInView = false;
  let msStartPlayback = null;
  let msPausePlayback = null;

  function clearMsJourneyTimers() {
    msJourneyTimers.forEach((t) => clearTimeout(t));
    msJourneyTimers = [];
  }

  function buildFrameInnerHtml(fr) {
    if (fr.kind === 'cinematic-title') {
      return `
        <div class="voc-cine-scene voc-cine-title">
          <div class="voc-cine-glow glow-a" aria-hidden="true"></div>
          <div class="voc-cine-glow glow-b" aria-hidden="true"></div>
          <div class="voc-title-inner">
            <span class="voc-title-kicker">${fr.kicker}</span>
            <h4>${fr.headline}</h4>
            <p>${fr.subline}</p>
          </div>
        </div>
      `;
    }
    if (fr.kind === 'voc-flyin') {
      return `
        <div class="voc-cine-scene voc-cine-flyin">
          <div class="voc-cine-label">01 · Unstructured feedback converges</div>
          <div class="voc-fly-canvas">
            <div class="voc-fly-card fly-1"><span>Webinar note</span><strong>"Figures differ from local logs"</strong></div>
            <div class="voc-fly-card fly-2"><span>Service desk</span><strong>"CSV export missing periods"</strong></div>
            <div class="voc-fly-card fly-3"><span>User interview</span><strong>"Manual checks take hours"</strong></div>
            <div class="voc-fly-card fly-4"><span>Forms intake</span><strong>"Repeated 2FA friction"</strong></div>

            <div class="voc-hero-email">
              <div class="voc-pop-bar">
                <span>Partner Email · Incoming</span>
                <span class="voc-pop-pill pill-blue">Raw feedback</span>
              </div>
              <p>"After Tuesday's webinar, three leads flagged that published figures don't match local records and CSV exports take hours..."</p>
            </div>

            <div class="voc-agent-core">
              <span class="voc-agent-ring"></span>
              <small>POWER PLATFORM</small>
              <strong>Voice of the<br/>Customer</strong>
              <em class="voc-pa-chip">Power Automate</em>
            </div>
          </div>
        </div>
      `;
    }
    if (fr.kind === 'voc-split') {
      return `
        <div class="voc-cine-scene voc-cine-split">
          <div class="voc-cine-label">02 · Power Automate splits raw notes into tagged signals</div>
          <div class="voc-split-layout">
            <div class="voc-split-source">
              <small>POWER AUTOMATE</small>
              <strong>Signal Flow</strong>
              <span>10 cloud flows + AI prompts</span>
            </div>
            <div class="voc-split-beams" aria-hidden="true">
              <i></i><i></i><i></i>
            </div>
            <div class="voc-split-cards">
              <div class="voc-sig-card sig-1">
                <span class="voc-sig-tag tag-blue">Data accuracy</span>
                <strong>Published figures differ from local records</strong>
              </div>
              <div class="voc-sig-card sig-2">
                <span class="voc-sig-tag tag-mint">Reporting</span>
                <strong>Need multi-period CSV export filters</strong>
              </div>
              <div class="voc-sig-card sig-3">
                <span class="voc-sig-tag tag-pink">Efficiency</span>
                <strong>Manual row cross-checking taking hours</strong>
              </div>
            </div>
          </div>
          <div class="voc-split-toast">✓ Saved to MS Lists · Power Automate emails confirmation to submitter</div>
        </div>
      `;
    }
    if (fr.kind === 'voc-themes-build') {
      return `
        <div class="voc-cine-scene voc-cine-app">
          <div class="voc-cine-label light">03 · Monthly thematic report builds inside the Power App</div>
          <div class="voc-app-stage-wrap">
            <div class="faux-browser voc-live-mock" style="opacity:1;transform:none;">
              <div class="faux-browser-bar">
                <span class="faux-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="faux-browser-url">apps.powerapps.com / voice-of-the-customer / themes</span>
              </div>
              <div class="voc-pa-top">
                <strong>UK Gov Dept</strong>
                <span>Product Team - Voice of the Customer</span>
                <div class="voc-pa-top-btns"><i>Ask AI</i><i>Admin</i></div>
              </div>
              <div class="voc-pa-body">
                <div class="voc-pa-headrow">
                  <div>
                    <h5>Themes to review</h5>
                    <small>0 of 6 themes have a decision</small>
                  </div>
                  <div class="voc-month-wrap">
                    <span class="voc-month-callout">Filter report by month</span>
                    <div class="voc-month-select">October 2026 <b>▾</b></div>
                    <span class="voc-pa-link">Browse all signals</span>
                  </div>
                </div>
                <div class="voc-theme-rows">
                  <div class="voc-theme-row row-1 is-target">
                    <div>
                      <strong>Published figures do not match local records</strong>
                      <small>Users compare monthly reports with local systems and find differing totals.</small>
                    </div>
                    <span>13 signals · 5 sources</span>
                    <em>NOT REVIEWED</em>
                  </div>
                  <div class="voc-theme-row row-2">
                    <div>
                      <strong>Questions about data definitions and quality</strong>
                      <small>Recurring questions about key measures across webinars and service desk.</small>
                    </div>
                    <span>9 signals · 5 sources</span>
                    <em>NOT REVIEWED</em>
                  </div>
                  <div class="voc-theme-row row-3">
                    <div>
                      <strong>Records missing compared with local systems</strong>
                      <small>Some records submitted locally do not appear in the national report.</small>
                    </div>
                    <span>8 signals · 5 sources</span>
                    <em>NOT REVIEWED</em>
                  </div>
                  <div class="voc-theme-row row-4">
                    <div>
                      <strong>Cross-checking data takes too long</strong>
                      <small>Teams manually copy figures between two systems each month.</small>
                    </div>
                    <span>2 signals · 2 sources</span>
                    <em>NOT REVIEWED</em>
                  </div>
                </div>
                <svg class="voc-mock-cursor cursor-themes" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 2 L4 19 L9 14.5 L12.5 21 L15 19.7 L11.5 13 L18 13 Z" fill="#0c2340" stroke="#ffffff" stroke-width="1.6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (fr.kind === 'voc-review-decision') {
      return `
        <div class="voc-cine-scene voc-cine-app">
          <div class="voc-cine-label light">04 · Review theme detail &amp; capture owned decision</div>
          <div class="voc-app-stage-wrap">
            <div class="faux-browser voc-live-mock" style="opacity:1;transform:none;">
              <div class="faux-browser-bar">
                <span class="faux-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="faux-browser-url">apps.powerapps.com / voice-of-the-customer / review-theme</span>
              </div>
              <div class="voc-pa-top">
                <strong>UK Gov Dept</strong>
                <span>Product Team - Voice of the Customer</span>
                <div class="voc-pa-top-btns"><i>Ask AI</i><i>Admin</i></div>
              </div>
              <div class="voc-pa-body">
                <span class="voc-pa-back">&lt; Back to themes · October 2026</span>
                <h5 class="voc-rev-title">Published figures do not match local records</h5>
                <div class="voc-rev-grid">
                  <div class="voc-rev-col">
                    <span class="voc-rev-kicker">Underlying signals (13 from 5 sources)</span>
                    <div class="voc-rev-sig"><strong>Webinar · Oct 14</strong><span>"Published totals differ from our local export every month."</span></div>
                    <div class="voc-rev-sig"><strong>Service desk · #4821</strong><span>"Partner raised discrepancy between national and local counts."</span></div>
                    <div class="voc-rev-sig"><strong>Partner email · Oct 18</strong><span>"Without an explanation, users stop trusting the report."</span></div>
                  </div>
                  <div class="voc-rev-col voc-rev-form">
                    <span class="voc-rev-kicker">Record decision &amp; action</span>
                    <div class="voc-rev-field"><label>Decision</label><div>Action required <b>▾</b></div></div>
                    <div class="voc-rev-field"><label>Agreed action</label><div>Standardise cross-reference guidance</div></div>
                    <div class="voc-rev-field"><label>Action owner</label><div>Product Lead <b>▾</b></div></div>
                    <div class="voc-rev-save-row">
                      <span class="voc-rev-btn">Save decision</span>
                      <span class="voc-rev-synced">${MS_ICONS.powerAutomate} Synced via Power Automate to PMO &amp; Teams</span>
                    </div>
                  </div>
                </div>
                <svg class="voc-mock-cursor cursor-save" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 2 L4 19 L9 14.5 L12.5 21 L15 19.7 L11.5 13 L18 13 Z" fill="#0c2340" stroke="#ffffff" stroke-width="1.6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (fr.kind === 'diagram') {
      return `
        <div class="ms-diagram-frame">
          <img src="${fr.img}" alt="${fr.alt}" />
        </div>
      `;
    }
    if (fr.kind === 'voc-email') {
      return `
        <div class="ms-email-frame">
          <div class="voc-confirm-email" style="opacity:1;transform:none;">
            <div class="reops-email-top">
              <span>Voice of the Customer · Confirmation</span>
              <span class="reops-email-badge">✓ 3 Signals Created</span>
            </div>
            <div class="reops-email-meta">
              <div><strong>To:</strong> Policy &amp; Service Desk Submitter</div>
              <div><strong>Subject:</strong> Your feedback has been processed into 3 atomic signals</div>
            </div>
            <div class="reops-email-body">
              <p>Copilot has broken your submission into structured signals for this month's thematic review:</p>
              <div class="confirm-signals-list">
                <div class="confirm-signal-row" style="opacity:1;transform:none;">
                  <span><strong>Signal #1:</strong> Delayed record sync affecting weekly figures</span>
                  <span class="confirm-signal-tag">Data accuracy</span>
                </div>
                <div class="confirm-signal-row" style="opacity:1;transform:none;">
                  <span><strong>Signal #2:</strong> Need for multi-period CSV export filters</span>
                  <span class="confirm-signal-tag">Reporting</span>
                </div>
                <div class="confirm-signal-row" style="opacity:1;transform:none;">
                  <span><strong>Signal #3:</strong> Repeated 2FA friction across partner sites</span>
                  <span class="confirm-signal-tag">Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (fr.kind === 'reops-email') {
      return `
        <div class="ms-email-frame">
          <div class="reops-email-mock" style="opacity:1;transform:none;">
            <div class="reops-email-top">
              <span>Automated Research Invitation · Outlook</span>
              <span class="reops-email-badge">Sent via Power Automate</span>
            </div>
            <div class="reops-email-meta">
              <div><strong>To:</strong> Sarah Jenkins (Eligible, outside 45-day cooldown)</div>
              <div><strong>Subject:</strong> Invitation: 30-minute user research session</div>
            </div>
            <div class="reops-email-body">
              <p>Hello Sarah,</p>
              <p>We are running short usability sessions on our daily service dashboard and would value your feedback. Please confirm consent and choose a time slot that suits your diary:</p>
              <span class="reops-email-cta">Confirm consent &amp; pick a time slot</span>
              <div class="reops-email-note">Booked slots sync automatically to Teams, Outlook, and the 45-day cooling-off timer.</div>
            </div>
          </div>
        </div>
      `;
    }

    const paHeader = fr.paTitle
      ? `<div class="faux-pa-header"><span>UK Gov Dept</span><span>${fr.paTitle}</span></div>`
      : '';
    const toastHtml = fr.toast ? `<div class="ms-journey-toast">${fr.toast}</div>` : '';
    return `
      <div class="faux-browser" style="opacity:1; transform:none;">
        <div class="faux-browser-bar">
          <span class="faux-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="faux-browser-url">${fr.url}</span>
        </div>
        ${paHeader}
        <div class="faux-browser-body ${fr.cropClass || ''}">
          <img src="${fr.img}" alt="${fr.alt}" class="ms-reel-img" />
          ${toastHtml}
          <div class="voc-pano-replay-wrap" id="vocPanoReplayWrap" hidden>
            <button type="button" class="voc-replay-btn" id="vocPanoReplayBtn">
              <span aria-hidden="true">↻</span> Replay animation
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const MS_ICONS = {
    powerApps: `<svg class="ms-brand-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L2 12l10 10 10-10L12 2z" fill="#742774"/><path d="M13.5 5.5L7 12l6.5 6.5L20 12l-6.5-6.5z" fill="#b443b4"/><path d="M15 8.5L11.5 12 15 15.5 18.5 12 15 8.5z" fill="#e88ae8"/></svg>`,
    powerAutomate: `<svg class="ms-brand-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h11l7 8-7 8H3l7-8-7-8z" fill="#0066ff"/><path d="M7.5 8h8l4.5 4-4.5 4h-8l4.5-4-4.5-4z" fill="#52b2ff"/></svg>`,
    copilotStudio: `<svg class="ms-brand-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="9" height="14" rx="4.5" fill="#0078d4"/><rect x="12" y="5" width="9" height="14" rx="4.5" fill="#28c7b7" opacity="0.92"/><circle cx="12" cy="12" r="3" fill="#ffffff" opacity="0.9"/></svg>`,
    msLists: `<svg class="ms-brand-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="4.5" rx="1.5" fill="#c239b3"/><rect x="3" y="9.8" width="18" height="4.5" rx="1.5" fill="#e3008c"/><rect x="3" y="15.6" width="18" height="4.5" rx="1.5" fill="#ff8c00"/></svg>`
  };

  const PANORAMA_CONFIGS = {
    'app-voc': {
      srText: 'Animated end-to-end feedback loop for the Voice of the Customer Power Platform app in four stages: Stage 1 Capture User Feedback: A service user reports that published figures do not match local records, multi-period CSV exports are missing, and manual row cross-checking takes hours. Stage 2 Process Signals: The Voice of the Customer Power Platform app splits feedback into tagged atomic signals across Data accuracy, Reporting, and Efficiency, logging 32 signals from 5 sources over the month. Stage 3 Monthly Thematic Report: Signals roll up into the monthly Themes to review Power App filtered by month, ranked by signal volume and source. Stage 4 Owned Decisions: Product teams open a theme, review underlying signals, type an agreed action, select Product Lead as owner, and save the decision to sync via Power Automate to the PMO tracker and Microsoft Teams.',
      ariaLabel: 'Voice of the Customer stages',
      mainTitle: 'Voice of the Customer: End-to-End Feedback Loop',
      steps: ['Capture User Feedback', 'Process Signals', 'Monthly Thematic Report', 'Owned Decisions'],
      userRole: 'Service User',
      userQuote: '"Published figures don\'t match local records, multi-period CSV exports are missing, and manual row cross-checking takes hours."',
      hubTitle: 'Voice of the<br/>Customer',
      signalKicker: 'Fractured into atomic signals',
      extraTop: [
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Data accuracy', text: 'Totals differ from local export · Webinar' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Reporting', text: 'CSV filter missing multi-period · Ticket #4812' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Access', text: '2FA friction for new starters · Support' },
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Completeness', text: 'Local rows missing in national report · Return' }
      ],
      coreSignals: [
        { tagClass: 'tag-blue', tag: 'Data accuracy', text: 'Published figures differ from local records' },
        { tagClass: 'tag-mint', tag: 'Reporting', text: 'Need multi-period CSV export filters' },
        { tagClass: 'tag-pink', tag: 'Efficiency', text: 'Manual row cross-checking taking hours' }
      ],
      extraBottom: [
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Definitions', text: 'Measure wording unclear · Webinar Q&amp;A' },
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Data accuracy', text: 'Weekly sync lag across regions · Service desk' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Reporting', text: 'One-page summary requested for leaders · Email' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Completeness', text: 'Late partner feed not flagged · Local log' }
      ],
      crowdCount: '32 signals logged from 5 sources this month',
      prelabel: 'October 2026 · Monthly Thematic Report',
      stage3: {
        url: 'apps.powerapps.com / voice-of-the-customer / themes',
        appBar: 'Product Team - Voice of the Customer',
        topBtns: ['Ask AI', 'Admin'],
        heading: 'Themes to review',
        subheading: '0 of 6 themes have a decision',
        filter: 'October 2026',
        rows: [
          { title: 'Published figures do not match local records', sub: 'Monthly totals differ from local partner systems.', meta: '13 signals · 5 sources', badge: 'NOT REVIEWED' },
          { title: 'Questions about data definitions and quality', sub: 'Recurring measure questions across webinars.', meta: '9 signals · 5 sources', badge: 'NOT REVIEWED' },
          { title: 'Records missing compared with local systems', sub: 'Local submissions absent from national report.', meta: '8 signals · 5 sources', badge: 'NOT REVIEWED' }
        ]
      },
      stage4: {
        url: 'apps.powerapps.com / voice-of-the-customer / review-theme',
        appBar: 'Product Team - Voice of the Customer',
        topBtns: ['Ask AI', 'Admin'],
        backLink: '&lt; Back to themes · October 2026',
        title: 'Published figures do not match local records',
        leftKicker: 'Underlying signals (13)',
        leftCards: [
          { head: 'Webinar · Oct 14', body: '"Published totals differ from local export."' },
          { head: 'Service desk · #4821', body: '"Discrepancy between national and local counts."' }
        ],
        rightKicker: 'Record decision &amp; action',
        field1Label: 'Decision',
        field1Val: 'Action required',
        field2Label: 'Agreed action',
        field2Val: 'Standardise cross-reference guidance',
        field3Label: 'Owner',
        field3Val: 'Product Lead',
        dropdownOpts: ['Service Manager', 'Product Lead', 'Delivery Lead'],
        saveBtn: 'Save decision',
        syncText: 'Synced via Power Automate to PMO &amp; Teams'
      }
    },
    'app-reops': {
      srText: 'Animated end-to-end recruitment loop for the Research Operations Power Platform app in four stages: Stage 1 Request Research: A user researcher requests 8 service leads for next week\'s usability study with GDPR consent confirmed and without inviting people who took part recently. Stage 2 Match Eligible Panel: The Research Operations Power Platform app filters 400+ panel members by role, GDPR consent, and recent participation. Stage 3 Active Studies: Studies appear in the Research Operations Power App showing booked and invited participant counts. Stage 4 Book & Sync Consent: Facilitators confirm a booked slot, record session notes, assign User Researcher as facilitator, and sync Outlook and Teams via Power Automate.',
      ariaLabel: 'Research Operations stages',
      mainTitle: 'Research Operations: End-to-End Recruitment Loop',
      steps: ['Request Research', 'Match Eligible Panel', 'Active Studies', 'Book &amp; Sync Consent'],
      userRole: 'User Researcher',
      userQuote: '"We need 8 service leads for next week\'s usability study, with GDPR consent confirmed and without inviting people who took part recently."',
      hubTitle: 'Research<br/>Operations',
      signalKicker: 'Matched eligible panel',
      extraTop: [
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Eligible', text: 'Claire Evans · Regional Lead · Not contacted recently' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Consented', text: 'Tom Hughes · Policy Advisor · GDPR signed' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Available', text: 'Amira Khan · Service Admin · Ready to invite' },
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Eligible', text: 'Ben Morris · Reporting Lead · Eligible for study' }
      ],
      coreSignals: [
        { tagClass: 'tag-blue', tag: 'Eligible', text: 'Sarah Jenkins · Service Lead · Eligible to invite' },
        { tagClass: 'tag-mint', tag: 'Consented', text: 'David Patel · Data Manager · GDPR signed' },
        { tagClass: 'tag-pink', tag: 'Available', text: 'Priya Nair · Ops Lead · Available next week' }
      ],
      extraBottom: [
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Consented', text: 'Rachel Green · Local Lead · GDPR signed' },
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Eligible', text: 'James Wright · Data Officer · Eligible to invite' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Available', text: 'Hannah Lee · Delivery Support · Ready to invite' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Consented', text: 'Owen Brooks · Ops Manager · GDPR signed' }
      ],
      crowdCount: '400+ panel members filtered by role and consent',
      prelabel: 'October 2026 · Active Studies',
      stage3: {
        url: 'apps.powerapps.com / research-operations / studies',
        appBar: 'User Research - Research Operations',
        topBtns: ['Panel', 'Admin'],
        heading: 'Active studies',
        subheading: '3 studies recruiting this month',
        filter: 'October 2026',
        rows: [
          { title: 'Daily dashboard usability round 4', sub: 'Testing new CSV export filters with regional leads.', meta: '8 booked · 12 invited', badge: 'RECRUITING' },
          { title: 'Onboarding &amp; 2FA discovery interviews', sub: 'Exploring sign-in friction for new partner starters.', meta: '6 booked · 9 invited', badge: 'IN PROGRESS' },
          { title: 'Quarterly reporting terminology check', sub: 'Validating plain-English labels across monthly views.', meta: '5 booked · 8 invited', badge: 'SCHEDULED' }
        ]
      },
      stage4: {
        url: 'apps.powerapps.com / research-operations / participants',
        appBar: 'User Research - Research Operations',
        topBtns: ['Panel', 'Admin'],
        backLink: '&lt; Back to studies · October 2026',
        title: 'Daily dashboard usability round 4',
        leftKicker: 'Booked participants (8)',
        leftCards: [
          { head: 'Sarah Jenkins · Tue 10:00', body: '"GDPR consent signed · Teams link sent."' },
          { head: 'David Patel · Wed 14:30', body: '"Self-service slot confirmed · Diary updated."' }
        ],
        rightKicker: 'Confirm session &amp; booking',
        field1Label: 'Consent status',
        field1Val: 'GDPR signed',
        field2Label: 'Session note',
        field2Val: 'Confirm 30-min Teams usability slot',
        field3Label: 'Facilitator',
        field3Val: 'User Researcher',
        dropdownOpts: ['Lead Researcher', 'User Researcher', 'Service Designer'],
        saveBtn: 'Confirm booking',
        syncText: 'Synced via Power Automate to Outlook &amp; Teams'
      }
    },
    'app-frontdoor': {
      srText: 'Animated end-to-end demand intake loop for the Service Front Door Power Platform app in four stages: Stage 1 Submit Work Request: A policy lead requests multi-period CSV exports before autumn returns so staff stop manually combining monthly spreadsheets. Stage 2 Triage & Size: The Service Front Door Power Platform app scores strategic fit, effort size, and linked user evidence across 24 active requests. Stage 3 Prioritised Roadmap: Requests appear in the Service Front Door Power App with sizing and Now, Next, Later status. Stage 4 Governance Sign-Off: Governance leads review evidence and sizing, enter a success measure, select Service Owner as approver, and approve the request to sync to the backlog and Teams via Power Automate.',
      ariaLabel: 'Service Front Door stages',
      mainTitle: 'Service Front Door: End-to-End Intake to Sign-Off',
      steps: ['Submit Work Request', 'Triage &amp; Size', 'Prioritised Roadmap', 'Governance Sign-Off'],
      userRole: 'Policy Lead',
      userQuote: '"Regional teams need multi-period CSV exports before autumn returns so staff stop manually combining monthly spreadsheets."',
      hubTitle: 'Service<br/>Front Door',
      signalKicker: 'Triaged &amp; sized requests',
      extraTop: [
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Strategic fit', text: 'Statutory data quality check · High priority' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Effort size', text: 'Partner API refresh · Size L · 4 sprints' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Evidence', text: '9 Voice of the Customer signals linked' },
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Strategic fit', text: 'Automated return reminder · Medium fit' }
      ],
      coreSignals: [
        { tagClass: 'tag-blue', tag: 'Strategic fit', text: 'High alignment · Statutory reporting priority' },
        { tagClass: 'tag-mint', tag: 'Effort size', text: 'Medium (M) · 2 sprints · No external spend' },
        { tagClass: 'tag-pink', tag: 'Evidence', text: '13 linked Voice of the Customer signals' }
      ],
      extraBottom: [
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Effort size', text: '2FA guidance update · Size S · 1 sprint' },
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Strategic fit', text: 'Regional variance alert · High priority' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Evidence', text: 'Usability round 4 findings attached' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'Effort size', text: 'Admin role audit trail · Size S · 1 sprint' }
      ],
      crowdCount: '83% faster sizing workshops across 24 active requests',
      prelabel: 'Q3 2026 · Prioritised Roadmap',
      stage3: {
        url: 'apps.powerapps.com / service-front-door / roadmap',
        appBar: 'Product Team - Service Front Door',
        topBtns: ['Intake', 'Admin'],
        heading: 'Requests to review',
        subheading: '1 of 6 requests awaiting sign-off',
        filter: 'Q3 2026',
        rows: [
          { title: 'Multi-period CSV export filters', sub: 'Allow users to export full term ranges in one click.', meta: 'Size M · Now', badge: 'SIGN-OFF' },
          { title: 'Automated local vs national variance alert', sub: 'Flag mismatched totals before monthly publication.', meta: 'Size L · Next', badge: 'SIZING' },
          { title: 'Streamlined partner onboarding flow', sub: 'Reduce 2FA setup steps for new regional staff.', meta: 'Size S · Later', badge: 'TRIAGED' }
        ]
      },
      stage4: {
        url: 'apps.powerapps.com / service-front-door / sign-off',
        appBar: 'Product Team - Service Front Door',
        topBtns: ['Intake', 'Admin'],
        backLink: '&lt; Back to roadmap · Stage 5 of 7',
        title: 'Multi-period CSV export filters',
        leftKicker: 'Evidence &amp; sizing summary',
        leftCards: [
          { head: 'Effort &amp; value · Size M', body: '"Saves 6 hrs/month per regional team."' },
          { head: 'Linked research · 13 signals', body: '"Validated across 5 feedback channels."' }
        ],
        rightKicker: 'Record governance sign-off',
        field1Label: 'Decision',
        field1Val: 'Approved for build',
        field2Label: 'Success measure',
        field2Val: 'Cut manual CSV prep time by 75%',
        field3Label: 'Approver',
        field3Val: 'Service Owner',
        dropdownOpts: ['Delivery Manager', 'Service Owner', 'Product Lead'],
        saveBtn: 'Approve request',
        syncText: 'Synced via Power Automate to Backlog &amp; Teams'
      }
    },
    'app-pmo': {
      srText: 'Animated end-to-end monthly delivery reporting loop for the Project Planner Power Platform app in four stages: Stage 1 Sync Azure DevOps: A delivery manager notes that four delivery squads have updated their Azure DevOps epics and milestones ahead of Thursday\'s senior governance board. Stage 2 Check Data Quality: The Project Planner Power Platform app pulls milestone dates, dependencies, and RAG statuses while flagging missing dates before boards meet. Stage 3 Live Delivery Plan: Milestones appear in the Project Planner Power App with completion and RAG status across squads. Stage 4 Publish Governance: PMO leads verify data quality, type an executive summary, select PMO Lead as reviewer, and publish the monthly board pack via Power Automate.',
      ariaLabel: 'Project Planner stages',
      mainTitle: 'Project Planner: End-to-End Monthly Delivery Loop',
      steps: ['Sync Azure DevOps', 'Check Data Quality', 'Live Delivery Plan', 'Publish Governance'],
      userRole: 'Delivery Manager',
      userQuote: '"Four delivery squads have updated their Azure DevOps epics and milestones ahead of Thursday\'s senior governance board."',
      hubTitle: 'Project<br/>Planner',
      signalKicker: 'Synced milestones &amp; checks',
      extraTop: [
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'On track', text: 'Partner API v2 · Platform Squad · 70% done' },
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Dependency', text: 'Security sign-off linked to Access Squad' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Data check', text: 'Stale RAG status flagged on 1 epic' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'On track', text: 'Autumn guidance deck · Policy Squad · 90%' }
      ],
      coreSignals: [
        { tagClass: 'tag-mint', tag: 'On track', text: 'CSV export epic · Target 28 Oct · 85% complete' },
        { tagClass: 'tag-blue', tag: 'Dependency', text: 'API schema sign-off · Linked to Data Squad' },
        { tagClass: 'tag-pink', tag: 'Data check', text: '1 missing milestone date flagged before board' }
      ],
      extraBottom: [
        { wb: 'wb-blue', tagClass: 'tag-blue', tag: 'Dependency', text: 'Accessibility audit booked · Core Squad' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'On track', text: 'Monthly return pipeline · Data Squad · 95%' },
        { wb: 'wb-pink', tagClass: 'tag-pink', tag: 'Data check', text: 'All 4 squad owners verified for Oct board' },
        { wb: 'wb-mint', tagClass: 'tag-mint', tag: 'On track', text: 'Service desk triage sync · Ops Squad · 80%' }
      ],
      crowdCount: '80% of monthly PMO reporting automated across 30+ staff',
      prelabel: 'October 2026 · Live Delivery Plan',
      stage3: {
        url: 'apps.powerapps.com / project-planner / delivery-plan',
        appBar: 'PMO - Project Planner',
        topBtns: ['Quality', 'Export'],
        heading: 'Delivery milestones',
        subheading: '4 squads synced from Azure DevOps',
        filter: 'October 2026',
        rows: [
          { title: 'Multi-period CSV export release', sub: 'Core Reporting Squad · 12 work items synced.', meta: 'Oct 28 · 85%', badge: 'ON TRACK' },
          { title: 'Partner 2FA onboarding refresh', sub: 'Access Squad · Security review scheduled.', meta: 'Nov 12 · 60%', badge: 'AT RISK' },
          { title: 'National data reconciliation API', sub: 'Platform Squad · Schema locked with partners.', meta: 'Nov 30 · 40%', badge: 'ON TRACK' }
        ]
      },
      stage4: {
        url: 'apps.powerapps.com / project-planner / governance',
        appBar: 'PMO - Project Planner',
        topBtns: ['Quality', 'Export'],
        backLink: '&lt; Back to delivery plan · October 2026',
        title: 'Multi-period CSV export release',
        leftKicker: 'Azure DevOps sync &amp; checks',
        leftCards: [
          { head: 'RAG status · Green', body: '"10 of 12 stories complete · No blockers."' },
          { head: 'Data quality · Passed', body: '"Dates, owner, and dependencies verified."' }
        ],
        rightKicker: 'Confirm monthly board pack',
        field1Label: 'Board status',
        field1Val: 'Ready for board',
        field2Label: 'Executive summary',
        field2Val: 'On track for 28 Oct production release',
        field3Label: 'Reviewer',
        field3Val: 'PMO Lead',
        dropdownOpts: ['Portfolio Lead', 'PMO Lead', 'Service Owner'],
        saveBtn: 'Publish report',
        syncText: 'Synced via Power Automate to PMO &amp; Teams'
      }
    }
  };

  function buildVocPanoramaHtml(appId) {
    const cfg = PANORAMA_CONFIGS[appId] || PANORAMA_CONFIGS['app-voc'];
    const s3 = cfg.stage3;
    const s4 = cfg.stage4;
    const renderExtra = (items) => items.map((it) => `<div class="voc-sig-card voc-extra-sig ${it.wb}" aria-hidden="true"><span class="voc-sig-tag ${it.tagClass}">${it.tag}</span><strong>${it.text}</strong></div>`).join('');
    const renderCore = (items) => items.map((it, i) => `<div class="voc-sig-card voc-fracture-card sig-${i + 1}"><span class="voc-sig-tag ${it.tagClass}">${it.tag}</span><strong>${it.text}</strong></div>`).join('');
    const renderRows = (rows) => rows.map((r, i) => `
                  <div class="voc-theme-row row-${i + 1} ${i === 0 ? 'is-target' : ''}">
                    <div>
                      <strong>${r.title}</strong>
                      <small>${r.sub}</small>
                    </div>
                    <span>${r.meta}</span>
                    <em>${r.badge}</em>
                  </div>`).join('');
    const renderLeftCards = (cards) => cards.map((c) => `<div class="voc-rev-sig"><strong>${c.head}</strong><span>${c.body}</span></div>`).join('');
    const renderDropdown = (opts, picked) => opts.map((opt) => `<div${opt === picked ? ' class="is-pick"' : ''}>${opt}</div>`).join('');

    return `
      <div class="voc-pano-viewport" data-stop="0">
        <p class="sr-only">${cfg.srText}</p>
        <div class="voc-pano-title-intro" aria-hidden="true">
          <div class="pd-title-card">
            <span class="pd-title-kicker">Voice of the Customer App</span>
            <h4>Turn raw user feedback into<br/><strong>owned decisions.</strong></h4>
            <p>From unstructured comments to monthly themes and tracked actions.</p>
          </div>
        </div>
        <div class="voc-pano-stepper" id="vocPanoStepper" role="tablist" aria-label="${cfg.ariaLabel}">
          <div class="voc-pano-main-title">${cfg.mainTitle}</div>
          <div class="voc-pano-step-row">
            <button type="button" class="voc-ov-step is-overview" data-seek-pct="0.12"><span>01</span><strong>${cfg.steps[0]}</strong></button>
            <svg class="voc-ov-arrow" viewBox="0 0 28 14" aria-hidden="true"><path d="M1 7h23m-5-5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <button type="button" class="voc-ov-step is-overview" data-seek-pct="0.29"><span>02</span><strong>${cfg.steps[1]}</strong></button>
            <svg class="voc-ov-arrow" viewBox="0 0 28 14" aria-hidden="true"><path d="M1 7h23m-5-5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <button type="button" class="voc-ov-step is-overview" data-seek-pct="0.54"><span>03</span><strong>${cfg.steps[2]}</strong></button>
            <svg class="voc-ov-arrow" viewBox="0 0 28 14" aria-hidden="true"><path d="M1 7h23m-5-5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <button type="button" class="voc-ov-step is-overview" data-seek-pct="0.77"><span>04</span><strong>${cfg.steps[3]}</strong></button>
          </div>
        </div>
        <div class="voc-pano-track" id="vocPanoTrack" aria-hidden="true">
          <!-- Four gap-only connector lines that stop cleanly at each element's edge (never under content) -->
          <span class="voc-gap-line voc-seg-1" aria-hidden="true"></span>
          <span class="voc-gap-line voc-seg-2" aria-hidden="true"></span>
          <span class="voc-gap-line voc-seg-3" aria-hidden="true"></span>
          <span class="voc-gap-line voc-seg-4" aria-hidden="true"></span>
          <div class="voc-diode-layer" aria-hidden="true">
            <span class="voc-diode diode-source"></span>
            <span class="voc-diode diode-split-1"></span>
            <span class="voc-diode diode-split-2"></span>
            <span class="voc-diode diode-split-3"></span>
            <span class="voc-diode diode-action"></span>
          </div>

          <!-- ZONE 0: User Icon + Speech Bubble -> Flows Straight Into Power Platform -->
          <div class="voc-pano-zone zone-user">
            <div class="voc-user-quote">
              <div class="voc-user-avatar" aria-label="${cfg.userRole}">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" fill="currentColor" />
                  <path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" fill="currentColor" />
                </svg>
              </div>
              <div class="voc-user-bubble">
                <span>${cfg.userRole}</span>
                <strong>${cfg.userQuote}</strong>
              </div>
            </div>
          </div>

          <!-- PERSISTENT POWER PLATFORM HUB (stays visible, never fades out) -->
          <div class="voc-pano-hub">
            <span class="voc-agent-ring"></span>
            <div class="voc-hub-icons" aria-label="Microsoft Power Apps, Copilot Studio, and Power Automate">
              ${MS_ICONS.powerApps}
              ${MS_ICONS.copilotStudio}
              ${MS_ICONS.powerAutomate}
            </div>
            <small>POWER PLATFORM</small>
            <strong>${cfg.hubTitle}</strong>
          </div>

          <!-- ZONE 2: Processed Items Appear Cleanly Out of the Power Platform Circle -->
          <div class="voc-pano-zone zone-signals">
              <span class="voc-zone-kicker">${cfg.signalKicker}</span>
              <div class="voc-signal-cluster">
                <div class="voc-signal-column">
                  ${renderExtra(cfg.extraTop)}
                  ${renderCore(cfg.coreSignals)}
                  ${renderExtra(cfg.extraBottom)}
                </div>
              </div>
              <div class="voc-crowd-count" aria-hidden="true">${cfg.crowdCount}</div>
          </div>

          <!-- ZONE 3: Summary Rectangles Materialise First -> Power App Interface Appears Around Them -->
          <div class="voc-pano-zone zone-themes">
            <div class="voc-themes-prelabel" aria-hidden="true">
              <span>${cfg.prelabel}</span>
            </div>
            <div class="faux-browser voc-live-mock voc-themes-shell" style="opacity:1;transform:none;">
              <div class="faux-browser-bar voc-ui-chrome">
                <span class="faux-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="faux-browser-url">${s3.url}</span>
              </div>
              <div class="voc-pa-top voc-ui-chrome">
                <strong>UK Gov Dept</strong>
                <span>${s3.appBar}</span>
                <div class="voc-pa-top-btns"><i>${s3.topBtns[0]}</i><i>${s3.topBtns[1]}</i></div>
              </div>
              <div class="voc-pa-body voc-themes-body">
                <div class="voc-pa-headrow voc-ui-chrome">
                  <div>
                    <h5>${s3.heading}</h5>
                    <small>${s3.subheading}</small>
                  </div>
                  <div class="voc-month-wrap">
                    <div class="voc-month-select">${s3.filter} <b>▾</b></div>
                  </div>
                </div>
                <div class="voc-theme-rows">
                  ${renderRows(s3.rows)}
                </div>
                <svg class="voc-mock-cursor cursor-themes" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 2 L4 19 L9 14.5 L12.5 21 L15 19.7 L11.5 13 L18 13 Z" fill="#0c2340" stroke="#ffffff" stroke-width="1.6" />
                </svg>
              </div>
            </div>
          </div>

          <!-- ZONE 4: Detail Screen & Action Capture -->
          <div class="voc-pano-zone zone-decision">
            <div class="faux-browser voc-live-mock" style="opacity:1;transform:none;">
              <div class="faux-browser-bar">
                <span class="faux-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="faux-browser-url">${s4.url}</span>
              </div>
              <div class="voc-pa-top">
                <strong>UK Gov Dept</strong>
                <span>${s4.appBar}</span>
                <div class="voc-pa-top-btns"><i>${s4.topBtns[0]}</i><i>${s4.topBtns[1]}</i></div>
              </div>
              <div class="voc-pa-body">
                <span class="voc-pa-back">${s4.backLink}</span>
                <h5 class="voc-rev-title">${s4.title}</h5>
                <div class="voc-rev-grid">
                  <div class="voc-rev-col">
                    <span class="voc-rev-kicker">${s4.leftKicker}</span>
                    ${renderLeftCards(s4.leftCards)}
                  </div>
                  <div class="voc-rev-col voc-rev-form">
                    <span class="voc-rev-kicker">${s4.rightKicker}</span>
                    <div class="voc-rev-field"><label>${s4.field1Label}</label><div class="voc-pop-val val-dec"><span>${s4.field1Val}</span> <b>▾</b></div></div>
                    <div class="voc-rev-field"><label>${s4.field2Label}</label><div class="voc-type-box"><span class="voc-type-text">${s4.field2Val}</span></div></div>
                    <div class="voc-rev-field voc-owner-field">
                      <label>${s4.field3Label}</label>
                      <div class="voc-pop-val val-own"><span>${s4.field3Val}</span> <b>▾</b></div>
                      <div class="voc-owner-menu" aria-hidden="true">
                        ${renderDropdown(s4.dropdownOpts, s4.field3Val)}
                      </div>
                    </div>
                    <div class="voc-rev-save-row">
                      <span class="voc-rev-btn">${s4.saveBtn}</span>
                      <span class="voc-rev-synced">${MS_ICONS.powerAutomate} ${s4.syncText}</span>
                    </div>
                  </div>
                </div>
                <svg class="voc-mock-cursor cursor-save" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 2 L4 19 L9 14.5 L12.5 21 L15 19.7 L11.5 13 L18 13 Z" fill="#0c2340" stroke="#ffffff" stroke-width="1.6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div class="voc-pano-replay-wrap" id="vocPanoReplayWrap" hidden>
          <button type="button" class="voc-replay-btn" id="vocPanoReplayBtn">
            <span aria-hidden="true">↻</span> Replay animation
          </button>
        </div>
      </div>
    `;
  }

  const PRODUCT_REELS = {
    'app-reops': {
      srText: 'Product demo of the Research Operations Power App: Managing user research participants. A user researcher needs to recruit 8 people in the next 2 weeks, searches and filters the participant panel, selects and invites matching users, a participant receives the Outlook email and clicks the link to sign the online GDPR consent form and book a session that syncs to Outlook and Microsoft Teams, and the user researcher\'s study dashboard updates automatically.',
      beats: [
        {
          duration: 2900,
          html: `
            <div class="pd-title-card">
              <span class="pd-title-kicker">Research Operations App</span>
              <h4>Managing <strong>user research<br/>participants.</strong></h4>
              <p>Recruitment, consent, and scheduling in one place.</p>
            </div>
          `
        },
        {
          duration: 3400,
          html: `
            <div class="pd-story-persona">
              <div class="pd-story-avatar" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28">
                  <circle cx="12" cy="8" r="4" fill="currentColor" />
                  <path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" fill="currentColor" />
                </svg>
              </div>
              <div class="pd-story-bubble">
                <span>User Researcher</span>
                <strong>"I need to recruit 8 people in the next 2 weeks."</strong>
              </div>
            </div>
          `
        },
        {
          duration: 5600,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 01 · Search, filter &amp; invite from participant panel</span>
              <div class="pd-window zoom-top-left">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / research-operations / panel</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Research Operations · Participant Panel</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>Participant Panel</h5>
                      <small>Searchable participant panel · Filtered to matching users</small>
                    </div>
                    <span class="pd-gds-btn is-pulse">Invite to study (3)</span>
                  </div>
                  <div class="pd-search-mock">
                    <span aria-hidden="true">🔍</span>
                    <span>Filter by role, region, or accessibility need...</span>
                  </div>
                  <div class="pd-filter-bar">
                    <span class="pd-filter-chip chip-a">Role: Service Lead</span>
                    <span class="pd-filter-chip chip-b">Region: North &amp; Midlands</span>
                    <span class="pd-filter-chip">Not contacted recently</span>
                  </div>
                  <div class="pd-panel-table">
                    <div class="pd-panel-row filter-out">
                      <span class="pd-check">✓</span>
                      <strong>Tom Hughes</strong>
                      <span>Policy Advisor · South</span>
                      <span class="pd-badge pd-badge-amber">Other role</span>
                    </div>
                    <div class="pd-panel-row pick-1">
                      <span class="pd-check">✓</span>
                      <strong>Sarah Jenkins</strong>
                      <span>Service Lead · North</span>
                      <span class="pd-badge pd-badge-green">Matched</span>
                    </div>
                    <div class="pd-panel-row pick-2">
                      <span class="pd-check">✓</span>
                      <strong>David Patel</strong>
                      <span>Service Lead · Midlands</span>
                      <span class="pd-badge pd-badge-green">Matched</span>
                    </div>
                    <div class="pd-panel-row pick-3">
                      <span class="pd-check">✓</span>
                      <strong>Priya Nair</strong>
                      <span>Service Lead · North</span>
                      <span class="pd-badge pd-badge-green">Matched</span>
                    </div>
                  </div>
                  <div class="pd-toast">${MS_ICONS.powerAutomate} 3 study invitation emails sent via Power Automate</div>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 4800,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 02 · Participant opens invitation email</span>
              <div class="pd-window zoom-center">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>outlook.office.com / inbox / research-invitation</span>
                </div>
                <div class="pd-pa-header">
                  <strong>Outlook</strong>
                  <span>Automated Study Invitation · Power Automate</span>
                </div>
                <div class="pd-email-full">
                  <div class="pd-email-full-meta">
                    <div><strong>From:</strong> User Research Team &lt;research@gov-dept.example&gt;</div>
                    <div><strong>To:</strong> Sarah Jenkins (Service Lead)</div>
                    <div><strong>Subject:</strong> Invitation: Take part in a 30-minute usability session</div>
                  </div>
                  <p>Hello Sarah,</p>
                  <p>We are running short user research sessions over the next two weeks to test improvements to the monthly reporting dashboard. Use the link below to review GDPR consent and pick a time slot that suits your diary:</p>
                  <span class="pd-email-full-cta">Review consent &amp; book a session</span>
                  <svg class="pd-email-cursor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 2 L4 19 L9 14.5 L12.5 21 L15 19.7 L11.5 13 L18 13 Z" fill="#0c2340" stroke="#ffffff" stroke-width="1.6" />
                  </svg>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 5000,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 03 · Online GDPR consent form</span>
              <div class="pd-window zoom-center">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / research-operations / consent</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Research Operations · Participant Consent</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>GDPR Research Consent Form</h5>
                      <small>Participant: Sarah Jenkins · Upcoming Usability Study</small>
                    </div>
                    <span class="pd-gds-btn is-pulse">Submit consent</span>
                  </div>
                  <div class="pd-consent-item c1" style="padding:8px 10px;font-size:10.5px;">
                    <span class="pd-check">✓</span>
                    <span>I agree to take part in this 30-minute session and have anonymised notes recorded.</span>
                  </div>
                  <div class="pd-consent-item c2" style="padding:8px 10px;font-size:10.5px;">
                    <span class="pd-check">✓</span>
                    <span>I understand how my data is stored under GDPR and that I can withdraw at any time.</span>
                  </div>
                  <div class="pd-toast">${MS_ICONS.powerAutomate} Consent recorded · Opening self-service booking page</div>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 5600,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 04 · Participant books slot &amp; diaries sync</span>
              <div class="pd-window zoom-right">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / research-operations / book-session</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Self-Service Booking · Outlook &amp; Teams Sync</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-diary-split">
                    <div class="pd-diary-box">
                      <h6>Participant chooses slot <span>Sarah J.</span></h6>
                      <div class="pd-slot-list">
                        <div class="pd-slot"><span>Mon 13 Oct</span><strong>14:00 – 14:30</strong></div>
                        <div class="pd-slot is-pick"><span>Tue 14 Oct</span><strong>10:00 – 10:30 ✓</strong></div>
                        <div class="pd-slot"><span>Wed 15 Oct</span><strong>11:30 – 12:00</strong></div>
                      </div>
                    </div>
                    <div class="pd-diary-box">
                      <h6>Researcher Outlook Diary <span>Tue 14 Oct</span></h6>
                      <div class="pd-cal-grid">
                        <div class="pd-cal-row">
                          <span>09:00</span>
                          <div class="pd-cal-cell"><span class="pd-cal-existing">Team stand-up</span></div>
                        </div>
                        <div class="pd-cal-row">
                          <span>10:00</span>
                          <div class="pd-cal-cell">
                            <span class="pd-cal-event"><span>Usability · Sarah J.</span><span>Teams</span></span>
                          </div>
                        </div>
                        <div class="pd-cal-row">
                          <span>11:00</span>
                          <div class="pd-cal-cell"><span class="pd-cal-existing">Synthesis prep</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="pd-toast">${MS_ICONS.powerAutomate} Synced to Outlook diary, MS Teams link &amp; consent log</div>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 5400,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 05 · User Researcher dashboard updates automatically</span>
              <div class="pd-window zoom-center">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / research-operations / studies</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Research Operations · Study Dashboard</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>Upcoming Usability Study</h5>
                      <small>8 of 8 participants booked &amp; consented · Ready to run</small>
                    </div>
                    <span class="pd-badge pd-badge-green">8 / 8 Confirmed</span>
                  </div>
                  <div class="pd-panel-table">
                    <div class="pd-panel-row is-3col">
                      <strong>Sarah Jenkins</strong>
                      <span>Tue 14 Oct · 10:00</span>
                      <span class="pd-badge pd-badge-green">Booked &amp; Consented</span>
                    </div>
                    <div class="pd-panel-row is-3col">
                      <strong>David Patel</strong>
                      <span>Wed 15 Oct · 14:30</span>
                      <span class="pd-badge pd-badge-green">Booked &amp; Consented</span>
                    </div>
                    <div class="pd-panel-row is-3col">
                      <strong>Priya Nair</strong>
                      <span>Thu 16 Oct · 11:00</span>
                      <span class="pd-badge pd-badge-green">Booked &amp; Consented</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    'app-frontdoor': {
      srText: 'Product demo of the Service Front Door Power App: Structured work requests move through a seven-stage workflow, teams complete T-shirt sizing 83 percent faster, requests land on a Now Next Later roadmap, and governance sign-off syncs directly to the delivery backlog.',
      beats: [
        {
          duration: 3000,
          html: `
            <div class="pd-title-card">
              <span class="pd-title-kicker">Service Front Door App</span>
              <h4>Turn ad-hoc asks into a<br/><strong>7-stage roadmap.</strong></h4>
              <p>Structured intake, faster sizing, and clear governance sign-off.</p>
            </div>
          `
        },
        {
          duration: 5600,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 01 · Seven-stage triage &amp; sizing</span>
              <div class="pd-window zoom-center">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / service-front-door / sizing</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Service Front Door · Stage 3 of 7</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-stepper-7">
                    <span class="pd-st-pill is-done">1 Intake</span>
                    <span class="pd-st-pill is-done">2 Triage</span>
                    <span class="pd-st-pill is-now">3 Size</span>
                    <span class="pd-st-pill">4 Roadmap</span>
                    <span class="pd-st-pill">5 Sign-off</span>
                    <span class="pd-st-pill">6 Deliver</span>
                    <span class="pd-st-pill">7 Evaluate</span>
                  </div>
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>Multi-period CSV export filters</h5>
                      <small>Requested by Policy Lead · 13 linked Voice of the Customer signals</small>
                    </div>
                    <span class="pd-gds-btn is-pulse">Save sizing</span>
                  </div>
                  <div class="pd-sizing-grid">
                    <div class="pd-size-box pop-1"><small>Effort Size</small><strong>Medium (M) ▾</strong></div>
                    <div class="pd-size-box pop-2"><small>Strategic Value</small><strong>High Priority ▾</strong></div>
                    <div class="pd-size-box pop-3"><small>Delivery Window</small><strong>2 Sprints ▾</strong></div>
                  </div>
                  <div class="pd-toast">✓ Sizing workshops cut by 83% (3 hours down to 30 mins)</div>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 2800,
          html: `
            <div class="pd-title-card">
              <span class="pd-title-kicker">Transparent Prioritisation</span>
              <h4>Every request placed on a<br/><strong>live Now / Next / Later view.</strong></h4>
            </div>
          `
        },
        {
          duration: 5600,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 02 · Prioritised roadmap</span>
              <div class="pd-window zoom-top-left">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / service-front-door / roadmap</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Service Front Door · Stage 4 Roadmap</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-roadmap-cols">
                    <div class="pd-rm-col">
                      <h6>Now</h6>
                      <div class="pd-rm-card is-hero">
                        <strong>Multi-period CSV exports</strong>
                        <small>Size M · 13 user signals</small>
                      </div>
                      <div class="pd-rm-card">
                        <strong>Monthly sync reliability</strong>
                        <small>Size S · Statutory priority</small>
                      </div>
                    </div>
                    <div class="pd-rm-col">
                      <h6>Next</h6>
                      <div class="pd-rm-card">
                        <strong>Local vs national variance alert</strong>
                        <small>Size L · 9 user signals</small>
                      </div>
                    </div>
                    <div class="pd-rm-col">
                      <h6>Later</h6>
                      <div class="pd-rm-card">
                        <strong>Streamlined 2FA onboarding</strong>
                        <small>Size S · Discovery</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 2600,
          html: `
            <div class="pd-title-card">
              <span class="pd-title-kicker">Governance &amp; Outcomes</span>
              <h4>Signed off with evidence.<br/><strong>Evaluated after release.</strong></h4>
            </div>
          `
        },
        {
          duration: 5400,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 03 · Governance sign-off &amp; evaluation</span>
              <div class="pd-window zoom-center">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / service-front-door / sign-off</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Service Front Door · Governance Decision</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>Multi-period CSV export filters</h5>
                      <small>Success measure: Cut manual CSV prep time by 75%</small>
                    </div>
                    <span class="pd-gds-btn is-pulse">Approve for build</span>
                  </div>
                  <div class="pd-panel-table">
                    <div class="pd-panel-row is-3col">
                      <strong>Strategic alignment</strong>
                      <span>Statutory reporting priority</span>
                      <span class="pd-badge pd-badge-green">Verified</span>
                    </div>
                    <div class="pd-panel-row is-3col">
                      <strong>Approver</strong>
                      <span>Service Owner</span>
                      <span class="pd-badge pd-badge-green">Approved</span>
                    </div>
                  </div>
                  <div class="pd-toast">${MS_ICONS.powerAutomate} Approved &amp; synced to delivery backlog and MS Teams</div>
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    'app-pmo': {
      srText: 'Product demo of the Project Planner Power App: Live multi-team Gantt delivery plan synced directly from Azure DevOps, automated portfolio data quality checks flagging missing dates before boards meet, and one-click monthly governance board pack exports.',
      beats: [
        {
          duration: 3000,
          html: `
            <div class="pd-title-card">
              <span class="pd-title-kicker">Project Planner App</span>
              <h4><strong>80% of monthly PMO</strong><br/>reporting. Automated.</h4>
              <p>Live delivery plans across 30+ staff, synced from Azure DevOps.</p>
            </div>
          `
        },
        {
          duration: 5600,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 01 · Live multi-team Gantt synced from Azure DevOps</span>
              <div class="pd-window zoom-top-left">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / project-planner / delivery-plan</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Project Planner · Live Delivery Plan</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>Portfolio Delivery Timeline</h5>
                      <small>4 delivery squads · 24 epics synced live from Azure DevOps</small>
                    </div>
                    <span class="pd-badge pd-badge-blue">Azure DevOps Live</span>
                  </div>
                  <div class="pd-gantt">
                    <div class="pd-gantt-head"><span>Squad</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                    <div class="pd-gantt-row">
                      <strong>Core Reporting</strong>
                      <div class="pd-gantt-track"><span class="pd-gantt-bar b1" style="left:4%;width:54%;background:#00703c;">CSV Exports · 85%</span></div>
                    </div>
                    <div class="pd-gantt-row">
                      <strong>Access Squad</strong>
                      <div class="pd-gantt-track"><span class="pd-gantt-bar b2" style="left:18%;width:48%;background:#d97706;">2FA Refresh · At Risk</span></div>
                    </div>
                    <div class="pd-gantt-row">
                      <strong>Platform Squad</strong>
                      <div class="pd-gantt-track"><span class="pd-gantt-bar b3" style="left:28%;width:62%;background:#1d70b8;">Reconciliation API</span></div>
                    </div>
                    <div class="pd-gantt-row">
                      <strong>Data Squad</strong>
                      <div class="pd-gantt-track"><span class="pd-gantt-bar b4" style="left:8%;width:42%;background:#00703c;">Monthly Return Sync</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 2800,
          html: `
            <div class="pd-title-card">
              <span class="pd-title-kicker">Built-in Guardrails</span>
              <h4>Catch missing dates<br/><strong>before the board meets.</strong></h4>
            </div>
          `
        },
        {
          duration: 5600,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 02 · Automated portfolio data quality checks</span>
              <div class="pd-window zoom-right">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / project-planner / data-quality</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Project Planner · Data Quality Review</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>Pre-Board Data Checks</h5>
                      <small>Scans milestone dates, RAG updates, and owners automatically</small>
                    </div>
                    <span class="pd-gds-btn is-pulse">Notify squad owner</span>
                  </div>
                  <div class="pd-panel-table">
                    <div class="pd-panel-row is-3col">
                      <strong>Multi-period CSV export</strong>
                      <span>Dates &amp; RAG verified</span>
                      <span class="pd-badge pd-badge-green">Passed</span>
                    </div>
                    <div class="pd-panel-row is-3col pick-1">
                      <strong>Partner 2FA refresh</strong>
                      <span>Target date updated</span>
                      <span class="pd-badge pd-badge-amber">Flagged</span>
                    </div>
                    <div class="pd-panel-row is-3col">
                      <strong>Reconciliation API</strong>
                      <span>Dependencies linked</span>
                      <span class="pd-badge pd-badge-green">Passed</span>
                    </div>
                  </div>
                  <div class="pd-toast">${MS_ICONS.powerAutomate} Owner nudged in Teams · Portfolio 100% board-ready</div>
                </div>
              </div>
            </div>
          `
        },
        {
          duration: 2600,
          html: `
            <div class="pd-title-card">
              <span class="pd-title-kicker">One-Click Governance</span>
              <h4>Monthly board pack ready.<br/><strong>No manual PowerPoint chasing.</strong></h4>
            </div>
          `
        },
        {
          duration: 5400,
          html: `
            <div class="pd-ui-stage">
              <span class="pd-scene-pill"><i></i> 03 · Senior leadership governance summary</span>
              <div class="pd-window zoom-center">
                <div class="pd-win-bar">
                  <span class="pd-win-dots"><i></i><i></i><i></i></span>
                  <span>apps.powerapps.com / project-planner / board-pack</span>
                </div>
                <div class="pd-pa-header">
                  <strong>UK Gov Dept</strong>
                  <span>Project Planner · October 2026 Board Pack</span>
                </div>
                <div class="pd-pa-body">
                  <div class="pd-pa-toprow">
                    <div>
                      <h5>Monthly Portfolio Summary</h5>
                      <small>Ready for senior leadership governance review</small>
                    </div>
                    <span class="pd-gds-btn is-pulse">Export board pack</span>
                  </div>
                  <div class="pd-rag-strip">
                    <div class="pd-rag-kpi rag-g"><strong>11</strong><span>On Track</span></div>
                    <div class="pd-rag-kpi rag-a"><strong>1</strong><span>At Risk</span></div>
                    <div class="pd-rag-kpi rag-b"><strong>0</strong><span>Blocked</span></div>
                  </div>
                  <div class="pd-toast">${MS_ICONS.powerAutomate} Standardised governance pack published to PMO &amp; Teams</div>
                </div>
              </div>
            </div>
          `
        }
      ]
    }
  };

  function renderMsReel(app) {
    clearMsJourneyTimers();

    if (app.kind === 'product-reel' && PRODUCT_REELS[app.id]) {
      const reel = PRODUCT_REELS[app.id];
      const totalMs = reel.beats.reduce((sum, b) => sum + b.duration, 0);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const startBeatIdx = reducedMotion ? reel.beats.length - 1 : 0;

      msStage.innerHTML = `
        <div class="ms-visual-card ms-video-card">
          <div class="ms-visual-viewport">
            <div class="ms-journey-viewport" id="msJourneyViewport">
              <div class="pd-reel-viewport" id="pdReelViewport">
                <p class="sr-only">${reel.srText}</p>
                ${reel.beats.map((b, i) => `<div class="pd-beat ${i === startBeatIdx ? 'is-active' : ''}" data-pd-beat="${i}" aria-hidden="true">${b.html}</div>`).join('')}
                <div class="voc-pano-replay-wrap" id="pdReelReplayWrap" hidden>
                  <button type="button" class="voc-replay-btn" id="pdReelReplayBtn">
                    <span aria-hidden="true">↻</span> Replay demo
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="ms-video-bar">
            <div class="ms-video-progress" aria-label="Scrub product demo timeline">
              <div class="ms-video-continuous-bar" id="pdReelScrubber" role="slider" aria-label="Product demo timeline" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
                <span class="ms-video-continuous-fill" id="pdReelBarFill" style="animation:none;transform-origin:left center;transform:scaleX(0);"></span>
              </div>
            </div>
            <div class="stage-quiet-actions">
              <button class="ms-video-scrub-btn" id="pdReelBackBtn" type="button" aria-label="Previous scene">‹</button>
              <button class="ms-video-scrub-btn" id="pdReelFwdBtn" type="button" aria-label="Next scene">›</button>
              <button class="stage-quiet-link" id="msJourneyPauseBtn" type="button">${reducedMotion ? 'Play' : 'Pause'}</button>
            </div>
          </div>
        </div>
      `;

      const viewport = document.getElementById('pdReelViewport');
      const beatEls = Array.from(viewport.querySelectorAll('.pd-beat'));
      const replayWrap = document.getElementById('pdReelReplayWrap');
      const replayBtn = document.getElementById('pdReelReplayBtn');
      const scrubber = document.getElementById('pdReelScrubber');
      const barFill = document.getElementById('pdReelBarFill');
      const backBtn = document.getElementById('pdReelBackBtn');
      const fwdBtn = document.getElementById('pdReelFwdBtn');
      const pauseBtn = document.getElementById('msJourneyPauseBtn');

      const beatStarts = [];
      let acc = 0;
      reel.beats.forEach((b) => {
        beatStarts.push(acc);
        acc += b.duration;
      });

      let currentBeat = startBeatIdx;
      let elapsedMs = reducedMotion ? totalMs : 0;
      let paused = reducedMotion;
      let finished = reducedMotion;
      let lastTs = 0;

      function activateBeat(idx, forceRestart) {
        if (idx === currentBeat && !forceRestart) return;
        currentBeat = idx;
        beatEls.forEach((el, i) => {
          if (i === idx) {
            el.classList.remove('is-active');
            void el.offsetWidth;
            el.classList.add('is-active');
          } else {
            el.classList.remove('is-active');
          }
        });
      }

      function syncBar() {
        const ratio = Math.max(0, Math.min(1, elapsedMs / totalMs));
        if (barFill) barFill.style.transform = `scaleX(${ratio})`;
        if (scrubber) scrubber.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
      }

      function seekToMs(ms) {
        elapsedMs = Math.max(0, Math.min(totalMs, ms));
        finished = elapsedMs >= totalMs;
        if (replayWrap) replayWrap.hidden = !finished;
        if (pauseBtn) pauseBtn.textContent = finished ? 'Replay' : (paused ? 'Play' : 'Pause');
        let idx = 0;
        for (let i = 0; i < beatStarts.length; i++) {
          if (elapsedMs >= beatStarts[i]) idx = i;
        }
        activateBeat(idx, true);
        syncBar();
      }

      function tick() {
        if (paused || !msInView || finished) return;
        const now = performance.now();
        if (lastTs) elapsedMs = Math.min(totalMs, elapsedMs + (now - lastTs));
        lastTs = now;

        let idx = 0;
        for (let i = 0; i < beatStarts.length; i++) {
          if (elapsedMs >= beatStarts[i]) idx = i;
        }
        activateBeat(idx, false);
        syncBar();

        if (elapsedMs >= totalMs) {
          finished = true;
          clearMsJourneyTimers();
          if (replayWrap) replayWrap.hidden = false;
          if (pauseBtn) pauseBtn.textContent = 'Replay';
          return;
        }
        msJourneyTimers.push(setTimeout(tick, 60));
      }

      function setRunning(run) {
        if (run && !finished) {
          viewport.classList.remove('is-paused');
          lastTs = performance.now();
          clearMsJourneyTimers();
          tick();
        } else {
          viewport.classList.add('is-paused');
          lastTs = 0;
          clearMsJourneyTimers();
        }
      }

      function restartReel() {
        finished = false;
        paused = false;
        elapsedMs = 0;
        if (replayWrap) replayWrap.hidden = true;
        if (pauseBtn) pauseBtn.textContent = 'Pause';
        activateBeat(0, true);
        syncBar();
        setRunning(true);
      }

      if (replayBtn) replayBtn.addEventListener('click', restartReel);
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          if (finished) { restartReel(); return; }
          paused = !paused;
          pauseBtn.textContent = paused ? 'Play' : 'Pause';
          setRunning(!paused && msInView);
        });
      }
      if (backBtn) backBtn.addEventListener('click', () => seekToMs(beatStarts[Math.max(0, currentBeat - 1)]));
      if (fwdBtn) fwdBtn.addEventListener('click', () => seekToMs(beatStarts[Math.min(beatStarts.length - 1, currentBeat + 1)]));

      let dragging = false;
      function scrubFromPointer(e) {
        const rect = scrubber.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        seekToMs(ratio * totalMs);
      }
      if (scrubber) {
        scrubber.addEventListener('pointerdown', (e) => { dragging = true; scrubber.setPointerCapture(e.pointerId); scrubFromPointer(e); });
        scrubber.addEventListener('pointermove', (e) => { if (dragging) scrubFromPointer(e); });
        scrubber.addEventListener('pointerup', () => { dragging = false; });
        scrubber.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); seekToMs(elapsedMs + totalMs * 0.08); }
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); seekToMs(elapsedMs - totalMs * 0.08); }
          else if (e.key === 'Home') { e.preventDefault(); seekToMs(0); }
          else if (e.key === 'End') { e.preventDefault(); seekToMs(totalMs); }
        });
      }

      msStartPlayback = () => setRunning(!paused && !finished && msInView);
      msPausePlayback = () => setRunning(false);
      syncBar();
      if (!paused && msInView) setRunning(true);
      return;
    }

    const isPanorama = app.kind === 'voc-panorama';

    if (isPanorama) {
      msStage.innerHTML = `
        <div class="ms-visual-card ms-video-card">
          <div class="ms-visual-viewport">
            <div class="ms-journey-viewport" id="msJourneyViewport">
              ${buildVocPanoramaHtml(app.id)}
            </div>
          </div>
          <div class="ms-video-bar">
            <div class="ms-video-progress" aria-label="Scrub product demo timeline">
              <div class="ms-video-continuous-bar" id="vocPanoScrubber" role="slider" aria-label="Animation timeline" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
                <span class="ms-video-continuous-fill" id="vocPanoBarFill"></span>
              </div>
            </div>
            <div class="stage-quiet-actions">
              <button class="ms-video-scrub-btn" id="vocPanoBackBtn" type="button" aria-label="Step back">‹</button>
              <button class="ms-video-scrub-btn" id="vocPanoFwdBtn" type="button" aria-label="Step forward">›</button>
              <button class="stage-quiet-link" id="msJourneyPauseBtn" type="button">Pause</button>
            </div>
          </div>
        </div>
      `;

      const panoViewport = msStage.querySelector('.voc-pano-viewport');
      const stepBtns = msStage.querySelectorAll('#vocPanoStepper .voc-ov-step');
      const replayWrap = document.getElementById('vocPanoReplayWrap');
      const replayBtn = document.getElementById('vocPanoReplayBtn');
      const scrubber = document.getElementById('vocPanoScrubber');
      const barFill = document.getElementById('vocPanoBarFill');
      const backBtn = document.getElementById('vocPanoBackBtn');
      const fwdBtn = document.getElementById('vocPanoFwdBtn');
      const pauseBtn = document.getElementById('msJourneyPauseBtn');

      let jPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let hoverPaused = false;
      let started = false;
      let finished = false;
      let elapsedMs = 0;
      let lastTick = 0;
      const CYCLE_MS = 35000;

      function ensureStarted() {
        if (!started && panoViewport) {
          started = true;
          panoViewport.classList.add('is-cruising');
          if (barFill) barFill.classList.add('is-cruising');
        }
      }

      function restartFromStart() {
        finished = false;
        jPaused = false;
        elapsedMs = 0;
        if (replayWrap) replayWrap.hidden = true;
        if (pauseBtn) pauseBtn.textContent = 'Pause';
        if (panoViewport) {
          panoViewport.classList.remove('is-cruising', 'is-paused');
          if (barFill) barFill.classList.remove('is-cruising', 'is-paused');
          void panoViewport.offsetWidth;
          started = true;
          panoViewport.classList.add('is-cruising');
          if (barFill) barFill.classList.add('is-cruising');
        }
        lastTick = performance.now();
        clearMsJourneyTimers();
        syncCaption();
        tickCaption();
      }

      function seekToMs(targetMs) {
        ensureStarted();
        const clamped = Math.max(0, Math.min(CYCLE_MS, targetMs));
        elapsedMs = clamped;
        finished = clamped >= CYCLE_MS;
        if (replayWrap) replayWrap.hidden = !finished;
        if (pauseBtn) pauseBtn.textContent = finished ? 'Replay' : (jPaused ? 'Play' : 'Pause');
        if (panoViewport && typeof panoViewport.getAnimations === 'function') {
          panoViewport.getAnimations({ subtree: true }).forEach((anim) => {
            anim.currentTime = clamped;
          });
        }
        if (barFill && typeof barFill.getAnimations === 'function') {
          barFill.getAnimations().forEach((anim) => {
            anim.currentTime = clamped;
          });
        }
        syncCaption();
      }

      function syncCaption() {
        const pct = Math.min(1, elapsedMs / CYCLE_MS);
        if (scrubber) scrubber.setAttribute('aria-valuenow', String(Math.round(pct * 100)));

        // Determine active stage (-1 = intro / zoomed-out overview where all 4 are evenly lit)
        let activeStage = -1;
        if (pct >= 0.11 && pct < 0.25) activeStage = 0;
        else if (pct >= 0.25 && pct < 0.49) activeStage = 1;
        else if (pct >= 0.49 && pct < 0.74) activeStage = 2;
        else if (pct >= 0.74 && pct < 0.90) activeStage = 3;

        stepBtns.forEach((btn, i) => {
          btn.classList.toggle('is-overview', activeStage === -1);
          btn.classList.toggle('is-active', activeStage === i);
          btn.classList.toggle('is-dim', activeStage !== -1 && activeStage !== i);
        });
      }

      stepBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const pct = Number(btn.dataset.seekPct || 0);
          seekToMs(pct * CYCLE_MS);
        });
      });

      function tickCaption() {
        if (jPaused || hoverPaused || !msInView || finished) return;
        const now = performance.now();
        if (lastTick) elapsedMs = Math.min(CYCLE_MS, elapsedMs + (now - lastTick));
        lastTick = now;
        syncCaption();
        if (elapsedMs >= CYCLE_MS) {
          finished = true;
          clearMsJourneyTimers();
          if (replayWrap) replayWrap.hidden = false;
          if (pauseBtn) pauseBtn.textContent = 'Replay';
          return;
        }
        msJourneyTimers.push(setTimeout(tickCaption, 200));
      }

      function setCruiseRunning(running) {
        if (!panoViewport) return;
        if (running && !finished) {
          ensureStarted();
          panoViewport.classList.remove('is-paused');
          if (barFill) barFill.classList.remove('is-paused');
          lastTick = performance.now();
          clearMsJourneyTimers();
          tickCaption();
        } else {
          panoViewport.classList.add('is-paused');
          if (barFill) barFill.classList.add('is-paused');
          lastTick = 0;
          clearMsJourneyTimers();
        }
      }

      function updatePlayState() {
        setCruiseRunning(!jPaused && !hoverPaused && msInView && !finished);
      }

      if (replayBtn) {
        replayBtn.addEventListener('click', () => restartFromStart());
      }

      // Click or drag the progress bar to scrub back and forward
      let dragging = false;
      function scrubFromPointer(e) {
        if (!scrubber) return;
        const rect = scrubber.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        seekToMs(ratio * CYCLE_MS);
      }

      if (scrubber) {
        scrubber.addEventListener('pointerdown', (e) => {
          dragging = true;
          scrubber.setPointerCapture(e.pointerId);
          scrubFromPointer(e);
        });
        scrubber.addEventListener('pointermove', (e) => {
          if (dragging) scrubFromPointer(e);
        });
        scrubber.addEventListener('pointerup', () => {
          dragging = false;
        });
        scrubber.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            seekToMs(elapsedMs + CYCLE_MS * 0.05);
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            seekToMs(elapsedMs - CYCLE_MS * 0.05);
          } else if (e.key === 'PageUp') {
            e.preventDefault();
            seekToMs(elapsedMs + CYCLE_MS * 0.2);
          } else if (e.key === 'PageDown') {
            e.preventDefault();
            seekToMs(elapsedMs - CYCLE_MS * 0.2);
          } else if (e.key === 'Home') {
            e.preventDefault();
            seekToMs(0);
          } else if (e.key === 'End') {
            e.preventDefault();
            seekToMs(CYCLE_MS * 0.94);
          }
        });
      }

      // Back / Forward step buttons (~25% of timeline per click)
      if (backBtn) {
        backBtn.addEventListener('click', () => seekToMs(elapsedMs - CYCLE_MS * 0.25));
      }
      if (fwdBtn) {
        fwdBtn.addEventListener('click', () => seekToMs(elapsedMs + CYCLE_MS * 0.25));
      }

      msStartPlayback = () => updatePlayState();
      msPausePlayback = () => setCruiseRunning(false);

      pauseBtn.addEventListener('click', () => {
        if (finished) {
          restartFromStart();
          return;
        }
        jPaused = !jPaused;
        pauseBtn.textContent = jPaused ? 'Play' : 'Pause';
        updatePlayState();
      });

      if (jPaused) {
        pauseBtn.textContent = 'Play';
      } else if (msInView) {
        updatePlayState();
      }
      return;
    }

    const viewportInner = app.frames
      .map(
        (fr, i) => `
          <div class="ms-journey-frame ${i === 0 ? 'is-active' : ''}" data-j-frame="${i}">
            ${buildFrameInnerHtml(fr)}
          </div>
        `
      )
      .join('');

    const segsHtml = app.frames
      .map(
        (_, i) => `
          <button class="ms-video-seg ${i === 0 ? 'is-active' : ''}" data-j-btn="${i}" type="button" aria-label="Go to scene ${i + 1}">
            <span class="ms-video-seg-fill"></span>
          </button>
        `
      )
      .join('');

    msStage.innerHTML = `
      <div class="ms-visual-card ms-video-card">
        <div class="ms-visual-viewport">
          <div class="ms-journey-viewport" id="msJourneyViewport">
            ${viewportInner}
          </div>
        </div>
        <div class="ms-video-bar">
          <div class="ms-video-progress" role="tablist" aria-label="Product demo progress">${segsHtml}</div>
          <div class="stage-quiet-actions">
            <button class="stage-quiet-link" id="msJourneyPauseBtn" type="button">Pause</button>
            <button class="stage-quiet-link" id="msExpandBtn" type="button">Expand</button>
          </div>
        </div>
      </div>
    `;

    const frameEls = msStage.querySelectorAll('[data-j-frame]');
    const segEls = msStage.querySelectorAll('[data-j-btn]');
    const pauseBtn = document.getElementById('msJourneyPauseBtn');
    const expandBtn = document.getElementById('msExpandBtn');

    let jIdx = 0;
    let jPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hasStartedInView = false;

    function showFrame(idx, shouldAdvance = true) {
      clearMsJourneyTimers();
      jIdx = idx;
      const fr = app.frames[jIdx];
      const dur = fr.duration || 6800;

      frameEls.forEach((el, i) => {
        el.classList.remove('is-active');
        if (i === jIdx) {
          void el.offsetWidth;
          el.classList.add('is-active');
        }
      });

      segEls.forEach((el, i) => {
        el.classList.remove('is-active', 'is-done');
        const fill = el.querySelector('.ms-video-seg-fill');
        if (fill) {
          fill.style.transition = 'none';
          fill.style.width = i < jIdx ? '100%' : '0%';
        }
        if (i < jIdx) el.classList.add('is-done');
      });

      const activeSeg = segEls[jIdx];
      if (activeSeg) {
        activeSeg.classList.add('is-active');
        const fill = activeSeg.querySelector('.ms-video-seg-fill');
        if (fill && shouldAdvance && !jPaused && msInView) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              fill.style.transition = `width ${dur}ms linear`;
              fill.style.width = '100%';
            });
          });
        } else if (fill && jPaused) {
          fill.style.width = '100%';
        }
      }

      if (expandBtn) {
        expandBtn.style.display = fr.img ? 'inline-block' : 'none';
      }

      if (shouldAdvance && !jPaused && msInView) {
        msJourneyTimers.push(
          setTimeout(() => {
            showFrame((jIdx + 1) % app.frames.length, true);
          }, dur)
        );
      }
    }

    msStartPlayback = () => {
      if (jPaused) return;
      if (!hasStartedInView) {
        hasStartedInView = true;
        showFrame(0, true);
      } else {
        showFrame(jIdx, true);
      }
    };

    msPausePlayback = () => {
      clearMsJourneyTimers();
      const activeFill = segEls[jIdx]?.querySelector('.ms-video-seg-fill');
      if (activeFill) {
        const w = activeFill.getBoundingClientRect().width;
        activeFill.style.transition = 'none';
        activeFill.style.width = `${w}px`;
      }
    };

    segEls.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        hasStartedInView = true;
        showFrame(i, true);
      });
    });

    pauseBtn.addEventListener('click', () => {
      jPaused = !jPaused;
      pauseBtn.textContent = jPaused ? 'Play' : 'Pause';
      if (jPaused) {
        msPausePlayback();
      } else {
        hasStartedInView = true;
        showFrame(jIdx, true);
      }
    });

    expandBtn.addEventListener('click', () => {
      const activeFr = app.frames[jIdx];
      if (activeFr.img) {
        openLightbox(activeFr.img, `${app.name}`, app.summary);
      }
    });

    if (jPaused) pauseBtn.textContent = 'Play';
    if (msInView && !jPaused) {
      hasStartedInView = true;
      showFrame(0, true);
    } else {
      showFrame(0, false);
    }
  }

  function renderMsApp(appIdx) {
    if (!msAppTabs || !msAccordion || !msStage) return;
    activeMsAppIdx = appIdx;
    const app = MS_APPS[appIdx];

    msAppTabs.innerHTML = MS_APPS.map(
      (a, i) => `
        <button class="ms-app-tab ${i === appIdx ? 'is-active' : ''}" data-ms-app="${i}" role="tab" aria-selected="${i === appIdx}" type="button">
          ${a.name}
        </button>
      `
    ).join('');

    msAppTabs.querySelectorAll('[data-ms-app]').forEach((btn) => {
      btn.addEventListener('click', () => renderMsApp(Number(btn.dataset.msApp)));
    });

    const statHtml = app.stat
      ? `<div class="ms-app-stat"><strong>${app.stat}</strong><span>${app.statLabel}</span></div>`
      : '';

    msAccordion.innerHTML = `
      <div class="ms-feature-panel">
        <h3 class="ms-app-title">${app.name}</h3>
        <p class="ms-app-summary">${app.summary}</p>
        <ul class="ms-feature-list">
          ${app.features.map((feat) => `<li>${feat}</li>`).join('')}
        </ul>
        ${statHtml}
      </div>
    `;

    renderMsReel(app);
  }

  // Observe the video stage itself at 60% visibility so playback starts ONLY when the video is squarely in view
  const videoTarget = document.getElementById('msVisualStage') || document.getElementById('case-studies');
  if (videoTarget && 'IntersectionObserver' in window) {
    const csObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          msInView = entry.isIntersecting;
          if (msInView) {
            if (msStartPlayback) msStartPlayback();
          } else {
            if (msPausePlayback) msPausePlayback();
          }
        });
      },
      { threshold: 0.6 }
    );
    csObserver.observe(videoTarget);
  } else {
    msInView = true;
  }

  renderMsApp(0);

  window.selectShowcaseApp = (appId) => {
    const idx = MS_APPS.findIndex((item) => item.id === appId);
    if (idx !== -1) renderMsApp(idx);
  };
}

function initBlueprint() {
  const tabs = document.querySelectorAll('.blueprint-tab');
  const stage = document.getElementById('blueprintStage');
  let protoTimer = null;

  function clearProtoTimer() {
    if (protoTimer) {
      clearInterval(protoTimer);
      protoTimer = null;
    }
  }

  function buildGdsPrototypeHtml() {
    return `
      <div class="gds-proto-browser" data-screen="0">
        <div class="gds-proto-bar">
          <div class="gds-proto-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="gds-proto-url">file:///prototypes/service-front-door/index.html</div>
        </div>

        <div class="gds-proto-canvas">
          <svg class="gds-proto-cursor" id="gdsProtoCursor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 2 L4 19 L9 14.5 L12.5 21 L15 19.7 L11.5 13 L18 13 Z" fill="#0c2340" stroke="#ffffff" stroke-width="1.6" />
          </svg>

          <!-- Screen 0: Stage 3 Sizing with realistic GDS dropdowns -->
          <div class="gds-proto-screen is-active" data-proto-screen="0">
            <div class="gds-real-hdr">
              <strong>UK Gov Dept</strong>
              <span>Service Front Door</span>
              <em class="gds-proto-tag">HTML PROTOTYPE</em>
            </div>
            <div class="gds-real-subnav">
              <div class="gds-real-subnav-left">
                <strong>Product work requests</strong>
                <span class="gds-real-link">All requests (61)</span>
                <span class="gds-real-link">Reporting</span>
              </div>
              <div class="gds-stepper">
                <span class="gds-step is-done"><i>1</i>To triage</span>
                <span class="gds-step is-done"><i>2</i>In triage</span>
                <span class="gds-step is-current"><i>3</i>Sizing</span>
                <span class="gds-step"><i>4</i>Roadmap</span>
                <span class="gds-step"><i>5</i>Sign off</span>
                <span class="gds-step"><i>6</i>In dev</span>
                <span class="gds-step"><i>7</i>Evaluate</span>
              </div>
            </div>
            <div class="gds-real-main">
              <div class="gds-real-toprow">
                <div>
                  <span class="gds-real-ref">FD-0136 · Mark Bennett · Sizing meeting</span>
                  <h4>Combined view of partner returns and published figures</h4>
                </div>
                <div class="gds-score-box">
                  <small>Priority score</small>
                  <strong>84 / 100</strong>
                </div>
              </div>
              <div class="gds-two-col">
                <div class="gds-col-card">
                  <h5>The case for doing it</h5>
                  <dl class="gds-dl">
                    <div><dt>Impact</dt><dd>Removes manual monthly cross-checking across two systems</dd></div>
                    <div><dt>Strategic pillar</dt><dd>Better data for local partners</dd></div>
                    <div><dt>User evidence</dt><dd>Partner interviews &amp; spring survey</dd></div>
                  </dl>
                </div>
                <div class="gds-col-card">
                  <h5>Set effort &amp; sizing</h5>
                  <div class="gds-select-grid">
                    <div class="gds-select-field">
                      <label>Estimated size</label>
                      <div class="gds-select">Medium (20 pts) <span>▾</span></div>
                    </div>
                    <div class="gds-select-field">
                      <label>Target slot</label>
                      <div class="gds-select">Next (Q3) <span>▾</span></div>
                    </div>
                    <div class="gds-select-field">
                      <label>Engineering</label>
                      <div class="gds-select">12 pts <span>▾</span></div>
                    </div>
                    <div class="gds-select-field">
                      <label>Data &amp; UCD</label>
                      <div class="gds-select">8 pts <span>▾</span></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="gds-action-bar">
                <button type="button" class="gds-real-btn" data-proto-next="1">Save sizing &amp; add to Roadmap</button>
              </div>
            </div>
          </div>

          <!-- Screen 1: Stage 4 Roadmap (Now / Next / Later columns) -->
          <div class="gds-proto-screen" data-proto-screen="1">
            <div class="gds-real-hdr">
              <strong>UK Gov Dept</strong>
              <span>Service Front Door</span>
              <em class="gds-proto-tag">HTML PROTOTYPE</em>
            </div>
            <div class="gds-real-subnav">
              <div class="gds-real-subnav-left">
                <strong>Product work requests</strong>
                <span class="gds-real-link">All requests (61)</span>
                <span class="gds-real-link">Reporting</span>
              </div>
              <div class="gds-stepper">
                <span class="gds-step is-done"><i>1</i>To triage</span>
                <span class="gds-step is-done"><i>2</i>In triage</span>
                <span class="gds-step is-done"><i>3</i>Sizing</span>
                <span class="gds-step is-current"><i>4</i>Roadmap</span>
                <span class="gds-step"><i>5</i>Sign off</span>
                <span class="gds-step"><i>6</i>In dev</span>
                <span class="gds-step"><i>7</i>Evaluate</span>
              </div>
            </div>
            <div class="gds-real-main">
              <div class="gds-real-toprow">
                <div>
                  <h4>Product roadmap</h4>
                  <p class="gds-real-hint">Capacity allocated: 62 of 80 points · drag or review items before Sign off</p>
                </div>
                <button type="button" class="gds-real-btn" data-proto-next="2">Send batch to Sign off</button>
              </div>
              <div class="gds-roadmap-cols">
                <div class="gds-rm-col">
                  <div class="gds-rm-head rm-now"><span>Now</span><strong>32 pts</strong></div>
                  <div class="gds-rm-card">
                    <small>FD-0128 · 18 pts</small>
                    <strong>Daily monitor filter refresh</strong>
                    <span class="gds-tag tag-green">Confirmed</span>
                  </div>
                  <div class="gds-rm-card">
                    <small>FD-0131 · 14 pts</small>
                    <strong>Automated CSV governance export</strong>
                    <span class="gds-tag tag-green">Confirmed</span>
                  </div>
                </div>
                <div class="gds-rm-col">
                  <div class="gds-rm-head rm-next"><span>Next</span><strong>30 pts</strong></div>
                  <div class="gds-rm-card is-new">
                    <small>FD-0136 · 20 pts</small>
                    <strong>Combined partner returns view</strong>
                    <span class="gds-tag tag-blue">Strategic</span>
                  </div>
                  <div class="gds-rm-card">
                    <small>FD-0139 · 10 pts</small>
                    <strong>Regional exception alerts</strong>
                    <span class="gds-tag tag-amber">Planned</span>
                  </div>
                </div>
                <div class="gds-rm-col">
                  <div class="gds-rm-head rm-later"><span>Later</span><strong>25 pts</strong></div>
                  <div class="gds-rm-card">
                    <small>FD-0142 · 15 pts</small>
                    <strong>Multi-org partner switcher</strong>
                    <span class="gds-tag tag-grey">Backlog</span>
                  </div>
                  <div class="gds-rm-card">
                    <small>FD-0144 · 10 pts</small>
                    <strong>Historical trend API sync</strong>
                    <span class="gds-tag tag-grey">Backlog</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Screen 2: Stage 5 Sign off Decision -->
          <div class="gds-proto-screen" data-proto-screen="2">
            <div class="gds-real-hdr">
              <strong>UK Gov Dept</strong>
              <span>Service Front Door</span>
              <em class="gds-proto-tag">HTML PROTOTYPE</em>
            </div>
            <div class="gds-real-subnav">
              <div class="gds-real-subnav-left">
                <strong>Product work requests</strong>
                <span class="gds-real-link">All requests (61)</span>
                <span class="gds-real-link">Reporting</span>
              </div>
              <div class="gds-stepper">
                <span class="gds-step is-done"><i>1</i>To triage</span>
                <span class="gds-step is-done"><i>2</i>In triage</span>
                <span class="gds-step is-done"><i>3</i>Sizing</span>
                <span class="gds-step is-done"><i>4</i>Roadmap</span>
                <span class="gds-step is-current"><i>5</i>Sign off</span>
                <span class="gds-step"><i>6</i>In dev</span>
                <span class="gds-step"><i>7</i>Evaluate</span>
              </div>
            </div>
            <div class="gds-real-main">
              <h4>Sign off</h4>
              <p class="gds-real-hint">6 decisions outstanding of 7 shown · combined effort 140 of 80 capacity points</p>
              <div class="gds-signoff-card">
                <div class="gds-signoff-head">
                  <div>
                    <span class="gds-real-ref">FD-0136 · Mark Bennett</span>
                    <strong>Combined View of Partner Returns and Published Figures</strong>
                  </div>
                  <div class="gds-signoff-tags">
                    <span class="gds-tag tag-amber">Awaiting</span>
                    <span class="gds-tag tag-blue">Strategic</span>
                  </div>
                </div>
                <p class="gds-signoff-desc">Partner users check their returns against published figures in two separate places. One combined view removes manual reconciliation and cuts support queries.</p>
                <div class="gds-action-bar">
                  <button type="button" class="gds-real-btn" data-proto-next="0">Approve for roadmap</button>
                  <button type="button" class="gds-real-btn-sec" data-proto-next="0">Defer</button>
                </div>
              </div>
            </div>
          </div>
          <div class="voc-pano-replay-wrap" id="vocPanoReplayWrap" hidden>
            <button type="button" class="voc-replay-btn" id="vocPanoReplayBtn">
              <span aria-hidden="true">↻</span> Replay animation
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function buildPowerPlatformDiagramHtml() {
    return `
      <div class="pp-diagram-card">
        <svg class="pp-diagram-svg" viewBox="0 0 640 276" role="img" aria-label="Diagram showing an HTML prototype file going into an Office 365 Copilot Agent and outputting Canvas Page YAML, Power Fx formulas, MS Lists setup, and Power Automate flows">
          <defs>
            <path id="pp-in" d="M 142 138 L 214 138" />
            <path id="pp-out-1" d="M 378 118 C 406 118, 404 42, 434 42" />
            <path id="pp-out-2" d="M 378 130 C 406 130, 406 106, 434 106" />
            <path id="pp-out-3" d="M 378 146 C 406 146, 406 170, 434 170" />
            <path id="pp-out-4" d="M 378 158 C 406 158, 404 234, 434 234" />
          </defs>

          <!-- Connector paths -->
          <use href="#pp-in" fill="none" stroke="rgba(165, 208, 255, 0.55)" stroke-width="2" />
          <use href="#pp-out-1" fill="none" stroke="rgba(160, 245, 231, 0.55)" stroke-width="2" />
          <use href="#pp-out-2" fill="none" stroke="rgba(165, 208, 255, 0.55)" stroke-width="2" />
          <use href="#pp-out-3" fill="none" stroke="rgba(255, 203, 223, 0.55)" stroke-width="2" />
          <use href="#pp-out-4" fill="none" stroke="rgba(160, 245, 231, 0.55)" stroke-width="2" />

          <!-- Subtle animated flow dots -->
          <circle r="3.5" fill="#a5d0ff">
            <animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#pp-in" /></animateMotion>
          </circle>
          <circle r="3.5" fill="#a0f5e7">
            <animateMotion dur="2.8s" begin="0.4s" repeatCount="indefinite"><mpath href="#pp-out-1" /></animateMotion>
          </circle>
          <circle r="3.5" fill="#a5d0ff">
            <animateMotion dur="2.8s" begin="0.9s" repeatCount="indefinite"><mpath href="#pp-out-2" /></animateMotion>
          </circle>
          <circle r="3.5" fill="#ffcbdf">
            <animateMotion dur="2.8s" begin="1.4s" repeatCount="indefinite"><mpath href="#pp-out-3" /></animateMotion>
          </circle>
          <circle r="3.5" fill="#a0f5e7">
            <animateMotion dur="2.8s" begin="1.9s" repeatCount="indefinite"><mpath href="#pp-out-4" /></animateMotion>
          </circle>

          <!-- LEFT: HTML Prototype File -->
          <g transform="translate(14, 78)">
            <rect width="128" height="120" rx="10" fill="#ffffff" />
            <rect width="128" height="24" rx="10" fill="#1d70b8" />
            <rect y="14" width="128" height="10" fill="#1d70b8" />
            <text x="64" y="16" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700" letter-spacing="0.06em">INPUT FILE</text>
            <text x="64" y="54" text-anchor="middle" fill="#0c2340" font-size="13.5" font-weight="700">prototype.html</text>
            <text x="64" y="74" text-anchor="middle" fill="#4c627a" font-size="10">Validated GDS</text>
            <text x="64" y="88" text-anchor="middle" fill="#4c627a" font-size="10">HTML screens,</text>
            <text x="64" y="102" text-anchor="middle" fill="#4c627a" font-size="10">forms &amp; journeys</text>
          </g>

          <!-- CENTRE: Office 365 Copilot Agent -->
          <g transform="translate(214, 70)">
            <rect width="164" height="136" rx="12" fill="rgba(255, 255, 255, 0.1)" stroke="#a0f5e7" stroke-width="1.8" />
            <rect x="24" y="16" width="116" height="20" rx="10" fill="#a0f5e7" />
            <text x="82" y="29.5" text-anchor="middle" fill="#002f26" font-size="9" font-weight="700" letter-spacing="0.05em">STANDARD M365</text>
            <text x="82" y="64" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">Office 365</text>
            <text x="82" y="82" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">Copilot Agent</text>
            <text x="82" y="104" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-size="10">Power Platform</text>
            <text x="82" y="118" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-size="10">helper instructions</text>
          </g>

          <!-- RIGHT: 4 Power Platform Outputs -->
          <g transform="translate(434, 16)">
            <rect width="192" height="52" rx="8" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(160, 245, 231, 0.55)" stroke-width="1.2" />
            <rect x="0" y="0" width="5" height="52" rx="2.5" fill="#a0f5e7" />
            <text x="16" y="23" fill="#ffffff" font-size="12" font-weight="700">Canvas Page YAML</text>
            <text x="16" y="40" fill="rgba(255,255,255,0.74)" font-size="10">MS Power Apps screen layouts</text>
          </g>

          <g transform="translate(434, 80)">
            <rect width="192" height="52" rx="8" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(165, 208, 255, 0.55)" stroke-width="1.2" />
            <rect x="0" y="0" width="5" height="52" rx="2.5" fill="#a5d0ff" />
            <text x="16" y="23" fill="#ffffff" font-size="12" font-weight="700">Power Fx Formulas</text>
            <text x="16" y="40" fill="rgba(255,255,255,0.74)" font-size="10">App logic, filters &amp; validation</text>
          </g>

          <g transform="translate(434, 144)">
            <rect width="192" height="52" rx="8" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(255, 203, 223, 0.55)" stroke-width="1.2" />
            <rect x="0" y="0" width="5" height="52" rx="2.5" fill="#ffcbdf" />
            <text x="16" y="23" fill="#ffffff" font-size="12" font-weight="700">MS Lists Guide</text>
            <text x="16" y="40" fill="rgba(255,255,255,0.74)" font-size="10">Tables, columns &amp; relationships</text>
          </g>

          <g transform="translate(434, 208)">
            <rect width="192" height="52" rx="8" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(160, 245, 231, 0.55)" stroke-width="1.2" />
            <rect x="0" y="0" width="5" height="52" rx="2.5" fill="#a0f5e7" />
            <text x="16" y="23" fill="#ffffff" font-size="12" font-weight="700">Power Automate Flows</text>
            <text x="16" y="40" fill="rgba(255,255,255,0.74)" font-size="10">Emails, approvals &amp; status sync</text>
          </g>
        </svg>
        <div class="pp-diagram-note">
          Also exportable and portable to <strong>Next.js</strong>, <strong>Docker</strong>, or other enterprise cloud stacks.
          <div class="voc-pano-replay-wrap" id="vocPanoReplayWrap" hidden>
            <button type="button" class="voc-replay-btn" id="vocPanoReplayBtn">
              <span aria-hidden="true">↻</span> Replay animation
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function buildFeedbackLoopDiagramHtml() {
    return `
      <div class="pp-diagram-card">
        <svg class="pp-diagram-svg" viewBox="0 0 640 290" role="img" aria-label="Animated rapid feedback cycle showing Live Power App, User Feedback, Rapid Iteration, and Deploy Update with a 1 to 2 hour cycle per feedback loop or new feature">
          <defs>
            <path id="fb-1" d="M 382 46 Q 492 52 514 114" />
            <path id="fb-2" d="M 514 176 Q 496 238 428 244" />
            <path id="fb-3" d="M 212 244 Q 144 238 126 176" />
            <path id="fb-4" d="M 126 114 Q 148 52 258 46" />
          </defs>

          <!-- Subtle outer guide ring -->
          <circle cx="320" cy="145" r="110" fill="none" stroke="rgba(255, 255, 255, 0.1)" stroke-width="1.5" stroke-dasharray="4 5" />

          <!-- Curved clockwise loop arcs -->
          <use href="#fb-1" fill="none" stroke="rgba(160, 245, 231, 0.55)" stroke-width="2.2" />
          <use href="#fb-2" fill="none" stroke="rgba(165, 208, 255, 0.55)" stroke-width="2.2" />
          <use href="#fb-3" fill="none" stroke="rgba(255, 203, 223, 0.55)" stroke-width="2.2" />
          <use href="#fb-4" fill="none" stroke="rgba(160, 245, 231, 0.55)" stroke-width="2.2" />

          <!-- Mildly animated glowing flow dots -->
          <circle r="4" fill="#a0f5e7">
            <animateMotion dur="3.6s" repeatCount="indefinite"><mpath href="#fb-1" /></animateMotion>
          </circle>
          <circle r="4" fill="#a5d0ff">
            <animateMotion dur="3.6s" begin="0.9s" repeatCount="indefinite"><mpath href="#fb-2" /></animateMotion>
          </circle>
          <circle r="4" fill="#ffcbdf">
            <animateMotion dur="3.6s" begin="1.8s" repeatCount="indefinite"><mpath href="#fb-3" /></animateMotion>
          </circle>
          <circle r="4" fill="#a0f5e7">
            <animateMotion dur="3.6s" begin="2.7s" repeatCount="indefinite"><mpath href="#fb-4" /></animateMotion>
          </circle>

          <!-- Centre Hub: 1 to 2 hour cycle -->
          <circle cx="320" cy="145" r="64" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(160, 245, 231, 0.65)" stroke-width="1.6" />
          <text x="320" y="131" text-anchor="middle" fill="#a0f5e7" font-size="14" font-weight="700">1 to 2 hours</text>
          <text x="320" y="150" text-anchor="middle" fill="#ffffff" font-size="10.5">per feedback loop</text>
          <text x="320" y="165" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-size="10.5">or new feature</text>

          <!-- TOP: Live Power App -->
          <g transform="translate(230, 14)">
            <rect width="180" height="52" rx="9" fill="#ffffff" />
            <rect width="180" height="4" rx="2" fill="#a0f5e7" />
            <text x="90" y="25" text-anchor="middle" fill="#0c2340" font-size="12.5" font-weight="700">Live Power App</text>
            <text x="90" y="41" text-anchor="middle" fill="#4c627a" font-size="10">Users test real workflows</text>
          </g>

          <!-- RIGHT: User Feedback -->
          <g transform="translate(448, 118)">
            <rect width="176" height="54" rx="9" fill="rgba(255, 255, 255, 0.1)" stroke="rgba(165, 208, 255, 0.65)" stroke-width="1.3" />
            <text x="88" y="25" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">User Feedback</text>
            <text x="88" y="41" text-anchor="middle" fill="rgba(255,255,255,0.76)" font-size="10">Live notes &amp; feature asks</text>
          </g>

          <!-- BOTTOM: Rapid Iteration -->
          <g transform="translate(204, 218)">
            <rect width="232" height="62" rx="9" fill="rgba(255, 255, 255, 0.1)" stroke="rgba(255, 203, 223, 0.65)" stroke-width="1.3" />
            <text x="116" y="22" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">Rapid Iteration</text>
            <text x="116" y="38" text-anchor="middle" fill="rgba(255,255,255,0.82)" font-size="9.8">Revised Power Platform code</text>
            <text x="116" y="52" text-anchor="middle" fill="rgba(255,255,255,0.74)" font-size="9.5">provided by Office 365 Copilot agent</text>
          </g>

          <!-- LEFT: Deploy Update -->
          <g transform="translate(16, 118)">
            <rect width="176" height="54" rx="9" fill="rgba(255, 255, 255, 0.1)" stroke="rgba(160, 245, 231, 0.65)" stroke-width="1.3" />
            <text x="88" y="25" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">Deploy Update</text>
            <text x="88" y="41" text-anchor="middle" fill="rgba(255,255,255,0.76)" font-size="10">Published live same day</text>
          </g>
        </svg>
      </div>
    `;
  }

  const bpAutoToggle = document.getElementById('bpAutoToggle');
  const stepDurations = [7500, 11200, 8500, 8500];
  let currentBpIdx = 0;
  let bpAutoTimer = null;
  let bpUserInteracted = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let bpInView = false;

  function syncBpToggleUi() {
    if (!bpAutoToggle) return;
    bpAutoToggle.textContent = bpUserInteracted ? 'Resume auto-advance' : 'Pause auto-advance';
    bpAutoToggle.setAttribute('aria-pressed', String(bpUserInteracted));
  }

  if (bpAutoToggle) {
    syncBpToggleUi();
    bpAutoToggle.addEventListener('click', () => {
      bpUserInteracted = !bpUserInteracted;
      syncBpToggleUi();
      if (bpUserInteracted) {
        clearBpAutoTimer();
        clearProtoTimer();
      } else {
        scheduleNextBp();
      }
    });
  }

  function clearBpAutoTimer() {
    if (bpAutoTimer) {
      clearTimeout(bpAutoTimer);
      bpAutoTimer = null;
    }
  }

  function scheduleNextBp() {
    clearBpAutoTimer();
    if (bpUserInteracted || !bpInView) return;
    const wait = stepDurations[currentBpIdx] || 8000;
    bpAutoTimer = setTimeout(() => {
      if (!bpUserInteracted && bpInView) {
        renderStage((currentBpIdx + 1) % BLUEPRINT_STAGES.length);
      }
    }, wait);
  }

  function renderStage(idx) {
    currentBpIdx = idx;
    clearProtoTimer();
    clearBpAutoTimer();
    const bp = BLUEPRINT_STAGES[idx];
    tabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    const bodyHtml = bp.prototypeMockup
      ? buildGdsPrototypeHtml()
      : bp.buildDiagram
        ? buildPowerPlatformDiagramHtml()
        : bp.loopDiagram
          ? buildFeedbackLoopDiagramHtml()
          : `<div class="bp-artifacts">
              ${bp.artifacts
                .map((a) => `<div class="bp-artifact"><small>${a.label}</small><strong>${a.value}</strong></div>`)
                .join('')}
            </div>`;

    stage.innerHTML = `
      <div>
        <span class="pill-tag tag-pink">${bp.tag}</span>
        <h3 class="bp-stage-title">${bp.title}</h3>
        <p class="bp-stage-desc">${bp.desc}</p>
      </div>
      ${bodyHtml}
    `;

    if (bp.prototypeMockup) {
      const proto = stage.querySelector('.gds-proto-browser');
      const screens = proto.querySelectorAll('.gds-proto-screen');
      const nextBtns = proto.querySelectorAll('[data-proto-next]');
      const cursor = proto.querySelector('#gdsProtoCursor');
      const clickTargets = [
        { x: '22%', y: '88%' }, // Save sizing & add to Roadmap
        { x: '84%', y: '41%' }, // Send batch to Sign off
        { x: '21%', y: '81%' }  // Approve for roadmap
      ];
      let activeScreen = 0;
      let moveTimer = null;
      let clickTimer = null;

      function clearCursorTimers() {
        if (moveTimer) clearTimeout(moveTimer);
        if (clickTimer) clearTimeout(clickTimer);
        moveTimer = null;
        clickTimer = null;
      }

      function showProtoScreen(sIdx, autoCycle = true) {
        clearCursorTimers();
        activeScreen = sIdx;
        screens.forEach((el, i) => el.classList.toggle('is-active', i === sIdx));

        if (cursor) {
          cursor.classList.remove('is-visible', 'is-clicking');
          cursor.style.left = '54%';
          cursor.style.top = '66%';
        }

        if (autoCycle && cursor) {
          const target = clickTargets[sIdx] || { x: '30%', y: '80%' };
          moveTimer = setTimeout(() => {
            cursor.classList.add('is-visible');
            cursor.style.left = target.x;
            cursor.style.top = target.y;
          }, 1700);
          clickTimer = setTimeout(() => {
            cursor.classList.add('is-clicking');
          }, 2900);
        }
      }

      nextBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          bpUserInteracted = true;
          clearBpAutoTimer();
          clearProtoTimer();
          clearCursorTimers();
          showProtoScreen(Number(btn.dataset.protoNext), false);
        });
      });

      showProtoScreen(0, true);
      protoTimer = setInterval(() => {
        showProtoScreen((activeScreen + 1) % screens.length, true);
      }, 3600);
    }

    scheduleNextBp();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      bpUserInteracted = true;
      syncBpToggleUi();
      clearBpAutoTimer();
      renderStage(idx);
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (idx + 1) % tabs.length;
        bpUserInteracted = true;
        syncBpToggleUi();
        renderStage(next);
        tabs[next].focus();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (idx - 1 + tabs.length) % tabs.length;
        bpUserInteracted = true;
        syncBpToggleUi();
        renderStage(prev);
        tabs[prev].focus();
      }
    });
  });

  const section = document.getElementById('how-we-built-it');
  if (section && 'IntersectionObserver' in window) {
    const bpObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          bpInView = entry.isIntersecting;
          if (bpInView && !bpUserInteracted) {
            scheduleNextBp();
          } else {
            clearBpAutoTimer();
          }
        });
      },
      { threshold: 0.25 }
    );
    bpObserver.observe(section);
  } else {
    bpInView = true;
  }

  renderStage(0);
}

function initVideoModal() {
  const modal = document.getElementById('videoModal');
  const stage = document.getElementById('videoStage');
  const beatsWrap = document.getElementById('videoBeats');
  const playToggle = document.getElementById('videoPlayToggle');
  const playLabel = document.getElementById('videoPlayLabel');
  const closeBtn = document.getElementById('closeVideoBtn');

  let currentBeat = 0;
  let playing = true;
  let interval = null;

  function renderBeat(idx) {
    currentBeat = idx;
    const beat = VIDEO_BEATS[idx];
    stage.innerHTML = `
      <div>
        <span class="video-beat-time">${beat.time}</span>
        <h4>${beat.title}</h4>
        <p>${beat.text}</p>
      </div>
      <div>
        <img src="${beat.img}" alt="${beat.title}" />
      </div>
    `;
    beatsWrap.querySelectorAll('.video-beat-btn').forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
    });
  }

  beatsWrap.innerHTML = VIDEO_BEATS.map(
    (b, i) => `<button class="video-beat-btn ${i === 0 ? 'is-active' : ''}" data-beat="${i}" type="button">${b.label}</button>`
  ).join('');

  beatsWrap.querySelectorAll('.video-beat-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      renderBeat(i);
      restartFilmTimer();
    });
  });

  function restartFilmTimer() {
    clearInterval(interval);
    if (!playing) return;
    interval = setInterval(() => {
      renderBeat((currentBeat + 1) % VIDEO_BEATS.length);
    }, 4200);
  }

  function openModal() {
    modal.hidden = false;
    playing = true;
    playLabel.textContent = 'Pause film';
    renderBeat(0);
    restartFilmTimer();
  }

  function closeModal() {
    modal.hidden = true;
    clearInterval(interval);
  }

  const headerBtn = document.getElementById('openVideoBtnHeader');
  const heroBtn = document.getElementById('openVideoBtnHero');
  if (headerBtn) headerBtn.addEventListener('click', openModal);
  if (heroBtn) heroBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  playToggle.addEventListener('click', () => {
    playing = !playing;
    playLabel.textContent = playing ? 'Pause film' : 'Resume film';
    if (playing) restartFilmTimer();
    else clearInterval(interval);
  });
}

function initRevealAndCounters() {
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));

  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let start = null;
    const duration = 900;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

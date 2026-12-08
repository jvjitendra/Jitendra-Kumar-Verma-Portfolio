/**
 * Structured Knowledge Base & Intent Engine for Jitendra Kumar Verma's
 * Personal Software Engineering AI.
 *
 * Grounded strictly in verified portfolio facts. Never invents metrics
 * or leaks external/unverified information.
 */

export const SUGGESTED_PROMPTS = [
  'Summarize Marvedge internship',
  'Individual vs. team contributions',
  'GIF Compressor benchmark',
  'Security & CSP architecture',
  'Core tech stack & skills',
  'Interview prep: hardest bug',
];

export const KNOWLEDGE_BASE = {
  profile: {
    name: 'Jitendra Kumar Verma',
    role: 'Full-Stack Developer Intern @ Marvedge | Software Engineer',
    university: 'Chandigarh University',
    degree: 'B.E. in Computer Science & Engineering (CSE — LEET)',
    languagesSpoken: ['Hindi', 'English', 'Punjabi', 'Odia', 'Bengali'],
    education: [
      {
        level: 'B.E. in Computer Science & Engineering (LEET)',
        institution: 'Chandigarh University',
        score: '7.32 / 10 CGPA',
        highlights: '4-semester Class Representative (CR), Top 10, Zero Backlogs',
      },
      {
        level: 'Diploma in AIET',
        institution: 'Diploma Engineering',
        score: '71.81%',
        highlights: '6-semester Class Representative (CR), Top 5',
      },
      {
        level: 'Class X',
        institution: 'Secondary School',
        score: '8.2 / 10',
        highlights: 'Gandhi House Captain & Head, Top 5',
      },
    ],
    certifications: [
      'Cloud Computing (Elite) — NPTEL • IIT Kharagpur',
      'Foundation of Cloud IoT & Edge Machine Learning (Elite) — NPTEL • IIT Kanpur',
      'Internet of Things: Design Concepts and Use Cases — NITTTR Chandigarh • SWAYAM',
      'Databases & SQL for Data Science with Python (Honours) — Coursera',
      'Introduction to Databases — Meta • Coursera',
      'Programming for Everybody (Python) — University of Michigan • Coursera',
    ],
    projects: [
      {
        title: 'DevPilot',
        detail: 'Deterministic AST-driven code & developer workflow engine.',
      },
      {
        title: 'Vaani AI Workspace',
        detail: 'Voice-first AI workspace for real-time transcription, synthesis, and task execution.',
      },
      {
        title: 'TaskFlow',
        detail: 'Full-stack task and workflow management platform.',
      },
      {
        title: 'Flipkart Sales Intelligence Dashboard',
        detail: 'Interactive analytics dashboard for e-commerce sales intelligence.',
      },
      {
        title: 'AI-Driven ID Verification & Card Synthesis',
        detail: 'Automated ID verification and synthetic card generation pipeline.',
      },
      {
        title: 'Student Attendance & User Management REST API',
        detail: 'Scalable REST API with authentication, role-based access, and attendance tracking.',
      },
    ],
    skills: {
      languages: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
      frontend: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'HTML5 Video', 'Canvas APIs'],
      backendAndApis: ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'SQLAlchemy', 'Web Workers'],
      testingAndSecurity: ['Pytest', 'Vitest (JSDOM & Node suites)', 'Browser Smoke Testing', 'CSP Nonce & strict-dynamic', 'JWT & Argon2', 'Git / GitHub'],
    },
  },
  internship: {
    company: 'Marvedge',
    role: 'Full-Stack Developer Intern',
    period: 'November 2026 – Present',
    individualContributions: [
      {
        title: 'MP4 to GIF Converter',
        detail:
          'Built client-side MP4-to-GIF conversion pipeline using HTML5 Video, Canvas APIs, and Web Workers so frame extraction and encoding stay off the main UI thread.',
      },
      {
        title: 'GIF Compressor',
        detail:
          'Implemented client-side GIF optimization. In a specific sample benchmark, a 450.4 KB GIF was compressed to 61.2 KB (~86% smaller) — this is a specific sample result, not a universal guarantee, as compression ratio depends on frame count, dimensions, and color complexity.',
      },
      {
        title: 'Favicon Generator',
        detail:
          'Developed multi-size favicon generation tooling with clean client-side canvas rendering and export.',
      },
    ],
    sharedTeamContributions: [
      {
        title: 'Shared Video Core',
        detail:
          'Collaborated on the shared video processing core powering media tools across the suite, standardizing frame-stepping, memory cleanup, and worker messaging.',
      },
      {
        title: 'QA & Engineering',
        detail:
          'Contributed to TypeScript type safety, Vitest unit/integration suites (both JSDOM and Node environments), and browser smoke testing.',
      },
      {
        title: 'Security & Privacy',
        detail:
          'Worked within strict security & privacy guardrails: per-request CSP nonce, strict-dynamic script policy, dedicated worker/media CSP directives, and privacy-first analytics consent.',
      },
    ],
  },
  interviewPrep: {
    hardestChallenge:
      'Keeping browser-based video-to-GIF processing responsive without freezing the UI thread. Offloading frame decoding/encoding to Web Workers and carefully managing Canvas/Blob memory lifecycles solved main-thread jank.',
    whyClientSide:
      'Client-side processing via HTML5 Video, Canvas APIs, and Web Workers keeps user media on-device (privacy-first) and eliminates server-side transcoding bottlenecks.',
    testingApproach:
      'Combining fast Vitest suites (JSDOM for UI/DOM behavior, Node for pure logic) with browser smoke testing to catch real-world codec, Canvas, and CSP edge cases.',
  },
};

/**
 * Generates a structured, markdown-formatted response for a user query.
 * Supports natural-language questions, follow-ups, and graceful fallback.
 */
export function generateEngineeringResponse(query, history = []) {
  const q = (query || '').trim().toLowerCase();

  if (!q) {
    return {
      text: 'Ask me anything about **my engineering work** — my **Marvedge internship**, **individual vs. team contributions**, **tech stack**, or **interview prep**.',
      followUps: SUGGESTED_PROMPTS.slice(0, 3),
    };
  }

  // Greeting
  if (/^(hi|hello|hey|yo|greetings)\b/.test(q)) {
    return {
      text: [
        '### Hi! I’m Jitendra’s Engineering AI',
        'I can walk you through Jitendra’s verified engineering work:',
        '- **Marvedge Internship** (Nov 2026 – Present): MP4 to GIF, GIF Compressor, Favicon Generator, Shared Video Core',
        '- **Individual vs. Team Contributions**: Clear ownership breakdown',
        '- **Tech Stack**: Python, FastAPI, React, TypeScript, Next.js, Vite, Web Workers, Vitest',
        '- **Security & QA**: Per-request CSP nonce, `strict-dynamic`, Vitest JSDOM & Node suites',
      ].join('\n'),
      followUps: ['Summarize Marvedge internship', 'Individual vs. team contributions', 'Core tech stack & skills'],
    };
  }

  // Individual vs Team Contributions
  if (
    q.includes('individual') ||
    q.includes('team') ||
    q.includes('shared') ||
    q.includes('ownership') ||
    q.includes('contribution')
  ) {
    const ind = KNOWLEDGE_BASE.internship.individualContributions
      .map((item) => `- **${item.title}**: ${item.detail}`)
      .join('\n');
    const team = KNOWLEDGE_BASE.internship.sharedTeamContributions
      .map((item) => `- **${item.title}**: ${item.detail}`)
      .join('\n');

    return {
      text: [
        '### Individual vs. Shared/Team Contributions (Marvedge)',
        '**Individual Contributions:**',
        ind,
        '',
        '**Shared / Team Contributions:**',
        team,
      ].join('\n'),
      followUps: ['GIF Compressor benchmark', 'Security & CSP architecture', 'Interview prep: hardest bug'],
    };
  }

  // GIF Compressor / Benchmark
  if (q.includes('gif') || q.includes('compressor') || q.includes('benchmark') || q.includes('mp4')) {
    return {
      text: [
        '### Media Tools & Sample Benchmark',
        '- **MP4 to GIF**: Client-side conversion using **HTML5 Video**, **Canvas APIs**, and **Web Workers** to keep the UI responsive.',
        '- **GIF Compressor**: In a specific sample benchmark, a **450.4 KB** GIF was compressed down to **61.2 KB** (**~86% smaller**).',
        '- **Important note**: That ~86% reduction is a **specific sample result**, not a universal guarantee — actual savings vary by frame rate, resolution, and palette complexity.',
      ].join('\n'),
      followUps: ['Individual vs. team contributions', 'Why client-side processing?', 'Core tech stack & skills'],
    };
  }

  // Security & Privacy / CSP
  if (q.includes('security') || q.includes('csp') || q.includes('nonce') || q.includes('privacy') || q.includes('analytics')) {
    return {
      text: [
        '### Security & Privacy Architecture (Marvedge)',
        '- **Per-request CSP Nonce & `strict-dynamic`**: Ensures only server-authorized scripts execute.',
        '- **Worker & Media CSP**: Dedicated Content Security Policy rules for Web Workers and media/blob URLs used by client-side tools.',
        '- **Analytics Privacy & Consent**: Privacy-first analytics gated behind explicit user consent.',
      ].join('\n'),
      followUps: ['QA & testing approach', 'Individual vs. team contributions', 'Summarize Marvedge internship'],
    };
  }

  // QA & Testing
  if (q.includes('qa') || q.includes('test') || q.includes('vitest') || q.includes('jsdom') || q.includes('smoke')) {
    return {
      text: [
        '### QA & Engineering Practices',
        '- **TypeScript**: Strong typing across media pipelines and UI components.',
        '- **Vitest (JSDOM & Node suites)**: Unit and integration tests covering both DOM/browser-like behavior and pure Node logic.',
        '- **Browser Smoke Testing**: End-to-end verification of real codec, Canvas, and CSP behavior.',
      ].join('\n'),
      followUps: ['Security & CSP architecture', 'Interview prep: hardest bug', 'Core tech stack & skills'],
    };
  }

  // Marvedge Internship Overview
  if (q.includes('marvedge') || q.includes('intern') || q.includes('experience') || q.includes('work')) {
    return {
      text: [
        '### Marvedge — Software Development Intern (Nov 2026 – Present)',
        '**Individual Ownership:**',
        '- **MP4 to GIF**, **GIF Compressor** (sample benchmark: 450.4 KB → 61.2 KB, ~86% smaller), and **Favicon Generator**.',
        '**Shared / Team Engineering:**',
        '- **Shared Video Core** powering client-side media tools.',
        '- **QA & Engineering**: TypeScript, Vitest (JSDOM & Node suites), browser smoke testing.',
        '- **Security & Privacy**: Per-request CSP nonce, `strict-dynamic`, worker/media CSP, analytics privacy/consent.',
      ].join('\n'),
      followUps: ['Individual vs. team contributions', 'Security & CSP architecture', 'GIF Compressor benchmark'],
    };
  }

  // Skills & Tech Stack
  if (
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('tech') ||
    q.includes('python') ||
    q.includes('react') ||
    q.includes('fastapi') ||
    q.includes('typescript')
  ) {
    const { skills } = KNOWLEDGE_BASE.profile;
    return {
      text: [
        '### Verified Technical Stack',
        `- **Languages**: ${skills.languages.join(', ')}`,
        `- **Frontend & Media APIs**: ${skills.frontend.join(', ')}`,
        `- **Backend & APIs**: ${skills.backendAndApis.join(', ')}`,
        `- **Testing & Security**: ${skills.testingAndSecurity.join(', ')}`,
        `- **Spoken Languages**: ${KNOWLEDGE_BASE.profile.languagesSpoken.join(', ')}`,
      ].join('\n'),
      followUps: ['Summarize Marvedge internship', 'QA & testing approach', 'Academic background'],
    };
  }

  // Projects
  if (
    q.includes('project') ||
    q.includes('devpilot') ||
    q.includes('vaani') ||
    q.includes('taskflow') ||
    q.includes('flipkart') ||
    q.includes('verification') ||
    q.includes('attendance')
  ) {
    const projectLines = KNOWLEDGE_BASE.profile.projects.map(
      (p) => `- **${p.title}**: ${p.detail}`
    );
    return {
      text: ['### Featured Projects (6)', ...projectLines].join('\n'),
      followUps: ['Summarize Marvedge internship', 'Core tech stack & skills', 'Education & certifications'],
    };
  }

  // Certifications
  if (
    q.includes('certif') ||
    q.includes('nptel') ||
    q.includes('coursera') ||
    q.includes('swayam') ||
    q.includes('kharagpur') ||
    q.includes('kanpur') ||
    q.includes('meta')
  ) {
    const certLines = KNOWLEDGE_BASE.profile.certifications.map((c) => `- ${c}`);
    return {
      text: ['### Verified Certifications (6)', ...certLines].join('\n'),
      followUps: ['Academic background', 'Featured projects', 'Core tech stack & skills'],
    };
  }

  // Spoken Languages
  if (q.includes('language') || q.includes('hindi') || q.includes('punjabi') || q.includes('odia') || q.includes('bengali')) {
    return {
      text: [
        '### Languages',
        `- **Spoken Languages**: ${KNOWLEDGE_BASE.profile.languagesSpoken.join(', ')}`,
        `- **Programming Languages**: ${KNOWLEDGE_BASE.profile.skills.languages.join(', ')}`,
      ].join('\n'),
      followUps: ['Academic background', 'Core tech stack & skills'],
    };
  }

  // Education / Personal
  if (
    q.includes('education') ||
    q.includes('university') ||
    q.includes('chandigarh') ||
    q.includes('cse') ||
    q.includes('diploma') ||
    q.includes('aiet') ||
    q.includes('cgpa') ||
    q.includes('class x') ||
    q.includes('who is')
  ) {
    const eduLines = KNOWLEDGE_BASE.profile.education.map(
      (e) => `- **${e.level}** (${e.institution}): **${e.score}** — ${e.highlights}`
    );
    return {
      text: [
        '### Personal & Academic Profile',
        `- **Name**: ${KNOWLEDGE_BASE.profile.name}`,
        `- **Current Role**: ${KNOWLEDGE_BASE.profile.role}`,
        ...eduLines,
        `- **Languages**: ${KNOWLEDGE_BASE.profile.languagesSpoken.join(', ')}`,
      ].join('\n'),
      followUps: ['Verified Certifications', 'Core tech stack & skills', 'Summarize Marvedge internship'],
    };
  }

  // Interview Prep / Follow-ups
  if (q.includes('interview') || q.includes('hardest') || q.includes('bug') || q.includes('challenge') || q.includes('why client')) {
    return {
      text: [
        '### Interview Prep Highlights',
        `- **Hardest Technical Challenge**: ${KNOWLEDGE_BASE.interviewPrep.hardestChallenge}`,
        `- **Why Client-Side Media?**: ${KNOWLEDGE_BASE.interviewPrep.whyClientSide}`,
        `- **Testing Strategy**: ${KNOWLEDGE_BASE.interviewPrep.testingApproach}`,
      ].join('\n'),
      followUps: ['GIF Compressor benchmark', 'Security & CSP architecture', 'QA & testing approach'],
    };
  }

  // Follow-up context check ("tell me more", "explain that", "details")
  if (/^(more|explain|details|elaborate|why|how)\b/.test(q) && history.length > 0) {
    return {
      text: [
        '### Deeper Engineering Context',
        '- **Architecture**: Client-side media tools use **HTML5 Video** + **Canvas APIs** + **Web Workers** so heavy frame encoding never blocks the main thread.',
        '- **Verification**: Backed by **TypeScript**, **Vitest (JSDOM & Node suites)**, and **browser smoke testing**.',
        '- **Security**: Protected with **per-request CSP nonces**, `strict-dynamic`, and worker/media CSP rules.',
      ].join('\n'),
      followUps: ['Individual vs. team contributions', 'Core tech stack & skills'],
    };
  }

  // Graceful fallback (never invent facts)
  return {
    text: [
      '### Information Not Available',
      'I only answer from **Jitendra Kumar Verma’s verified portfolio & engineering profile**, and I don’t have verified details on that specific topic.',
      'Try asking about:',
      '- **Marvedge Internship** (MP4 to GIF, GIF Compressor, Favicon Generator, Shared Video Core)',
      '- **Individual vs. Team Contributions**',
      '- **Tech Stack** (Python, FastAPI, React, TypeScript, Next.js, Vite, Web Workers, Vitest)',
      '- **Security & QA** (CSP nonces, `strict-dynamic`, JSDOM/Node Vitest suites)',
    ].join('\n'),
    followUps: SUGGESTED_PROMPTS.slice(0, 3),
  };
}

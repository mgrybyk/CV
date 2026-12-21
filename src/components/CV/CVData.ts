export const CVData = {
  name: 'Mykola Grybyk',
  location: 'Amsterdam, Netherlands',
  email: import.meta.env.DEV ? 'mgrybyk@stub.com' : import.meta.env.VITE_CV_EMAIL,
  contacts: [
    { text: 'linkedin.com/in/mykola-grybyk', href: 'https://www.linkedin.com/in/mykola-grybyk' },
    { text: 'github.com/mgrybyk', href: 'https://github.com/mgrybyk' }
  ],
  summary: [
    'Senior Software Engineer with 15+ years of experience.',
    'I work mostly with TypeScript, React and Node.js. My recent work includes AI-assisted research applications, shared component libraries and engineering infrastructure.',
    'My background spans full-stack development, developer tooling, test automation and open-source software.'
  ],
  languages: 'English, Ukrainian, Russian',
  skills: [
    {
      label: 'Languages and frameworks',
      technologies: 'TypeScript, JavaScript, React, Node.js, Java, Spring Boot'
    },
    { label: 'Frontend', technologies: 'TanStack Query, Next.js, Storybook, Vite' },
    { label: 'Testing', technologies: 'Playwright, Vitest, WebdriverIO' },
    { label: 'Infrastructure', technologies: 'GitHub Actions, AWS, Docker, Kubernetes, PostgreSQL' }
  ],
  workingHistoryMain: [
    {
      mainTitle: 'Elsevier',
      subTitle: 'Senior Full Stack Engineer',
      subStrings: ['Sep 2021 - present | Amsterdam, Netherlands'],
      list: [
        'Developed features for LeapSpace and Scopus AI, including scientific search, citation and research workflows.',
        'Worked primarily on React applications and Node.js middleware, with contributions to Java and Spring Boot services.',
        'Decoupled frontend deployment, making CI/CD approximately 3x faster and reducing application load times from minutes to seconds for users in remote regions.',
        'Reduced the main application bundle from 30 MiB to 600 KiB and the component library bundle from 4 MiB to 20 KiB.',
        'Contributed to a shared design system used by 5+ engineering teams.',
        'Led the migration from Jenkins to GitHub Actions across 5+ teams.',
        'Built Playwright integration tests with mocked backend services, visual regression coverage and automated accessibility checks.',
        'Modernised a legacy Node.js application and resolved over 100 security findings.'
      ]
    },
    {
      mainTitle: 'ServiceHouse',
      subTitle: 'Senior Software Development Engineer in Test',
      subStrings: ['Jul 2020 - Jul 2021 | Amsterdam, Netherlands'],
      list: [
        'Established automated testing for integration and end-to-end workflows.',
        'Integrated static analysis and automated tests into pull request and CI/CD workflows.',
        'Mentored developers on testing practices and adoption.'
      ]
    },
    {
      mainTitle: 'Ciklum',
      subTitle: 'Senior Software Development Engineer in Test',
      subStrings: ['Apr 2018 - Mar 2020 | Malaga, Spain', 'MoPlay betting platform'],
      list: [
        'Built a local mobile device farm using Selenium Grid for automated testing on real devices.',
        'Led five automation engineers, providing technical mentoring and establishing testing standards.'
      ]
    },
    {
      mainTitle: 'Micro Focus',
      subTitle: 'Senior QA Automation Engineer',
      subStrings: ['Jan 2012 - Apr 2018 | Kyiv, Ukraine', 'Deployment Automation'],
      list: [
        'Built CI infrastructure for a legacy product, including a physical server room, saving two person-days per week across development teams.',
        'Created a one-click installation tool used over 10,000 times, reducing deployment work by two hours per installation.',
        'Built a staging environment dashboard and automated installation, reducing setup time from one day to one or two hours.',
        'Implemented 2,500+ automated tests across multiple operating systems and browsers.'
      ]
    }
  ],
  workingHistoryOld: [
    {
      mainTitle: 'Wincor-Nixdorf',
      subTitle: 'Junior QA Engineer',
      subStrings: ['Sep 2010 - Dec 2011 | Kyiv, Ukraine', 'Namos'],
      list: [
        'Built a C# tool for test data generation, maintained the internal QA lab and gained experience with MSSQL debugging.'
      ]
    }
  ],
  projects: [
    {
      mainTitle: 'node-tunnel and dirka-mobile',
      paragraphs: [
        'Reverse TCP tunnel for accessing services behind NAT through a public relay server, with a companion mobile client.'
      ],
      links: [
        { text: 'node-tunnel', href: 'https://github.com/mgrybyk/node-tunnel' },
        { text: 'dirka-mobile', href: 'https://github.com/mgrybyk/dirka-mobile' }
      ]
    },
    {
      mainTitle: 'WebdriverIO',
      paragraphs: [
        'Former active contributor and core maintainer. Added features, reviewed code and fixed bugs.'
      ],
      links: [
        { text: 'WebdriverIO repository', href: 'https://github.com/webdriverio/webdriverio' }
      ]
    },
    {
      mainTitle: 'Cryptocurrency trading platform',
      subStrings: ['May 2024 - Dec 2024'],
      paragraphs: [
        'Built a decision engine, market data collector and trade execution service with WebSocket communication. Developed a Vue dashboard for real-time charts and strategy analytics.'
      ]
    }
  ],
  educationHistory: [
    {
      mainTitle: 'Galytska Academy',
      subTitle: 'Bachelor, Computer Science',
      subStrings: ['Jul 2011 - Dec 2012']
    },
    {
      mainTitle: 'National Technical University of Ukraine (KPI)',
      subTitle: 'Computer Science',
      subStrings: ['Sep 2006 - May 2009']
    }
  ],
  certification: {
    name: 'ISTQB® Certified Tester, Foundation Level',
    date: 'Feb 2015',
    link: { text: 'Certificate', href: '/files/ISTQB_Mykola_Grybyk.pdf' }
  }
}

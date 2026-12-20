export const getPersonJsonLd = () => {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Person',
    name: 'Mrudhulraj Natarajan',
    givenName: 'Mrudhulraj',
    familyName: 'Natarajan',
    jobTitle: 'Systems & AI Engineer',
    description:
      'Systems and AI Engineer pursuing an MS in Computer Science at UC Irvine. Previously Software Engineer 2 at Cohesity, Open-Source Contributor at Apache Texera, and Research Intern at Ericsson.',
    email: 'mailto:mrudhuln@uci.edu',
    image: '/static/images/avatar.jpg',
    sameAs: [
      'https://www.linkedin.com/in/mrudhulraj-natarajan/',
      'https://github.com/Mrudhulraj',
      'https://leetcode.com/u/mrudhul_raj/',
      'https://scholar.google.com/citations?user=5fr4FuUAAAAJ&hl=en&oi=sra'
    ],
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'University of California, Irvine',
        url: 'https://uci.edu/'
      },
      {
        '@type': 'EducationalOrganization',
        name: 'PES University',
        url: 'https://pes.edu/'
      }
    ],
    knowsAbout: [
      'Distributed Systems',
      'Database Internals',
      'LLM Inference Optimization',
      'GPU Programming (CUDA / Triton)',
      'AI Agents & MCP',
      'Golang',
      'C++',
      'Python',
      'Kubernetes'
    ]
  };
};

import ToolsGrid from '../../components/ToolsGrid';
import Base from '../../layouts/Base';

export const metadata = {
  title: 'Experience',
  description:
    'Experience across Apache Texera, Cohesity, and Ericsson — spanning distributed systems, cloud infrastructure, and applied ML.',
  openGraph: {
    title: 'Experience // Mrudhulraj Natarajan'
  }
};

export default function Experience() {
  return (
    <Base
      title="Experience // Mrudhulraj Natarajan"
      tagline="Systems. Scale. Applied ML."
      primaryColor="cyan"
      secondaryColor="purple"
    >
      <p>
        A focused record of my work across{' '}
        <strong>distributed systems engineering</strong>,{' '}
        <strong>open-source infrastructure</strong>, and{' '}
        <strong>applied ML research</strong>.
      </p>

      <p className="text-sm opacity-90">
        Download resumes:{' '}
        <a
          href="/static/pdfs/Mrudhulraj_Natarajan_AI_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          AI / ML Engineer Resume (PDF)
        </a>
        {' · '}
        <a
          href="/static/pdfs/Mrudhulraj_Natarajan_Systems_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Systems Engineer Resume (PDF)
        </a>
      </p>

      <h2>Industry &amp; Open Source</h2>

      <ExperienceItem
        role="Open-Source Contributor"
        org="Apache Texera"
        period="Jul 2026 — Aug 2026"
        stack="Scala, TypeScript, Bash, gRPC, SQL, Kubernetes"
      >
        <li>
          Implemented OAuth 2.0 sign-in for Texera using Google-auth, enabling
          single secure sign-on access for users.
        </li>
        <li>
          Decoupled Texera&apos;s Amber engine from 5+ dependent web microservices
          via well-defined gRPC interfaces, improving developer productivity by 30%
          for standalone Amber engine deployment and testing.
        </li>
        <li>
          Improved developer onboarding with single-run bash scripts, reducing setup
          time from 1 hour to 10 minutes.
        </li>
      </ExperienceItem>

      <ExperienceItem
        role="Software Engineer 2"
        org="Cohesity"
        period="May 2023 — Aug 2025"
        stack="C++, Golang, Django, Python, gRPC, Bazel, Ansible, Datadog, Prometheus, Terraform"
      >
        <li>
          Developed Patch v2.0, replacing legacy shell scripts with declarative
          Terraform and Ansible playbooks supporting granular rollbacks on Fortune
          500 customer clusters, reducing patch time by 40% for 20+ services.
        </li>
        <li>
          Implemented Topo-sort algorithm patch scheduling, enabling
          horizontal-parallel patch execution across 1,000+ nodes.
        </li>
        <li>
          Designed and implemented Golang RESTful APIs for remote cluster
          management, controlling IPMI users, storage devices, and network
          interfaces with 100% elimination of physical access requirements.
        </li>
        <li>
          Owned end-to-end design and deployment of the Django-ORM / LSM-tree
          &ldquo;Reverse Sizing&rdquo; validation tool across &gt;10 Exabytes of
          protected data—improving sizing precision by 15%, identifying 5+ critical
          calculation drift bugs, and saving customers ~$2M cumulatively.
        </li>
        <li>
          Increased automation and throttling testing coverage of M365, AWS, and
          Azure Data-Protection on Virtual Kubernetes clusters from 60% to 96%,
          reducing patch delivery cadence from two weeks to 3 days.
        </li>
      </ExperienceItem>

      <ExperienceItem
        role="Research Intern"
        org="Ericsson"
        period="Aug 2022 — Mar 2023"
        stack="PySpark, Explainable AI (xAI), DuckDB, Kubernetes"
      >
        <li>
          Produced a predictive risk engine to forecast customer attrition, scaling
          from DuckDB-based PoCs to a production PySpark/Kubernetes architecture
          handling telemetry for 500K+ users.
        </li>
        <li>
          Identified top 15 churn drivers in production using a Weibull AFT-based
          survival model by analyzing time-series Survival-SHAP values contributing
          to 80% of model variance.
        </li>
      </ExperienceItem>

      <h2>Tools &amp; Tech Stack</h2>
      <ToolsGrid />

      <h2>Education</h2>

      <ExperienceItem
        role="Master of Computer Science"
        org="University of California, Irvine"
        period="Sep 2025 — Dec 2026"
      >
        <li>
          Coursework: Machine Learning, Transactional Processing, Principles of Data
          Management, AI, Algorithms.
        </li>
      </ExperienceItem>

      <ExperienceItem
        role="B.Tech., Computer Science"
        org="PES University"
        period="Aug 2019 — May 2023"
      >
        <li>
          Coursework: Big Data, AI/ML, Compiler Design, Computer Networks,
          Blockchain, IoT, OS.
        </li>
      </ExperienceItem>
    </Base>
  );
}

function ExperienceItem({ role, org, period, stack, children }) {
  return (
    <div style={{ marginBottom: '1.75rem' }}>
      <h3>
        {role} — <span style={{ opacity: 0.85 }}>{org}</span>
      </h3>
      <p style={{ fontSize: '0.9rem', opacity: 0.75, marginTop: '0.25rem', marginBottom: '0.25rem' }}>
        {period}
        {stack ? ` · ${stack}` : ''}
      </p>
      <ul>{children}</ul>
    </div>
  );
}

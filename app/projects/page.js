import items from '../../data/projects';
import Base from '../../layouts/Base';
import ProjectsClient from './ProjectsClient';

export const metadata = {
  title: 'Projects',
  description:
    'Selected projects across Systems Engineering, Database Internals, GPU Kernels, LLM Inference, and AI Agents.',
  openGraph: {
    title: 'Projects // Mrudhulraj Natarajan'
  }
};

export default function Projects() {
  const total = items.reduce((acc, s) => acc + s.projects.length, 0);

  return (
    <Base
      title="Projects // Mrudhulraj Natarajan"
      tagline="Systems. Inference. Agents."
      primaryColor="cyan"
      secondaryColor="green"
    >
      <p>
        A collection of <strong>{total} projects</strong> across distributed
        systems, database internals, GPU/CPU inference, and AI agents. Filter by
        perspective or view what&apos;s currently <strong>ongoing</strong>.
      </p>
      <ProjectsClient sections={items} />
    </Base>
  );
}

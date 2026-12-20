import Base from '../../layouts/Base';
import AboutClient from './AboutClient';

const description =
  'Mrudhulraj Natarajan is a Systems & AI Engineer pursuing a Master of Computer Science at UC Irvine. Previously a Software Engineer 2 at Cohesity, Open-Source Contributor at Apache Texera, and Research Intern at Ericsson, he builds fault-tolerant distributed infrastructure, database internals, GPU kernels, and low-latency LLM inference systems. He is actively working on CPUInfer (ARM C++20 LLM inference) and an autonomous Python AI coding agent with MCP and subagent support.';

export const metadata = {
  title: 'About Me',
  description,
  openGraph: {
    title: 'About // Mrudhulraj Natarajan',
    description,
    images: ['/static/images/avatar.jpg']
  }
};

export default function About() {
  return (
    <Base
      title="About // Mrudhulraj Natarajan"
      tagline="About Me"
      primaryColor="pink"
      secondaryColor="purple"
    >
      <AboutClient description={description} />
    </Base>
  );
}

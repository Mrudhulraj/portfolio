import Base from '../../layouts/Base';

export const metadata = {
  title: 'Publications',
  description:
    'Peer-reviewed publications and workshop presentations in GPU computing, NLP, and LLM compression.',
  openGraph: {
    title: 'Publications // Mrudhulraj Natarajan'
  }
};

const PUBLICATIONS = [
  {
    title: 'Optimized Closest Pair Computation with CPU-GPU Combined Model',
    venue: 'ICT Sustainable Development (ICT4SD)',
    year: '2022',
    description:
      'Designed and evaluated a hybrid CPU–GPU model using a custom CUDA kernel to solve the 3D Closest Pair of Points problem for 100K+ coordinates, achieving an 8× speedup over NVIDIA native-GPU and Hadoop MapReduce baselines.',
    url: 'https://scholar.google.com/citations?user=5fr4FuUAAAAJ&hl=en&oi=sra'
  },
  {
    title: 'Business Promotion through Instagram using Semi-Supervised Topic Modelling',
    venue: 'International Conference for Convergence in Technology (I2CT)',
    year: '2024',
    description:
      'Applied semi-supervised topic modelling techniques to social media data to surface business promotion insights.',
    url: 'https://scholar.google.com/citations?user=5fr4FuUAAAAJ&hl=en&oi=sra'
  },
  {
    title: 'LLM Compressor for Resource-Constrained Edge Networks',
    venue: 'IWPC Workshop',
    year: '2025',
    description:
      'Presented Attention-Head eviction and FFN pruning techniques deployed via ONNX Runtime, achieving 60% model compression and 2× inference speedup with less than 3% performance degradation.',
    url: 'https://github.com/Mrudhulraj/Profiling-the-Internal-State-of-LLM-Inference/tree/main'
  }
];

export default function Articles() {
  return (
    <Base
      title="Publications // Mrudhulraj Natarajan"
      tagline="Papers. Workshops. Research."
      primaryColor="yellow"
      secondaryColor="pink"
    >
      <p>
        Published research and workshop presentations spanning GPU computing,
        applied NLP, and LLM inference optimization. View the complete profile on{' '}
        <a
          href="https://scholar.google.com/citations?user=5fr4FuUAAAAJ&hl=en&oi=sra"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar
        </a>
        .
      </p>

      <h2>Publications &amp; Presentations</h2>
      <div className="space-y-8">
        {PUBLICATIONS.map((pub) => (
          <div key={pub.title}>
            <h3>
              <a href={pub.url} target="_blank" rel="noopener noreferrer">
                {pub.title}
              </a>
            </h3>
            <p
              className="m-0 text-sm opacity-80"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {pub.venue} · {pub.year}
            </p>
            <p className="mt-2 mb-0">{pub.description}</p>
          </div>
        ))}
      </div>
    </Base>
  );
}

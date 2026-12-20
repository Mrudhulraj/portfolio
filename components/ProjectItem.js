export default function ProjectItem({ project }) {
  return (
    <li className="mb-6">
      <div className="flex flex-wrap items-center gap-2">
        <strong>{project.title}</strong>
        {project.status === 'Ongoing' && (
          <span
            className="rounded px-1.5 py-0.5 text-[0.6875rem] font-medium tracking-wider uppercase"
            style={{
              background: 'rgba(138, 255, 128, 0.14)',
              color: '#8aff80',
              border: '1px solid rgba(138, 255, 128, 0.35)'
            }}
          >
            Ongoing
          </span>
        )}
      </div>

      <div className="mt-1 text-sm">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            code
          </a>
        )}
        {project.presentation && (
          <>
            {project.github ? ' · ' : ''}
            <a
              href={project.presentation}
              target="_blank"
              rel="noopener noreferrer"
            >
              presentation
            </a>
          </>
        )}
        {project.report && (
          <>
            {project.github || project.presentation ? ' · ' : ''}
            <a href={project.report} target="_blank" rel="noopener noreferrer">
              report
            </a>
          </>
        )}
      </div>

      {project.tags && project.tags.length > 0 && (
        <div
          className="mt-1 text-[0.8125rem] opacity-80"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {project.tags.join(' · ')}
        </div>
      )}

      {project.description && (
        <p className="mt-1.5 mb-0">{project.description}</p>
      )}
    </li>
  );
}

'use client';

import React, { useState } from 'react';

import YearSection from '../../components/YearSection';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'systems', label: 'Systems Engineer' },
  { id: 'ai', label: 'AI Engineer' }
];

export default function ProjectsClient({ sections }) {
  const [filter, setFilter] = useState('all');

  const filteredSections = sections
    .map((section) => ({
      ...section,
      projects: section.projects.filter((project) => {
        if (filter === 'all') return true;
        if (filter === 'ongoing') return project.status === 'Ongoing';
        if (filter === 'systems') {
          return project.track === 'systems' || project.track === 'both';
        }
        if (filter === 'ai') {
          return project.track === 'ai' || project.track === 'both';
        }
        return true;
      })
    }))
    .filter((section) => section.projects.length > 0);

  return (
    <>
      <div className="my-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className="cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-200"
              style={{
                borderColor: active
                  ? '#80ffea'
                  : 'rgba(143, 155, 168, 0.3)',
                background: active
                  ? 'rgba(128, 255, 234, 0.14)'
                  : 'transparent',
                color: active ? '#80ffea' : '#8f9ba8'
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {filteredSections.map((section) => (
        <YearSection
          key={section.year}
          year={section.year}
          projects={section.projects}
        />
      ))}
    </>
  );
}

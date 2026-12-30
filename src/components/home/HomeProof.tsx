'use client';
import { useState } from 'react';
import { projects as portfolio } from '@/content/projects';
import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import Button from '@/components/ui/Button';
import Container from '@/components/layout/Container';
import SectionHeader from '@/components/sections/SectionHeader';
import { getService } from '@/content/services';
import type { Project } from '@/content/types';

/**
 * Early proof under the hero: three finished projects, each with its photo, location, type and two lines of
 * the real scope, and one "View project" link. The photo links too but is skipped by the keyboard, so each
 * card is a single tab stop.
 */
export default function HomeProof({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState('Featured');
  const filters = ['Featured', 'All', 'Patio covers', 'Concrete', 'Outdoor living', 'Structures'];
  const rows = selected === 'Featured' ? projects : portfolio.filter(p => {
    if (selected === 'All') return true;
    const label: Record<string, string> = { 'patio-covers': 'Patio covers', remodeling: 'Structures', 'outdoor-living': 'Outdoor living', concrete: 'Concrete', 'stamped-concrete': 'Concrete', 'driveways-walkways': 'Concrete' };
    return label[p.service] === selected;
  });
  return (
    <section id="work" data-home-proof="" aria-label="Completed projects" className="bg-white py-14 text-black md:py-20">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader title="Our work across DFW" text="Choose a project to see the photos, materials and scope." />
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Button href="/projects" variant="link">
              All projects
            </Button>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter completed projects">
          {filters.map(label => <button key={label} type="button" aria-pressed={label === selected} onClick={() => setSelected(label)} className="min-h-11 border border-gray-500 px-4 text-small hover:underline aria-pressed:bg-black aria-pressed:text-white">{label}</button>)}
        </div>
        <p aria-live="polite" className="sr-only">{rows.length} projects shown</p>
        <ul className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {rows.map((p) => {
            const service = getService(p.service);
            return (
              <li key={p.slug} data-proof-card="" className="flex flex-col">
                <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden className="block">
                  <Photo id={p.cover} ratio="4/3" sizes="(max-width: 768px) 100vw, 33vw" hover />
                </Link>
                <p className="mt-4 text-meta text-gray-500">
                  {p.location}
                  {service && ` · ${service.name}`}
                </p>
                <h3 className="mt-1 font-display text-h3">{p.title}</h3>
                <ul className="mt-3 space-y-1.5 text-small text-gray-700">
                  {p.scope.slice(0, 2).map((s) => (
                    <li key={s} className="flex gap-2.5">
                      <span className="mt-[0.6em] h-1 w-1 shrink-0 bg-black" aria-hidden />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <Button href={`/projects/${p.slug}`} variant="link">
                    View project<span className="sr-only">: {p.title}</span>
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

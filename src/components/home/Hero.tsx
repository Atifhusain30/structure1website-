'use client';
import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import { company } from '@/content/company';
import { HERO_PHOTO } from '@/content/home';
import { getProject } from '@/content/projects';
import { divisions, getService } from '@/content/services';

const slides = ['backyard-concrete-patio-kitchen-turf', 'concrete-driveway', 'classic-gable-patio-cover', 'carport'].map(slug => getProject(slug)!);

export default function Hero() {
  const [index, setIndex] = useState(0);
  const job = slides[index];
  const href = `/projects/${job.slug}`;
  return (
    <section data-dark-hero="" className="bg-[#202220] pt-20 text-white">
      <div className="mx-auto grid max-w-site lg:grid-cols-[45%_55%]">
        <div className="hero-copy px-4 py-8 sm:px-6 lg:py-14 lg:pr-12">
          <p className="text-eyebrow text-white/80">Residential construction · Dallas–Fort Worth</p>
          <h1 className="mt-5 font-display text-[clamp(2.45rem,4.5vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.045em]">Home additions &amp; outdoor living.</h1>
          <p className="mt-4 max-w-md text-white/85">Explore patio covers, concrete work and backyard renovations we’ve built across North Texas.</p>
          <div className="my-6 flex flex-wrap items-center gap-4">
            <Button href="#hero-estimate" tone="dark">Get a free estimate</Button>
            <a href="#work" className="inline-flex min-h-11 items-center underline underline-offset-4">See the work</a>
          </div>
          <nav aria-label="Construction services" className="divide-y divide-white/30 border-y border-white/30" data-divisions="">
            {divisions.map(d => (
              <details key={d.label} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 py-2 font-medium">{d.label}<span aria-hidden className="text-xl group-open:rotate-45">+</span></summary>
                {d.slugs.map(slug => <Link key={slug} href={`/services/${slug}`} className="flex min-h-11 items-center justify-between pl-4 text-small underline underline-offset-4">{getService(slug)?.name} ↗</Link>)}
              </details>
            ))}
          </nav>
          <a className="mt-4 inline-flex min-h-11 items-center text-small underline underline-offset-4 lg:hidden" href={`tel:${company.phoneRaw}`}>Call {company.phone}</a>
        </div>
        <div className="flex min-w-0 flex-col bg-black [--focus:white]">
          <Link href={href} tabIndex={-1} aria-hidden className="relative block min-h-[340px] flex-1 sm:min-h-[460px]">
            <Photo key={job.slug} id={job.cover} position={index === 0 ? HERO_PHOTO.position : undefined} ratio="fill" sizes="(min-width:1024px) 55vw, 100vw" priority={index === 0} />
          </Link>
          <div className="flex items-center gap-1 px-4 py-3 sm:px-6">
            <Link href={href} aria-live="polite" className="mr-auto text-small hover:underline"><span className="block text-meta text-white/75">{job.location}</span>{job.title} ↗</Link>
            {[-1,1].map(d => <button type="button" key={d} aria-label={d === 1 ? 'Next project' : 'Previous project'} className="h-12 w-12 shrink-0 border border-white/40 text-xl hover:bg-white hover:text-black" onClick={() => setIndex(i => (i+d+slides.length)%slides.length)}>{d === 1 ? '→' : '←'}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

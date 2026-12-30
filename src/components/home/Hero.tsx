'use client';
import { useState } from 'react';
import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import { HERO_PHOTO } from '@/content/home';
import { getProject } from '@/content/projects';

const slides = ['backyard-concrete-patio-kitchen-turf', 'concrete-driveway', 'classic-gable-patio-cover', 'carport'].map(slug => getProject(slug)!);

export default function Hero({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const job = slides[index];
  const href = `/projects/${job.slug}`;
  return (
    <section data-estimate-hero="" className="mx-auto grid max-w-[1296px] pt-16 md:mb-8 md:w-[90%] md:pt-24 lg:grid-cols-[55%_45%] lg:pt-28">
      <div className="relative isolate flex min-h-[240px] flex-col justify-end overflow-hidden bg-black px-5 py-7 text-white [--focus:white] sm:min-h-[360px] lg:px-[7%] lg:pb-8">
        <div className="absolute inset-0 -z-10">
          <Photo key={job.slug} id={job.cover} position={index === 0 ? HERO_PHOTO.position : undefined} ratio="fill" sizes="(min-width:1024px) 55vw, 100vw" priority={index === 0} />
          <div className="absolute inset-0 bg-[linear-gradient(transparent_5%,rgba(0,0,0,.72)_61%,rgba(0,0,0,.9))] lg:bg-[linear-gradient(transparent_22%,rgba(0,0,0,.72)_62%,rgba(0,0,0,.9))]" />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[.14em] lg:text-xs">Dallas–Fort Worth · Residential construction</p>
        <h1 className="mt-2 text-[clamp(1.875rem,9vw,3.5rem)] font-bold leading-[1.06] tracking-[-.055em] lg:mt-4 lg:text-[clamp(2.7rem,4.4vw,4rem)]">Home additions &amp; outdoor living.</h1>
        <div className="mt-7 hidden items-center border-t border-white/50 pt-3 lg:flex">
          <Link href={href} aria-live="polite" className="mr-auto text-sm hover:underline">{index === 0 ? 'Backyard renovation · Dallas–Fort Worth' : job.title}</Link>
          {[-1,1].map(d => <button type="button" key={d} aria-label={d === 1 ? 'Next project' : 'Previous project'} className="h-11 w-11 shrink-0 text-2xl hover:bg-white hover:text-black" onClick={() => setIndex(i => (i+d+slides.length)%slides.length)}>{d === 1 ? '→' : '←'}</button>)}
        </div>
      </div>
      {children}
    </section>
  );
}

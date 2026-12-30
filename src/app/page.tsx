import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import HomeProof from '@/components/home/HomeProof';
import Section from '@/components/layout/Section';
import SectionHeader from '@/components/sections/SectionHeader';
import TrustBar from '@/components/sections/TrustBar';
import EstimateForm from '@/components/forms/EstimateForm';
import Financing from '@/components/home/Financing';
import Link from 'next/link';
import ReelStrip from '@/components/sections/ReelStrip';
import JobSiteBackdrop from '@/components/sections/JobSiteBackdrop';
import ProjectFeature from '@/components/sections/ProjectFeature';
import ProcessSteps from '@/components/sections/ProcessSteps';
import Testimonials from '@/components/sections/Testimonials';
import ServiceAreaGrid from '@/components/sections/ServiceAreaGrid';
import CTASection from '@/components/sections/CTASection';
import Photo from '@/components/ui/Photo';
import Button from '@/components/ui/Button';
import { services, divisions, getService } from '@/content/services';
import { reels } from '@/content/reels';
import { why } from '@/content/trust';
import { company } from '@/content/company';
import { HOME_FEATURE, homeProofProjects } from '@/content/home';

export const metadata: Metadata = { title: { absolute: 'Structure1 Builds | DFW Home Additions, Patios & Concrete' }, description: 'Explore Dallas–Fort Worth residential construction projects, from patio covers and concrete driveways to outdoor kitchens. Plan landscaping, fencing or a home addition.', alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <Hero>
        <div id="hero-estimate" tabIndex={-1} className="min-w-0 scroll-mt-20 bg-[#f3f4f1] px-5 py-7 text-[#191c1b] lg:px-[3.6vw] lg:py-9 2xl:px-[52px]">
          <h2 className="text-3xl font-semibold leading-tight tracking-[-.04em] lg:text-[38px]">Get a free estimate</h2>
          <p className="mb-5 mt-2 text-base text-gray-700">Tell us what you’re planning. We’ll follow up to discuss your project.</p>
          <EstimateForm compact cta="Request my free estimate" />
        </div>
      </Hero>
      <section id="financing" className="scroll-mt-20 bg-[#1c201f] py-8 text-white [--focus:white]">
        <div className="mx-auto flex max-w-[1296px] flex-col items-start gap-5 px-5 md:w-[90%] md:flex-row md:items-center md:justify-between md:px-0">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Financing for your project</h2>
            <p className="mt-2 text-[15px]">Financing through Lyon Financial may be available for eligible projects, subject to credit approval.</p>
          </div>
          <Financing label="Explore Financing">
            <p className="mb-4 text-gray-700">
                  You can request a free estimate without applying for credit. Structure1 is a vendor with Lyon Financial.
                  If you choose to apply, enter your financial details on Lyon’s website. Approval and terms depend on the lender.
                </p>
                <a
                  className="inline-flex min-h-12 items-center justify-center bg-black px-5 py-3 font-medium text-white hover:underline"
                  href={'https://www.lyonfinancial.net/apply/?utm_source=dealer&utm_medium=referral&lid=11-23807'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-describedby="application-note"
                >
                  Apply with Lyon Financial ↗
                </a>
                <p id="application-note" className="mt-2 text-small text-gray-700">Opens a credit application in a new tab.</p>
          </Financing>
        </div>
      </section>
      <div className="mx-auto max-w-[1296px] px-5 pt-8 md:w-[90%] md:px-0">
        <nav aria-label="Construction services" className="grid gap-x-6 lg:grid-cols-2 [&_details]:border-b" data-divisions="">
            {divisions.map(d => (
              <details key={d.label} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 py-2 font-medium">{d.label}<span aria-hidden className="text-xl group-open:rotate-45">+</span></summary>
                {d.slugs.map(slug => <Link key={slug} href={`/services/${slug}`} className="flex min-h-11 items-center justify-between pl-4 text-small underline underline-offset-4">{getService(slug)?.name} ↗</Link>)}
              </details>
            ))}
          </nav>
      </div>

      <Section className="py-6 md:py-8">
        <TrustBar />
      </Section>

      <HomeProof projects={homeProofProjects()} />

      <Section id="services" tone="offwhite">
        <SectionHeader eyebrow="AI design concepts" title="Ideas for your yard" text="Explore landscaping and fencing illustrations, separate from our completed work." />
        <div className="mt-7 grid gap-7 md:grid-cols-2">
          {services.filter(s => s.ideas).map(s => (
            <Link key={s.slug} href={`/services/${s.slug}#ideas`} className="group block">
              <Photo id={s.hero} ratio="16/9" sizes="(max-width:768px) 100vw, 50vw" hover />
              <h3 className="mt-4 font-display text-h3 group-hover:underline">{s.name} · {s.ideas?.length} ideas ↗</h3>
            </Link>
          ))}
        </div>
        <Button href="/services" variant="link" className="mt-6">All construction services</Button>
      </Section>

      <Section id="outdoor-kitchens" tone="offwhite">
        <SectionHeader eyebrow="Completed project · Dallas–Fort Worth" title="Outdoor kitchens" text="See how we fit a grill, sink and refrigerator into one stone island under a cedar patio cover." />
        <Link href="/projects/backyard-concrete-patio-kitchen-turf" className="mt-6 grid gap-3 sm:grid-cols-3" aria-label="See the complete backyard renovation">
          <Photo id="reno-kitchen-pergola-turf" ratio="3/4" sizes="(max-width: 639px) 100vw, 33vw" />
          <Photo id="reno-pergola-kitchen-corner" ratio="3/4" sizes="(max-width: 639px) 100vw, 33vw" />
          <Photo id="reno-kitchen-roof-underside" ratio="3/4" sizes="(max-width: 639px) 100vw, 33vw" />
        </Link>
        <Button href="/projects/backyard-concrete-patio-kitchen-turf" variant="link" className="mt-6">View the full project</Button>
      </Section>

      <Section id="kitchen-ideas">
        <SectionHeader eyebrow="AI design concepts" title="Outdoor kitchen ideas" text="Compare a compact grill island with an L-shaped counter that seats guests. These illustrations are for planning, not photos of completed work." />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Photo id="concept-kitchen-island" ratio="16/9" sizes="(max-width: 767px) 100vw, 50vw" />
          <Photo id="concept-kitchen-corner" ratio="16/9" sizes="(max-width: 767px) 100vw, 50vw" />
        </div>
        <Button href="/estimate?offer=patio-kitchen" className="mt-6">Request a free estimate</Button>
      </Section>

      {reels.length > 0 && (
        <Section className="relative overflow-hidden md:pb-48">
          <JobSiteBackdrop />
          <div className="relative grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionHeader className="lg:col-span-7" title="From the job site" text="Short clips our crew shoots while the work is going in." />
            <div className="lg:col-span-5 lg:text-right">
              <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" className="bg-white px-1 text-[0.9375rem] font-medium underline underline-offset-4 decoration-gray-200 hover:decoration-black">
                Follow on Instagram
              </a>
            </div>
          </div>
          <div className="relative mt-8">
            <ReelStrip reels={reels} />
          </div>
        </Section>
      )}

      <Section tone="offwhite">
        <ProjectFeature
          slug={HOME_FEATURE}
          eyebrow="Engineered and designed in-house"
          heading="Gable home extension in Watauga"
          text="A cedar gable roof over the main living area, with a shed-roof wing continuing along the back of the house. Tongue-and-groove ceiling, recessed lighting, and fans over a new concrete patio, from our drawings to the final walk-through."
        />
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Photo id="gable-mckinney-ceiling" ratio="3/4" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
          <div className="lg:col-span-7">
            <SectionHeader title="Built to last, handled end to end" />
            <ul className="mt-8 grid gap-8 sm:grid-cols-2">
              {why.map((w) => (
                <li key={w.title}>
                  <h3 className="font-display text-h3">{w.title}</h3>
                  <p className="mt-2 text-small text-gray-700">{w.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="process" tone="offwhite">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeader className="lg:col-span-7" title="How it works" text="Four steps, one project manager, no surprises." />
          <div className="lg:col-span-5 lg:text-right">
            <Button href="/process" variant="link">
              The full process
            </Button>
          </div>
        </div>
        <div className="mt-12">
          <ProcessSteps compact />
        </div>
      </Section>

      <Section>
        <SectionHeader title="What customers say" text="Selected reviews from Structure1 Builds’ Google profile." />
        <div className="mt-8"><Testimonials /></div>
        <a href={company.googleReviewsUrl} className="mt-5 inline-flex min-h-11 items-center font-medium underline underline-offset-4">Read reviews on Google</a>
      </Section>

      <Section tone="offwhite">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeader className="lg:col-span-7" title="Where we build" text="Based in Dallas, building across the metroplex. Explore city guides for project examples and local permit notes." />
          <div className="lg:col-span-5 lg:text-right">
            <Button href="/service-areas" variant="link">
              All service areas
            </Button>
          </div>
        </div>
        <div className="mt-10">
          <ServiceAreaGrid variant="links" />
        </div>
      </Section>

      <CTASection heading="Ready to plan your project?" text="Tell us what you have in mind. We reply within one business day and walk the site with you before quoting." />
    </>
  );
}

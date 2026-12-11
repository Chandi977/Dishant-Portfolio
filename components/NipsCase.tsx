'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import './NipsCase.css';

const tabs = [
  { id: 'uiux', label: 'UI/UX' },
  { id: 'campaign', label: 'CAMPAIGN' },
  { id: 'magazine', label: 'MAGAZINE' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const sectionColors: Record<TabId, string> = {
  uiux: '#930001',
  campaign: '#3d3e92',
  magazine: '#930001',
};

export default function NipsCase() {
  const [activeTab, setActiveTab] = useState<TabId>('uiux');
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!rootRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .fromTo(
          '.nips-header',
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.9, clearProps: 'clipPath' }
        )
        .fromTo(
          '.nips-header > *',
          { y: 28, clipPath: 'inset(0 0 100% 0)' },
          {
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.72,
            stagger: 0.08,
            clearProps: 'transform,clipPath',
          },
          '-=0.55'
        )
        .fromTo(
          '.nips-tabs',
          { y: 24, clipPath: 'inset(0 0 100% 0)' },
          { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.65, clearProps: 'transform,clipPath' },
          '-=0.38'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (!rootRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const panel = rootRef.current?.querySelector('.nips-panel');
      if (!panel) return;

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo(
          panel,
          { y: 28, clipPath: 'inset(0 0 10% 0)' },
          { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.72, clearProps: 'transform,clipPath' }
        )
        .fromTo(
          panel.querySelectorAll('h1, .nips-description'),
          { y: 22, clipPath: 'inset(0 0 100% 0)' },
          {
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.58,
            stagger: 0.07,
            clearProps: 'transform,clipPath',
          },
          '-=0.45'
        )
        .fromTo(
          panel.querySelectorAll('.nips-sheets'),
          { scale: 1.018, transformOrigin: '50% 0%' },
          { scale: 1, duration: 0.85, clearProps: 'transform,transformOrigin' },
          '-=0.48'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <main ref={rootRef} className="nips-case">
      <section className={`nips-canvas nips-canvas--${activeTab}`}>
        <header className="nips-header">
          <div className="nips-topbar">
            <Link href="/" className="nips-topbar-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>INDEX</span>
            </Link>
            <Link href="/gallery" className="nips-topbar-link">
              <span>WORK ARCHIVE</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="nips-header-school">NEHRU INTERNATIONAL PUBLIC SCHOOL</div>
          <div className="nips-header-role">
            <span>ROLE -</span>
            <strong>Sr. Graphic designer</strong>
          </div>
          <div className="nips-header-services">
            Visual Communication · Social Media Management · Digital &amp; Print Design · UI/UX
            Design
          </div>
          <div className="nips-header-summary">
            <p>
              AS A SENIOR GRAPHIC DESIGNER AT NEHRU INTERNATIONAL PUBLIC SCHOOL, I MANAGED SOCIAL
              MEDIA COMMUNICATION, CREATED ENGAGING DIGITAL CONTENT, AND DESIGNED PRINT COLLATERAL,
              INCLUDING MAGAZINES AND CERTIFICATES. I ALSO CONTRIBUTED TO WEBSITE UI/UX DESIGN,
              IMPROVING ITS VISUAL LAYOUT AND OVERALL USER EXPERIENCE. MY WORK FOCUSED ON
              STRENGTHENING THE SCHOOL&apos;S VISUAL IDENTITY AND MAINTAINING CONSISTENT BRAND
              COMMUNICATION ACROSS DIGITAL AND PRINT PLATFORMS.
            </p>
          </div>
        </header>

        <nav className="nips-tabs" aria-label="NIPS portfolio case study sections">
          <span
            className="nips-tab-pill"
            aria-hidden="true"
            style={{
              left: `calc(${(activeIndex * 100) / tabs.length}% + 7px)`,
              backgroundColor: sectionColors[activeTab],
            }}
          />
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              data-tab={tab.id}
              className={activeTab === tab.id ? 'active' : ''}
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'uiux' && (
          <section className="nips-panel nips-panel--uiux">
            <div className="nips-panel-intro">
              <h1>UI/UX WEB DESIGN</h1>
              <p className="nips-description">
                A MODERN EDUCATIONAL WEBSITE EXPERIENCE DESIGNED TO STRENGTHEN INSTITUTIONAL
                IDENTITY, SIMPLIFY ADMISSIONS AND CONNECT PARENTS AND STUDENTS THROUGH INTUITIVE
                NAVIGATION AND PURPOSEFUL VISUAL DESIGN.
              </p>
            </div>
            <div className="nips-sheets">
              <Image
                src="/projects/nips-case/01-website-hero-services-about.png"
                alt="NIPS website UI/UX design — hero, services, and about sections"
                width={1864}
                height={2809}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
                priority
              />
              <Image
                src="/projects/nips-case/02-website-programs-testimonials-results.png"
                alt="NIPS website UI/UX design — programs, testimonials, and results sections"
                width={1864}
                height={2302}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
              <Image
                src="/projects/nips-case/03-website-campus-blog-footer.png"
                alt="NIPS website UI/UX design — campus, blog, and footer sections"
                width={1864}
                height={3138}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
            </div>
          </section>
        )}

        {activeTab === 'campaign' && (
          <section className="nips-panel nips-panel--campaign">
            <div className="nips-panel-intro">
              <h1>ADMISSIONS PERFORMANCE CAMPAIGN</h1>
              <p className="nips-description">
                DEVELOPED A PERFORMANCE-DRIVEN ADMISSIONS CAMPAIGN FOR NEHRU INTERNATIONAL PUBLIC
                SCHOOL, NOIDA, FOR THE 2023–24 ACADEMIC SESSION. THE STRATEGY COMBINED AUDIENCE
                RESEARCH, MEDIA PLANNING AND CREATIVE EXECUTION WITH THREE CONVERSION ROUTES —
                INSTANT FORMS, WHATSAPP AND WEBSITE. THE CAMPAIGN WAS DESIGNED TO GENERATE QUALIFIED
                ADMISSION ENQUIRIES, OPTIMISE AD SPEND AND BUILD A STRUCTURED LEAD GENERATION SYSTEM
                THROUGH TARGETED DIGITAL COMMUNICATION.
              </p>
            </div>
            <div className="nips-sheets">
              <Image
                src="/projects/nips-case/04-campaign-introduction-strategy.png"
                alt="NIPS admissions performance campaign — introduction and strategy"
                width={1864}
                height={1959}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
                priority
              />
              <Image
                src="/projects/nips-case/05-campaign-routes-media-planning.png"
                alt="NIPS admissions performance campaign — conversion routes and media planning"
                width={1864}
                height={1948}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
              <Image
                src="/projects/nips-case/06-campaign-content-creatives.png"
                alt="NIPS admissions performance campaign — content and ad creatives"
                width={1864}
                height={2001}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
              <Image
                src="/projects/nips-case/07-campaign-summary.png"
                alt="NIPS admissions performance campaign — summary and outcomes"
                width={1864}
                height={1247}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
            </div>
          </section>
        )}

        {activeTab === 'magazine' && (
          <section className="nips-panel nips-panel--magazine">
            <div className="nips-panel-intro">
              <h1>MAGAZINE DESIGN</h1>
              <p className="nips-description">
                AS A PASSIONATE GRAPHIC DESIGNER, I HAD THE PRIVILEGE OF SPEARHEADING THE CREATION
                OF THE SCHOOL MAGAZINE FOR NEHRU INTERNATIONAL SCHOOL NOIDA. THIS PROJECT ALLOWED ME
                TO BLEND CREATIVITY WITH FUNCTIONALITY, PRODUCING A VISUALLY CAPTIVATING AND
                INFORMATIVE PUBLICATION.
              </p>
            </div>
            <div className="nips-sheets">
              <Image
                src="/projects/nips-case/08-magazine-cover-editorial.png"
                alt="NIPS school magazine — cover and editorial spreads"
                width={1864}
                height={3880}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
                priority
              />
              <Image
                src="/projects/nips-case/09-magazine-events-features.png"
                alt="NIPS school magazine — school events and feature spreads"
                width={1864}
                height={3700}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
              <Image
                src="/projects/nips-case/10-magazine-articles-writing.png"
                alt="NIPS school magazine — student articles and writing spreads"
                width={1864}
                height={3500}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
              <Image
                src="/projects/nips-case/11-magazine-final-student-art.png"
                alt="NIPS school magazine — student artwork and closing spreads"
                width={1864}
                height={2900}
                sizes="(max-width: 900px) 100vw, 88vw"
                unoptimized
              />
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

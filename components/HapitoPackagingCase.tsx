'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import './HapitoPackagingCase.css';

const tabs = [
  { id: 'assam', label: '01 · ASSAM HARVEST' },
  { id: 'sadhna', label: '02 · SADHNA.CO' },
  { id: 'wishtrees', label: '03 · WISH TREES & COPPER' },
  { id: 'hapito', label: '04 · HAPITO' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const sectionColors: Record<TabId, string> = {
  assam: '#452a23',
  sadhna: '#3d3e92',
  wishtrees: '#5d7c59',
  hapito: '#930001',
};

export default function HapitoPackagingCase() {
  const [activeTab, setActiveTab] = useState<TabId>('assam');
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!rootRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .fromTo(
          '.hapito-header',
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.9, clearProps: 'clipPath' }
        )
        .fromTo(
          '.hapito-header > *',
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
          '.hapito-tabs',
          { y: 28, clipPath: 'inset(0 0 100% 0)' },
          { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.65, clearProps: 'transform,clipPath' },
          '-=0.38'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (!rootRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const panel = rootRef.current?.querySelector('.hapito-panel');
      if (!panel) return;

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo(
          panel,
          { y: 30, clipPath: 'inset(0 0 10% 0)' },
          { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.75, clearProps: 'transform,clipPath' }
        )
        .fromTo(
          panel.querySelectorAll('h1, h2, .hapito-description'),
          { y: 24, clipPath: 'inset(0 0 100% 0)' },
          {
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.6,
            stagger: 0.07,
            clearProps: 'transform,clipPath',
          },
          '-=0.48'
        )
        .fromTo(
          panel.querySelectorAll('.hapito-art-stack'),
          { scale: 1.02, transformOrigin: '50% 0%' },
          { scale: 1, duration: 0.9, clearProps: 'transform,transformOrigin' },
          '-=0.5'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <main ref={rootRef} className="hapito-case">
      <section className={`hapito-canvas hapito-canvas--${activeTab}`}>
        <header className="hapito-header">
          <div className="hapito-topbar">
            <Link href="/" className="hapito-topbar-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>INDEX</span>
            </Link>
            <Link href="/gallery" className="hapito-topbar-link">
              <span>WORK ARCHIVE</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="hapito-header-company">Packaging Design &amp; Brand Development</div>
          <div className="hapito-header-services">
            Services: Packaging Design, Art Direction, Brand Communication, Dieline Development &amp;
            Product Visualization
          </div>
          <div className="hapito-header-summary">
            <p>
              A collection of packaging projects that bring together creative design, brand identity
              and manufacturing considerations. My approach focuses on developing distinctive
              packaging experiences through thoughtful typography, visual composition, structural
              accuracy and product presentation — transforming concepts into tangible brand
              experiences.
            </p>
          </div>
        </header>

        <nav className="hapito-tabs" aria-label="Packaging design showcase sections">
          <span
            className="hapito-tab-pill"
            aria-hidden="true"
            style={{
              left: `calc(${activeIndex * 25}% + 7px)`,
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

        {activeTab === 'assam' && (
          <section className="hapito-panel hapito-panel--assam">
            <div className="hapito-panel-intro">
              <h1>Assam Harvest — Premium Tea Packaging</h1>
              <h2>Category: Packaging Design &amp; Product Visualization</h2>
              <p className="hapito-description">
                A premium packaging identity for Assam Harvest, inspired by the rich heritage of
                Assam tea. Earthy colour palettes, elegant typography, gold accents and intricate
                botanical illustrations create a distinctive visual identity that communicates
                authenticity, quality and tradition.
              </p>
            </div>
            <div className="hapito-art-stack">
              <div className="hapito-art-card">
                <Image
                  src="/projects/packaging/assam-harvest.png"
                  alt="Assam Harvest premium tea packaging tins, pouches, and dielines"
                  width={1867}
                  height={5514}
                  sizes="(max-width: 900px) calc(100vw - 32px), 74vw"
                  unoptimized
                  priority
                />
              </div>
            </div>
          </section>
        )}

        {activeTab === 'sadhna' && (
          <section className="hapito-panel hapito-panel--sadhna">
            <div className="hapito-panel-intro">
              <h1>Sadhna.co — Premium Incense Packaging</h1>
              <h2>Category: Packaging Design &amp; Visual Identity</h2>
              <p className="hapito-description">
                A premium packaging collection for Sadhna.co, inspired by Indian spirituality,
                sacred architecture and traditional rituals. The design combines minimal typography,
                intricate temple illustrations and refined colour palettes to reflect the
                brand&apos;s cultural identity.
              </p>
            </div>
            <div className="hapito-art-stack">
              <div className="hapito-art-card hapito-art-card--light">
                <Image
                  src="/projects/packaging/sadhna-and-other.png"
                  alt="Sadhna.co incense packaging, Kosha Life, and The Daily Nut Co. packaging collection"
                  width={884}
                  height={4096}
                  sizes="(max-width: 900px) calc(100vw - 32px), 74vw"
                  unoptimized
                  priority
                />
              </div>
            </div>
          </section>
        )}

        {activeTab === 'wishtrees' && (
          <section className="hapito-panel hapito-panel--wishtrees">
            <div className="hapito-band hapito-band--wishtrees">
              <div className="hapito-art-stack">
                <div className="hapito-art-card hapito-art-card--light">
                  <Image
                    src="/projects/packaging/wish-trees.png"
                    alt="Wish Trees packaging design, product visualization, colour palette, and project summary"
                    width={1320}
                    height={4096}
                    sizes="(max-width: 900px) calc(100vw - 32px), 74vw"
                    unoptimized
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="hapito-band hapito-band--copper">
              <div className="hapito-panel-intro">
                <h1>Prem-Copper — Premium Copperware Packaging</h1>
                <h2>Category: Packaging Design &amp; Visual Identity</h2>
                <p className="hapito-description">
                  A premium packaging collection for Prem-Copper, designed to reflect the timeless
                  elegance of pure copper products. The combination of matte black, copper-toned
                  accents and minimal product illustrations creates a sophisticated and distinctive
                  visual identity.
                </p>
              </div>
              <div className="hapito-art-stack">
                <div className="hapito-art-card">
                  <Image
                    src="/projects/packaging/prem-copper-collection.png"
                    alt="Prem-Copper matte black and copper-foil packaging collection"
                    width={1536}
                    height={1024}
                    sizes="(max-width: 900px) calc(100vw - 32px), 74vw"
                    unoptimized
                  />
                </div>
                <div className="hapito-art-card">
                  <Image
                    src="/projects/packaging/prem-copper-dielines.png"
                    alt="Prem-Copper bottle and mug packaging dielines"
                    width={1726}
                    height={4096}
                    sizes="(max-width: 900px) calc(100vw - 32px), 74vw"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'hapito' && (
          <section className="hapito-panel hapito-panel--hapito">
            <div className="hapito-panel-intro">
              <h1>HAPITO — Protective Surface Packaging</h1>
              <h2>Category: Packaging Design &amp; Visual Identity</h2>
              <p className="hapito-description">
                A contemporary packaging design for HAPITO, a nanotechnology-based surface
                protection brand. The design combines bold typography, geometric patterns and a
                distinctive blue and yellow colour palette to communicate innovation, protection and
                reliability.
              </p>
            </div>
            <div className="hapito-art-stack">
              <div className="hapito-art-card">
                <Image
                  src="/projects/packaging/hapito-full.png"
                  alt="HAPITO protective surface cylindrical packaging full presentation"
                  width={884}
                  height={4096}
                  sizes="(max-width: 900px) calc(100vw - 32px), 74vw"
                  unoptimized
                  priority
                />
              </div>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

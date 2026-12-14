import React from 'react';
import { MapPin, Clock, Sparkles } from 'lucide-react';
import { BG_ARTWORKS, CEREMONIES } from '../data/weddingData';
import { BlurredCardBg } from './BlurredCardBg';

export const VenueSection: React.FC = () => {
  return (
    <section
      id="location"
      aria-label="Venue and Hospitality"
      className="relative overflow-hidden rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container shadow-[0_16px_44px_-14px_rgba(109,21,44,0.16)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.7)] p-6 sm:p-8 flex flex-col gap-6"
    >
      <BlurredCardBg
        image={BG_ARTWORKS.emeraldArch}
        overlayClass="bg-light-surface-container-low/78 dark:bg-dark-surface-container/82"
      />

      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
        <div>
          <span className="font-script text-2xl text-light-secondary dark:text-dark-secondary block">
            Venue &amp; Directions
          </span>
          <h2 className="font-headline italic text-headline-lg text-light-primary dark:text-dark-primary mt-0.5">
            Taj Falaknuma Palace &amp; Venues
          </h2>
        </div>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Taj+Falaknuma+Palace+Hyderabad"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-md hover:opacity-90 font-label text-label-sm whitespace-nowrap shrink-0 transition-opacity focus-visible:outline-2 focus-visible:outline-champagne-gold"
        >
          <MapPin className="w-4 h-4" />
          <span>Open Palace Directions</span>
        </a>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {CEREMONIES.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-light-surface-container-lowest/85 dark:bg-dark-surface-container-high/85 backdrop-blur-md shadow-sm p-5 flex flex-col justify-between gap-3 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase">
                {item.title}
              </span>
              <h3 className="font-headline italic text-title-lg text-light-primary dark:text-dark-primary">
                {item.venue}
              </h3>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-champagne-gold shrink-0" />
                <span>
                  {item.dateLabel} · {item.timeLabel}
                </span>
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-champagne-gold shrink-0" />
                <span>{item.dressCode}</span>
              </p>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${item.mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline underline-offset-4 inline-flex items-center gap-1 pt-1"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>View on Google Maps</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

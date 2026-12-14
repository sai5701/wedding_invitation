import React, { useState } from 'react';
import { BG_ARTWORKS, WeddingWish } from '../data/weddingData';
import { BlurredCardBg } from './BlurredCardBg';

interface WeddingWishesProps {
  wishes: WeddingWish[];
  onAddWish: (name: string, message: string) => void;
}

export const WeddingWishes: React.FC<WeddingWishesProps> = ({ wishes, onAddWish }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (trimmedMsg.length < 3) {
      setError('Please write a brief blessing or dua.');
      return;
    }

    setError('');
    onAddWish(trimmedName, trimmedMsg);
    setMessage('');
  };

  return (
    <section aria-label="Wedding Wishes and Blessings" className="w-full">
      <div className="relative overflow-hidden rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container shadow-[0_16px_44px_-14px_rgba(109,21,44,0.16)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.7)] p-6 sm:p-8 flex flex-col gap-6">
        <BlurredCardBg image={BG_ARTWORKS.ivoryArch} />

        <div className="relative z-10 text-center max-w-xl mx-auto">
          <span className="font-script text-2xl text-light-secondary dark:text-dark-secondary block">
            Blessings
          </span>
          <h2 className="font-headline italic text-headline-lg text-light-primary dark:text-dark-primary mt-0.5 text-balance">
            Your Love &amp; Blessings Mean Everything
          </h2>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleSubmit} className="lg:col-span-5 flex flex-col gap-3">
            <label htmlFor="wishAuthor" className="sr-only">
              Your Name
            </label>
            <input
              id="wishAuthor"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="rounded-xl shadow-inner bg-light-surface-container-low/90 dark:bg-dark-surface-container-high/90 text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-champagne-gold/60"
            />

            <label htmlFor="wishMessage" className="sr-only">
              Write a wedding wish or dua
            </label>
            <textarea
              id="wishMessage"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a wedding wish or dua..."
              className="rounded-xl shadow-inner bg-light-surface-container-low/90 dark:bg-dark-surface-container-high/90 text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-champagne-gold/60 resize-none"
            />

            {error && (
              <p className="font-body text-xs text-light-error dark:text-dark-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-light-surface-container-low/95 dark:bg-dark-surface-container-high/95 shadow-md font-label text-label-lg text-light-primary dark:text-dark-primary hover:bg-champagne-gold/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne-gold"
            >
              Send Your Blessing
            </button>
          </form>

          <div className="lg:col-span-7 flex flex-col gap-3 max-h-80 overflow-y-auto pr-1">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className="rounded-xl bg-light-surface-container-low/88 dark:bg-dark-surface-container-high/88 backdrop-blur-sm shadow-sm p-4 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                    {wish.name}
                  </span>
                  {wish.attendance && (
                    <span className="font-body text-xs text-light-secondary dark:text-dark-secondary">
                      {wish.attendance}
                    </span>
                  )}
                </div>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {wish.message}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { NAV_LINKS, PROFILE, type PageKey } from '../data/portfolioData';
import { PortfolioLogo } from './BrandMark';
import { Reveal } from './MotionPrimitives';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
  onContactClick: () => void;
}

export function Footer({ onNavigate, onContactClick }: FooterProps) {
  const [connectEmail, setConnectEmail] = useState('');
  const [connectStatus, setConnectStatus] = useState<'idle' | 'error' | 'saved'>('idle');

  const handleQuickConnect = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = connectEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setConnectStatus('error');
      return;
    }
    setConnectStatus('saved');
    setConnectEmail('');
  };

  return (
    <footer className="bg-[#22252A] py-10 text-[#D1D5DB] dark:bg-[#0D0F12]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Column 1: Brand & Copyright */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center"
              aria-label="Nirmal S Home"
            >
              <PortfolioLogo variant="footer" />
            </a>

            <p className="mt-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#9CA3AF] uppercase">
              FULL STACK DEVELOPER &amp; SOFTWARE ENGINEER
            </p>

            <p className="mt-5 text-[11px] text-[#7B828E]">
              &copy; {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[10.5px] font-bold tracking-[0.16em] text-white uppercase">
              NAVIGATION
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 text-[12px]">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#9CA3AF] transition-colors hover:text-white"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="cursor-pointer text-[#9CA3AF] transition-colors hover:text-white"
                >
                  Let&apos;s Talk
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Social Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[10.5px] font-bold tracking-[0.16em] text-white uppercase">
              FOLLOW ME
            </h3>
            <ul className="mt-3.5 space-y-2 text-[12px]">
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9CA3AF] transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9CA3AF] transition-colors hover:text-white"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#9CA3AF] transition-colors hover:text-white"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Functional Quick Connect */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[10.5px] font-bold tracking-[0.16em] text-white uppercase">
              STAY IN TOUCH
            </h3>
            <p className="mt-3 text-[11.5px] leading-[1.55] text-[#9CA3AF]">
              Drop your email for project updates or reach out directly via mail.
            </p>

            {connectStatus === 'saved' ? (
              <div className="mt-3.5 flex items-center gap-2 rounded-[4px] border border-white/12 bg-white/6 px-3 py-2 text-[11.5px] text-[#E5E7EB]">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#5B87FF]" aria-hidden="true" />
                <span>Saved. Looking forward to connecting.</span>
              </div>
            ) : (
              <form onSubmit={handleQuickConnect} noValidate className="mt-3.5">
                <div className="flex overflow-hidden rounded-[4px] border border-white/14 bg-white/5 focus-within:border-[#3B6AF0]">
                  <label htmlFor="footer-connect-email" className="sr-only">
                    Your email
                  </label>
                  <input
                    id="footer-connect-email"
                    type="email"
                    value={connectEmail}
                    onChange={(e) => {
                      setConnectEmail(e.target.value);
                      if (connectStatus === 'error') setConnectStatus('idle');
                    }}
                    placeholder="Your email"
                    className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[12px] text-white placeholder:text-[#7B828E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Submit email to stay in touch"
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center bg-[#2557D6] px-3 text-white transition-colors hover:bg-[#1D46B3]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                {connectStatus === 'error' && (
                  <p className="mt-1.5 text-[11px] text-[#FCA5A5]">
                    Enter a valid email address.
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

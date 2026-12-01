import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
} from 'lucide-react';
import { CERTIFICATIONS, type CredentialItem, type PageKey } from '../../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from '../MotionPrimitives';

interface CertificationsPageProps {
  onViewCredential: (credential: CredentialItem) => void;
  onNavigate: (page: PageKey) => void;
}

export function CertificationsPage({
  onViewCredential,
  onNavigate,
}: CertificationsPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-[#1B1E23]/6 bg-[#EAECEF] py-12 sm:py-16 dark:border-white/8 dark:bg-[#15181C]">
        <Reveal immediate className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
            VERIFIED CERTIFICATIONS
          </p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
            Professional Courses &amp; Simulations.
          </h1>
          <p className="mt-3 max-w-[600px] text-[14.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
            Completed certifications across web development, Python engineering, GenAI data analytics, and artificial intelligence—complete with official verification IDs and downloadable certificate PDFs.
          </p>
        </Reveal>
      </section>

      {/* Certifications Grid */}
      <section className="border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 sm:py-16 dark:border-white/8 dark:bg-[#191C21]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.38, delay: index * 0.05, ease: EASE_OUT_EXPO }}
                className="flex flex-col justify-between rounded-[8px] border border-[#1B1E23]/10 bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/40 hover:shadow-[0_12px_28px_-14px_rgba(27,30,35,0.16)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45"
              >
                <div>
                  {/* Quiet Top Metadata Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
                      <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cert.platform ?? cert.issuer}</span>
                    </div>
                    <span className="text-[11.5px] font-medium text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                      {cert.date}
                    </span>
                  </div>

                  {/* Course / Program Title */}
                  <h2 className="font-display mt-3 text-[18px] leading-[1.3] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                    {cert.title}
                  </h2>
                  {cert.subtitle && (
                    <p className="mt-1 text-[13px] font-medium text-[#5C626D] dark:text-[#B4BCC8]">
                      {cert.subtitle}
                    </p>
                  )}

                  {/* Details Matrix */}
                  <dl className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 border-t border-[#1B1E23]/8 pt-4 text-[12.5px] sm:grid-cols-2 dark:border-white/8">
                    {cert.details.map((row) => (
                      <div key={row.label} className="min-w-0">
                        <dt className="text-[10.5px] font-semibold tracking-[0.12em] text-[#7C838F] uppercase dark:text-[#868E9B]">
                          {row.label}
                        </dt>
                        <dd className="mt-0.5 break-all font-medium text-[#2D3139] dark:text-[#E5E7EB]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Action Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B1E23]/8 pt-4 dark:border-white/8">
                  <button
                    type="button"
                    onClick={() => onViewCredential(cert)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-4 py-2 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#1D46B3]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>VIEW CERTIFICATE</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-3.5">
                    {cert.verificationCode && (
                      <button
                        type="button"
                        onClick={() => handleCopy(cert.id, cert.verificationCode!)}
                        className="inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-semibold text-[#4B515C] transition-colors hover:text-[#2557D6] dark:text-[#9CA3AF] dark:hover:text-[#5B87FF]"
                      >
                        {copiedId === cert.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#2557D6]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy ID</span>
                          </>
                        )}
                      </button>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2557D6] hover:underline dark:text-[#5B87FF]"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}

                    <a
                      href={cert.pdfUrl}
                      download={cert.fileName}
                      className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4B515C] transition-colors hover:text-[#2557D6] dark:text-[#9CA3AF] dark:hover:text-[#5B87FF]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Cross-Link to Separate Achievements Page */}
          <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[8px] border border-[#1B1E23]/10 bg-[#ECEEEF] p-6 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#15181C]">
            <div>
              <p className="font-display text-[14px] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                Explore hackathons, coding competitions &amp; workshops
              </p>
              <p className="mt-1 text-[13px] text-[#5C626D] dark:text-[#9CA3AF]">
                View my separate Achievements section including TCS CodeVita Season 13, Adobe University Hackathon, VIKSITHON 2026, and more.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('achievements')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] active:scale-[0.98]"
            >
              <span>VIEW ACHIEVEMENTS</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

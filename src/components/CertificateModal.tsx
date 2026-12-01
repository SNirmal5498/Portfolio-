import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, ExternalLink, FileText, X } from 'lucide-react';
import { type CredentialItem } from '../data/portfolioData';

interface CertificateModalProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CertificateModal({ credential, onClose }: CertificateModalProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!credential) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [credential, onClose]);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <AnimatePresence>
      {credential && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate viewer for ${credential.title}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[10px] border border-[#1B1E23]/12 bg-[#F7F8FA] shadow-2xl dark:border-white/12 dark:bg-[#191C21]"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1B1E23]/8 bg-[#F7F8FA] px-6 py-4 dark:border-white/10 dark:bg-[#191C21]">
              <div className="min-w-0">
                <p className="font-display text-[10.5px] font-bold tracking-[0.16em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
                  {credential.category} · {credential.certificateType}
                </p>
                <h3 className="font-display mt-0.5 truncate text-[17px] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                  {credential.title}
                </h3>
                <p className="mt-0.5 text-[12px] text-[#5C626D] dark:text-[#9CA3AF]">
                  {credential.issuer} · {credential.date}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1B1E23]/12 text-[#4B515C] transition-colors hover:border-[#2557D6] hover:text-[#2557D6] dark:border-white/15 dark:text-[#D1D5DB] dark:hover:border-[#5B87FF] dark:hover:text-[#5B87FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: Embedded PDF Viewer + Verified Metadata */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="overflow-hidden rounded-[8px] border border-[#1B1E23]/10 bg-white dark:border-white/10 dark:bg-[#121417]">
                <iframe
                  src={`${credential.pdfUrl}#view=FitH`}
                  title={`${credential.title} PDF Certificate`}
                  className="h-[430px] w-full sm:h-[500px]"
                />
              </div>

              {/* Verified Details Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3 rounded-[8px] border border-[#1B1E23]/8 bg-white p-4 sm:grid-cols-2 dark:border-white/10 dark:bg-[#20242B]">
                {credential.details.map((row) => (
                  <div key={row.label} className="min-w-0">
                    <p className="font-display text-[10px] font-bold tracking-[0.14em] text-[#6B7280] uppercase dark:text-[#9CA3AF]">
                      {row.label}
                    </p>
                    <p className="mt-0.5 break-words text-[12.5px] font-medium text-[#1B1E23] dark:text-[#F2F4F7]">
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Action Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1B1E23]/8 bg-[#ECEEEF] px-6 py-3.5 dark:border-white/10 dark:bg-[#15181C]">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#5C626D] dark:text-[#9CA3AF]">
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="max-w-[260px] truncate">{credential.fileName}</span>
                {credential.verificationCode && (
                  <button
                    type="button"
                    onClick={() => handleCopyCode(credential.verificationCode!)}
                    className="ml-1 inline-flex cursor-pointer items-center gap-1 font-semibold text-[#2557D6] hover:underline dark:text-[#5B87FF]"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Code Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy ID</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {credential.verificationUrl && (
                  <a
                    href={credential.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-[4px] border border-[#1B1E23]/15 bg-white px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] text-[#1B1E23] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2557D6] hover:text-[#2557D6] dark:border-white/15 dark:bg-[#20242B] dark:text-[#F2F4F7]"
                  >
                    <span>VERIFY ONLINE</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}

                <a
                  href={credential.pdfUrl}
                  download={credential.fileName}
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#2557D6] px-4 py-2 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>DOWNLOAD PDF</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

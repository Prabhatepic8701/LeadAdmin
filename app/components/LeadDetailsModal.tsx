'use client';

import { FormSubmission } from '../lib/api';

interface LeadDetailsModalProps {
  open: boolean;
  onClose: () => void;
  lead: FormSubmission | null;
}

export default function LeadDetailsModal({ open, onClose, lead }: LeadDetailsModalProps) {
  if (!open || !lead) return null;

  const formatDateTime = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleString();
    } catch {
      return dateString;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b bg-gradient-to-r from-blue-600 to-indigo-600">
          <div>
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              {lead.subject || lead.name || 'Lead Details'}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {lead.source && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/20 text-white capitalize">
                  {lead.source}
                </span>
              )}
              {lead.intent && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/20 text-white capitalize">
                  intent: {lead.intent}
                </span>
              )}
              {typeof lead.confidence === 'number' && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/20 text-white">
                  confidence: {(lead.confidence * 100).toFixed(0)}%
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 text-white/90 hover:text-white transition"
            aria-label="Close"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {lead.summary && (
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm text-blue-900">{lead.summary}</p>
            </div>
          )}

          {/* Key details grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Detail label="Name" value={lead.name || 'N/A'} />
            <Detail label="Email" value={lead.email || lead.customerEmail || 'N/A'} isLink linkType="email" />
            <Detail label="Phone" value={lead.contactNumber || 'N/A'} isLink linkType="tel" />
            <Detail label="Source" value={lead.source || 'N/A'} />
            <Detail label="Email Place" value={lead.emailPlace || 'N/A'} />
            <Detail label="Submitted At" value={formatDateTime(lead.submittedAt || lead.createdAt)} />
          </div>

          {lead.keywords && lead.keywords.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Keywords</div>
              <div className="flex flex-wrap gap-2">
                {lead.keywords.map((kw, idx) => (
                  <span key={idx} className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Message/body */}
          {(lead.body || lead.description) && (
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Message</div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 whitespace-pre-wrap text-sm text-gray-800">
                {lead.body || lead.description}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, isLink, linkType }: { label: string; value: string; isLink?: boolean; linkType?: 'email' | 'tel'; }) {
  const display = value || 'N/A';
  const linkHref = linkType === 'email' ? `mailto:${display}` : linkType === 'tel' ? `tel:${display}` : undefined;
  return (
    <div className="rounded-lg border border-gray-200 p-3">
      <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{label}</div>
      {isLink && linkHref ? (
        <a href={linkHref} className="mt-1 inline-block text-sm text-blue-600 hover:text-blue-800 break-all">
          {display}
        </a>
      ) : (
        <div className="mt-1 text-sm text-gray-800 break-words">{display}</div>
      )}
    </div>
  );
}



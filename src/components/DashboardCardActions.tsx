'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Eye, PencilLine } from 'lucide-react';

export default function DashboardCardActions({ invitationId, slug, live }: { invitationId: string; slug: string | null; live: boolean }) {
  const [copied, setCopied] = useState(false);
  const previewHref = slug ? `/invitation/${encodeURIComponent(slug)}?from=dashboard` : null;

  async function copyLink() {
    if (!previewHref) return;
    try {
      await navigator.clipboard.writeText(new URL(previewHref, window.location.origin).toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="dashboard-actions">
      <Link href={`/create?edit=${encodeURIComponent(invitationId)}`} className="dashboard-action-primary"><PencilLine size={15} /> Edit invitation</Link>
      {previewHref ? <Link href={previewHref} className="dashboard-action-secondary"><Eye size={15} /> Preview</Link> : <span className="dashboard-action-disabled">Preview unavailable</span>}
      {live && previewHref && <button type="button" onClick={copyLink} className="dashboard-action-copy" aria-label="Copy invitation link">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy link'}</button>}
    </div>
  );
}

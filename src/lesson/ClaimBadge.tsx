import type { Claim } from '../content/types';

const TEXT: Record<Claim, [string, string]> = {
  proven: ['Proven', 'True in every case — there is a proof.'],
  pattern: ['Pattern', 'True in every case checked so far, but not yet proved.'],
  open: ['Open question', 'Nobody knows yet — a real question worth asking.'],
};

export function ClaimBadge({ claim }: { claim?: Claim }) {
  if (!claim) return null;
  const [label, title] = TEXT[claim];
  return <span className={`claim claim-${claim}`} title={title} aria-label={`${label}: ${title}`}>{label}</span>;
}

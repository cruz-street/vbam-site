import RegisterButton from '@/components/shared/RegisterButton';
import { PRACTICE_INFO } from '@/content/contact';

const ghost = 'font-archivo font-[600] text-vbam-atlantic border border-vbam-atlantic/30 hover:border-vbam-atlantic/60 transition-colors rounded-full inline-flex items-center justify-center';
const ghostStyle = { fontSize: 14, padding: '13px 24px', background: 'rgba(245,241,232,.45)', backdropFilter: 'blur(6px)' };

/** Register / Call / Text block for the top of a page. Stacks full width on phones so all three sit above the fold. */
export default function QuickActionBar({ textLabel = 'Text us', compact = false, className = '' }: { textLabel?: string; compact?: boolean; className?: string }) {
  // compact: Register full width on top, Call and Text side by side below, so the
  // whole block is about 100px tall on a phone.
  if (compact) {
    const small = { ...ghostStyle, fontSize: 14, padding: '11px 12px' };
    return (
      <div className={`grid grid-cols-2 gap-2 ${className}`.trim()} style={{ marginTop: 16 }}>
        <RegisterButton className="col-span-2 hero-q" style={{ fontSize: 15, padding: '12px 24px', opacity: 0 }} />
        <a href={`tel:${PRACTICE_INFO.phoneTel}`} className={`${ghost} hero-q`} style={{ ...small, opacity: 0 }}>
          Call {PRACTICE_INFO.phone}
        </a>
        <a href={PRACTICE_INFO.smsHref} className={`${ghost} hero-q`} style={{ ...small, opacity: 0 }}>
          {textLabel}
        </a>
      </div>
    );
  }
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center" style={{ marginTop: 28 }}>
      <RegisterButton className="w-full sm:w-auto" />
      <a href={`tel:${PRACTICE_INFO.phoneTel}`} className={`${ghost} w-full sm:w-auto`} style={ghostStyle}>
        Call {PRACTICE_INFO.phone}
      </a>
      <a href={PRACTICE_INFO.smsHref} className={`${ghost} w-full sm:w-auto`} style={ghostStyle}>
        {textLabel}
      </a>
    </div>
  );
}

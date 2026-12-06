import { BOOK_ONLINE } from '@/lib/contact';

/** Primary "Book online" button. Opens the Yosi booking page in a new tab. */
export default function BookOnlineButton({ className = '', style, children }: { className?: string; style?: React.CSSProperties; children?: React.ReactNode }) {
  return (
    <a
      href={BOOK_ONLINE.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary font-archivo font-[600] transition-colors inline-flex items-center gap-2 rounded-full ${className}`.trim()}
      style={style ?? { fontSize: 14, padding: '14px 28px' }}
    >
      {children ?? `${BOOK_ONLINE.label} →`}
    </a>
  );
}

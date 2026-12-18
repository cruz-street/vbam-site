import Link from 'next/link';
import { NEW_PATIENT_REGISTRATION } from '@/content/for-patients';

/** Prominent "register" button. Goes to the registration page that is live on main. */
export default function RegisterButton({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <Link
      href="/for-patients/new-patient-registration/"
      className={`btn-register-cta font-archivo font-[700] transition-all inline-flex items-center justify-center gap-2 rounded-full ${className}`.trim()}
      style={style ?? { fontSize: 15, padding: '15px 32px' }}
    >
      {NEW_PATIENT_REGISTRATION.buttonLabel} →
    </Link>
  );
}

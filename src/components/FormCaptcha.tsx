import { useEffect, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

const RECAPTCHA_SITE_KEY = (import.meta.env.VITE_RECAPTCHA_SITE_KEY ?? '').trim();

export const isCaptchaEnabled = Boolean(RECAPTCHA_SITE_KEY);

export interface FormCaptchaProps {
  onChange: (token: string | null) => void;
  resetKey?: number;
  className?: string;
}

export function FormCaptcha({
  onChange,
  resetKey = 0,
  className = '',
}: FormCaptchaProps) {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const initialMount = useRef(true);

  useEffect(() => {
    if (initialMount.current) {
      initialMount.current = false;
      return;
    }
    if (!isCaptchaEnabled) return;
    recaptchaRef.current?.reset();
    onChange(null);
  }, [resetKey, onChange]);

  if (!isCaptchaEnabled) {
    return null;
  }

  return (
    <div className={`pt-1 ${className}`}>
      <ReCAPTCHA
        ref={recaptchaRef}
        sitekey={RECAPTCHA_SITE_KEY}
        onChange={(token) => onChange(token ?? null)}
        onExpired={() => onChange(null)}
        onErrored={() => onChange(null)}
      />
    </div>
  );
}

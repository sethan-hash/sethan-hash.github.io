import { useCallback, useEffect, useRef, useState } from 'react';
import HeroBand from '../components/home/HeroBand';
import FeaturedProjectsBand from '../components/home/FeaturedProjectsBand';
import BackgroundBand from '../components/home/BackgroundBand';
import ContactFooterBand from '../components/home/ContactFooterBand';
import { PROFILE } from '../data/portfolio';

export default function IntroPage() {
  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(() => {
    const email = PROFILE.email;

    const fallbackCopy = () => {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Ignore clipboard fallback failures in restricted contexts
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    setIsCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setIsCopied(false);
      copyTimerRef.current = null;
    }, 2500);
  }, []);

  return (
    <>
      <HeroBand isCopied={isCopied} onCopyEmail={handleCopyEmail} />
      <FeaturedProjectsBand />
      <BackgroundBand />
      <ContactFooterBand isCopied={isCopied} onCopyEmail={handleCopyEmail} />
    </>
  );
}

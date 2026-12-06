import { useEffect, useRef, useState } from 'react';

import { CONTACT, COPY_FEEDBACK_MS } from '@/ui/contact/constants';

export const useCopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  const copy = () => {
    void navigator.clipboard.writeText(CONTACT.email).catch(() => undefined);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
    }, COPY_FEEDBACK_MS);
  };

  return { copied, copy };
};

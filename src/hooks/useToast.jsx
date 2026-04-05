import { useState, useCallback } from 'react';

export const useToast = () => {
  const [message, setMessage] = useState(null);

  const showToast = useCallback((msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(null), 3000);
  }, []);

  return { toastMessage: message, showToast };
};
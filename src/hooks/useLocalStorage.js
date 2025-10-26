import { useState, useEffect, useCallback } from 'react';

export const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return defaultValue;
    }
  });

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        setIsSaving(true);
        window.localStorage.setItem(key, JSON.stringify(value));
        setTimeout(() => setIsSaving(false), 300);
      } catch (error) {
        console.error(`Error saving ${key} to localStorage:`, error);
        setIsSaving(false);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [key, value]);

  const clearStorage = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setValue(defaultValue);
    } catch (error) {
      console.error(`Error clearing ${key} from localStorage:`, error);
    }
  }, [key, defaultValue]);

  return [value, setValue, { isSaving, clearStorage }];
};

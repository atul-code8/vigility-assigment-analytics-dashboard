import { useCallback } from 'react';
import { setCookie, getCookie, removeCookie } from '../utils/cookieUtils';

const useCookies = () => {
  const saveCookie = useCallback((name, value, days) => {
    setCookie(name, value, days);
  }, []);

  const loadCookie = useCallback((name) => {
    return getCookie(name);
  }, []);

  const deleteCookie = useCallback((name) => {
    removeCookie(name);
  }, []);

  return { saveCookie, loadCookie, deleteCookie };
};

export default useCookies;

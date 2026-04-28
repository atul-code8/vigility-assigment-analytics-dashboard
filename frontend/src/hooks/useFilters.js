import { useState, useEffect, useMemo } from 'react';
import useCookies from './useCookies';
import useAuth from './useAuth';

const useFilters = () => {
  const { saveCookie, loadCookie } = useCookies();
  const { user } = useAuth();
  
  const cookiePrefix = useMemo(() => {
    return `analytics_filters_${user?.id || 'guest'}_`;
  }, [user]);
  
  // Default dates: last 30 days
  const defaultEndDate = new Date();
  const defaultStartDate = new Date();
  defaultStartDate.setDate(defaultEndDate.getDate() - 30);

  const [filters, setFilters] = useState({
    dateStart: defaultStartDate,
    dateEnd: defaultEndDate,
    ageGroup: 'All',
    gender: 'All'
  });
  
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load filters when user changes or on mount
  useEffect(() => {
    if (user && !hasLoaded) {
      const savedDateStart = loadCookie(`${cookiePrefix}dateStart`);
      const savedDateEnd = loadCookie(`${cookiePrefix}dateEnd`);
      const savedAgeGroup = loadCookie(`${cookiePrefix}ageGroup`);
      const savedGender = loadCookie(`${cookiePrefix}gender`);

      if (savedDateStart || savedDateEnd || savedAgeGroup || savedGender) {
        setFilters({
          dateStart: savedDateStart ? new Date(savedDateStart) : defaultStartDate,
          dateEnd: savedDateEnd ? new Date(savedDateEnd) : defaultEndDate,
          ageGroup: savedAgeGroup || 'All',
          gender: savedGender || 'All'
        });
      }
      setHasLoaded(true);
    }
  }, [user, cookiePrefix, loadCookie, hasLoaded, defaultStartDate, defaultEndDate]);

  // Save filters whenever they change, but only after initial load
  useEffect(() => {
    if (user && hasLoaded) {
      saveCookie(`${cookiePrefix}dateStart`, filters.dateStart.toISOString());
      saveCookie(`${cookiePrefix}dateEnd`, filters.dateEnd.toISOString());
      saveCookie(`${cookiePrefix}ageGroup`, filters.ageGroup);
      saveCookie(`${cookiePrefix}gender`, filters.gender);
    }
  }, [filters, user, cookiePrefix, saveCookie, hasLoaded]);

  const setDateRange = (start, end) => {
    setFilters(prev => ({ ...prev, dateStart: start, dateEnd: end }));
  };

  const setAgeGroup = (ageGroup) => {
    setFilters(prev => ({ ...prev, ageGroup }));
  };

  const setGender = (gender) => {
    setFilters(prev => ({ ...prev, gender }));
  };

  const reset = () => {
    setFilters({
      dateStart: defaultStartDate,
      dateEnd: defaultEndDate,
      ageGroup: 'All',
      gender: 'All'
    });
  };

  return { filters, setDateRange, setAgeGroup, setGender, reset };
};

export default useFilters;

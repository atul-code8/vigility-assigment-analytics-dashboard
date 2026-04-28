import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const useAnalytics = (filters) => {
  const [data, setData] = useState({ totalClicks: [], clicksDaily: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        dateStart: filters.dateStart.toISOString().split('T')[0],
        dateEnd: filters.dateEnd.toISOString().split('T')[0],
        ageGroup: filters.ageGroup,
        gender: filters.gender
      };

      const response = await api.get('/analytics', { params });
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return { data, loading, error, refetch: fetchAnalytics };
};

export default useAnalytics;

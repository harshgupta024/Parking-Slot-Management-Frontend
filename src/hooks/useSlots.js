import { useState, useEffect } from 'react';
import { getSlots, assignSlot as apiAssignSlot, releaseSlot as apiReleaseSlot } from '../api/slotApi';

export const useSlots = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSlots = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getSlots();
      setSlots(res.data);
    } catch (err) {
      setError('Failed to fetch slots. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const assignSlot = async (name, carNumber) => {
    const res = await apiAssignSlot({ name, carNumber });
    await fetchSlots();
    return res;
  };

  const releaseSlot = async (slotId) => {
    const res = await apiReleaseSlot(slotId);
    await fetchSlots();
    return res;
  };

  return {
    slots,
    loading,
    error,
    fetchSlots,
    assignSlot,
    releaseSlot
  };
};

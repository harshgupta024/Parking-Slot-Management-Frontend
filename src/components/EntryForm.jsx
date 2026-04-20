import React, { useState } from 'react';

const EntryForm = ({ onAssign }) => {
  const [driverName, setDriverName] = useState('');
  const [carNumber, setCarNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!driverName.trim() || !carNumber.trim()) return;

    setLoading(true);
    setMessage(null);
    try {
      const res = await onAssign(driverName, carNumber);
      if (res.success) {
        setMessage({ type: 'success', text: `Slot assigned! Park at ${res.slot.slotId}` });
        setDriverName('');
        setCarNumber('');
      } else {
        setMessage({ type: 'error', text: res.message });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to assign slot' });
    } finally {
      setLoading(false);
      // Auto clear message
      setTimeout(() => setMessage(null), 5000);
    }
  };

  return (
    <div className="mb-8">
      <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl max-w-3xl mx-auto shadow-lg">
        <h2 className="text-xl text-white font-semibold mb-4">New Entry / Assign Slot</h2>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-gray-400 text-sm mb-2">Driver Name</label>
            <input 
              type="text" 
              className="w-full bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="e.g. John Doe"
              value={driverName}
              onChange={(e) => setDriverName(e.target.value)}
              required
            />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-gray-400 text-sm mb-2">Car Number</label>
            <input 
              type="text" 
              className="w-full bg-gray-900 text-amber-400 font-mono uppercase border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="TL-12-AE-4567"
              value={carNumber}
              onChange={(e) => setCarNumber(e.target.value.toUpperCase())}
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors h-[42px] disabled:opacity-50"
          >
            {loading ? 'Assigning...' : 'Assign Slot'}
          </button>
        </form>

        {message && (
          <div className={`mt-4 p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
};

export default EntryForm;

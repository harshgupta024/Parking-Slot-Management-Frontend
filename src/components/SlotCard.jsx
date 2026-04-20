import React, { useState } from 'react';

const SlotCard = ({ slot, onRelease }) => {
  const isVacant = slot.status === 'Vacant';
  const [loading, setLoading] = useState(false);

  const handleRelease = async () => {
    setLoading(true);
    try {
      await onRelease(slot.slotId);
    } finally {
      setLoading(false);
    }
  };

  const timeDiff = (dateStr) => {
    if (!dateStr) return '';
    const diff = new Date() - new Date(dateStr);
    const m = Math.floor(diff / 60000);
    const h = Math.floor(m / 60);
    if (h > 0) return `${h}h ${m % 60}m ago`;
    return `${m}m ago`;
  };

  return (
    <div className={`p-5 rounded-xl border bg-gray-800 transition-all duration-300 flex flex-col justify-between min-h-[160px] ${
      isVacant 
        ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.15)] shadow-green-500/20' 
        : 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.15)] shadow-red-500/20'
    }`}>
      
      {/* Header logic */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-3xl font-bold tracking-tight text-white">{slot.slotId}</h3>
          <p className="text-sm text-gray-400 mt-1">Floor {slot.floor}</p>
        </div>
      </div>

      {/* Body / Actions */}
      <div className="mt-auto">
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-3 h-3 rounded-full ${isVacant ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className={`text-sm font-semibold uppercase tracking-wider ${isVacant ? 'text-green-500' : 'text-red-500'}`}>
            {slot.status}
          </span>
        </div>

        {!isVacant && slot.assignedTo && (
          <div className="space-y-1 mt-3 pt-3 border-t border-gray-700">
            <p className="text-white font-semibold truncate">{slot.assignedTo.name}</p>
            <p className="text-amber-400 font-mono text-sm uppercase tracking-widest">{slot.assignedTo.carNumber}</p>
            <div className="flex justify-between items-center mt-3 pt-2">
              <p className="text-xs text-gray-500">
                Assigned {timeDiff(slot.assignedAt)}
              </p>
              <button 
                onClick={handleRelease}
                disabled={loading}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
              >
                {loading ? '...' : 'Release'}
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default SlotCard;

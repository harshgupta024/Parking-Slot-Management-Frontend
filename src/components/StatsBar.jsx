import React from 'react';

const StatsBar = ({ slots }) => {
  const total = slots.length;
  const vacant = slots.filter(s => s.status === 'Vacant').length;
  const occupied = slots.filter(s => s.status === 'Occupied').length;

  return (
    <div className="flex justify-center gap-6 mb-8">
      <div className="bg-gray-800 border border-gray-700 px-6 py-4 rounded-xl flex items-center justify-between min-w-[150px]">
        <div>
          <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Total</p>
          <p className="text-3xl font-bold text-white">{total}</p>
        </div>
      </div>
      <div className="bg-gray-800 border border-green-500/30 px-6 py-4 rounded-xl flex items-center justify-between min-w-[150px]">
        <div>
          <p className="text-green-500 text-sm mb-1 uppercase tracking-wider">Vacant</p>
          <p className="text-3xl font-bold text-green-400">{vacant}</p>
        </div>
      </div>
      <div className="bg-gray-800 border border-red-500/30 px-6 py-4 rounded-xl flex items-center justify-between min-w-[150px]">
        <div>
          <p className="text-red-500 text-sm mb-1 uppercase tracking-wider">Occupied</p>
          <p className="text-3xl font-bold text-red-400">{occupied}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;

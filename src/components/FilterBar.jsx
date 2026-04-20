import React from 'react';

const FilterBar = ({ filters, setFilters }) => {
  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const floors = ['All', 'A', 'B', 'C'];
  const statuses = ['All', 'Vacant', 'Occupied'];

  const ButtonGroup = ({ options, current, onChange }) => (
    <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-700">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
            current === opt 
              ? 'bg-gray-700 text-white shadow' 
              : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );

  return (
    <div className="bg-gray-800 p-4 border border-gray-700 rounded-xl mb-6 flex flex-wrap gap-6 items-center justify-between">
      <div className="flex flex-wrap gap-6">
        <div>
          <p className="text-gray-400 text-xs mb-1.5 uppercase tracking-wide">Floor</p>
          <ButtonGroup options={floors} current={filters.floor} onChange={(val) => updateFilter('floor', val)} />
        </div>
        <div>
          <p className="text-gray-400 text-xs mb-1.5 uppercase tracking-wide">Status</p>
          <ButtonGroup options={statuses} current={filters.status} onChange={(val) => updateFilter('status', val)} />
        </div>
      </div>

      <div className="flex-1 max-w-xs min-w-[200px]">
        <p className="text-gray-400 text-xs mb-1.5 uppercase tracking-wide">Search Car</p>
        <input 
          type="text" 
          placeholder="Enter car number..." 
          className="w-full bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 transition-colors"
          value={filters.carNumber}
          onChange={(e) => updateFilter('carNumber', e.target.value)}
        />
      </div>
    </div>
  );
};

export default FilterBar;

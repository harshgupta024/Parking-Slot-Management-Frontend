import React, { useState } from 'react';
import { useSlots } from './hooks/useSlots';
import StatsBar from './components/StatsBar';
import EntryForm from './components/EntryForm';
import FilterBar from './components/FilterBar';
import SlotGrid from './components/SlotGrid';

function App() {
  const { slots, loading, error, assignSlot, releaseSlot } = useSlots();
  
  const [filters, setFilters] = useState({
    floor: 'All',
    status: 'All',
    carNumber: ''
  });

  return (
    <div className="min-h-screen bg-[#0f1117] text-white p-4 font-sans">
      
      {/* Navbar */}
      <nav className="mb-8 border-b border-gray-800 pb-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 rounded-lg p-2 text-2xl leading-none flex items-center justify-center">
              🚗
            </div>
            <h1 className="text-2xl font-bold tracking-tight">PeterParking</h1>
          </div>
          {/* Quick connection status */}
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
            {error ? (
              <><div className="w-2 h-2 rounded-full bg-red-500"></div> System Offline</>
            ) : (
              <><div className="w-2 h-2 rounded-full bg-green-500"></div> Live Updates Active</>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto pb-12">
        {error ? (
          <div className="bg-red-500/20 border border-red-500 text-red-400 p-4 rounded-lg mb-6">
            ERROR: {error}
          </div>
        ) : loading && slots.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p>Loading slots from database...</p>
          </div>
        ) : (
          <>
            <StatsBar slots={slots} />
            <EntryForm onAssign={assignSlot} />
            <FilterBar filters={filters} setFilters={setFilters} />
            <SlotGrid slots={slots} filters={filters} onRelease={releaseSlot} />
          </>
        )}
      </main>

    </div>
  );
}

export default App;

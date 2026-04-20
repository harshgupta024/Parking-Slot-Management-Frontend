import React from 'react';
import SlotCard from './SlotCard';

const SlotGrid = ({ slots, filters, onRelease }) => {
  // Client-side filtering
  const filteredSlots = slots.filter(slot => {
    if (filters.floor !== 'All' && slot.floor !== filters.floor) return false;
    if (filters.status !== 'All' && slot.status !== filters.status) return false;
    
    // Text search
    if (filters.carNumber) {
      const search = filters.carNumber.toLowerCase();
      // Only check occupied slots since vacant slots don't have a car
      if (slot.status !== 'Occupied' || !slot.assignedTo || !slot.assignedTo.carNumber) return false;
      if (!slot.assignedTo.carNumber.toLowerCase().includes(search)) return false;
    }
    
    return true;
  });

  if (filteredSlots.length === 0) {
    return (
      <div className="flex justify-center items-center h-48 border border-dashed border-gray-700 rounded-xl">
        <p className="text-gray-500">No parking slots found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {filteredSlots.map(slot => (
        <SlotCard key={slot.slotId} slot={slot} onRelease={onRelease} />
      ))}
    </div>
  );
};

export default SlotGrid;

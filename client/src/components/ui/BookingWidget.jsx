
import { useState } from 'react';

export default function BookingWidget({ place }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [numOfGuests, setNumOfGuests] = useState(1);

  const price = place?.price || 0;

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert('Check-out date must be after check-in date');
      return;
    }

    alert('Booking details selected. Connect this button to your booking API.');
  };

  return (
    <div className="rounded-2xl border p-4 shadow-lg">
      <div className="mb-4 text-xl font-semibold">
        ₹{price} <span className="text-sm font-normal">per night</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="text-sm">
          Check-in
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
          />
        </label>

        <label className="text-sm">
          Check-out
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
          />
        </label>
      </div>

      <label className="mt-3 block text-sm">
        Guests
        <input
          type="number"
          min="1"
          value={numOfGuests}
          onChange={(e) => setNumOfGuests(Number(e.target.value))}
          className="mt-1 w-full rounded-lg border p-2"
        />
      </label>

      <button
        onClick={handleBooking}
        className="mt-4 w-full rounded-full bg-primary px-4 py-3 font-semibold text-white"
      >
        Reserve
      </button>
    </div>
  );
}


import React from 'react';

const BookingDates = ({ booking }) => {
    return (
        <div className="flex gap-2 items-center text-gray-500">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25m10.5-2.25V5.25M3.75 9h16.5M4.5 5.25h15a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75V6a.75.75 0 0 1 .75-.75Z"
                />
            </svg>

            <div className="flex gap-1">
                <div>
                    {new Date(booking.checkIn).toLocaleDateString()}
                </div>

                &rarr;

                <div>
                    {new Date(booking.checkOut).toLocaleDateString()}
                </div>
            </div>
        </div>
    );
};

export default BookingDates;

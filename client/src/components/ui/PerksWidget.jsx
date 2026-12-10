
import {
  Wifi,
  Tv,
  Car,
  Coffee,
  Utensils,
  Waves,
  Snowflake,
  Dumbbell,
  Flame,
  WashingMachine,
  Check,
} from 'lucide-react';

const perksList = [
  { name: 'Wifi', label: 'WiFi', icon: Wifi },
  { name: 'TV', label: 'TV', icon: Tv },
  { name: 'Parking', label: 'Free parking', icon: Car },
  { name: 'Coffee', label: 'Coffee maker', icon: Coffee },
  { name: 'Kitchen', label: 'Kitchen', icon: Utensils },
  { name: 'Pool', label: 'Swimming pool', icon: Waves },
  { name: 'AC', label: 'Air conditioning', icon: Snowflake },
  { name: 'Gym', label: 'Gym', icon: Dumbbell },
  { name: 'Heating', label: 'Heating', icon: Flame },
  { name: 'Laundry', label: 'Washing machine', icon: WashingMachine },
];

export default function PerksWidget({ selected = [] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {perksList.map(({ name, label, icon: Icon }) => {
        const isSelected = selected.includes(name);

        return (
          <div
            key={name}
            className={`flex items-center gap-2 rounded-lg border p-3 ${
              isSelected ? 'border-rose-500 bg-rose-50' : 'border-gray-200'
            }`}
          >
            <Icon size={20} />

            <span className="text-sm">{label}</span>

            {isSelected && (
              <Check size={16} className="ml-auto text-rose-500" />
            )}
          </div>
        );
      })}
    </div>
  );
}

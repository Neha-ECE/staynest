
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
} from 'lucide-react';

const perksList = [
  { name: 'WiFi', label: 'WiFi', icon: Wifi },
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

export default function Perks({ selected = [], onChange }) {
  const handleChange = (name) => {
    const updated = selected.includes(name)
      ? selected.filter((item) => item !== name)
      : [...selected, name];

    onChange?.(updated);
  };

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {perksList.map(({ name, label, icon: Icon }) => (
        <label
          key={name}
          className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 hover:bg-gray-50"
        >
          <input
            type="checkbox"
            checked={selected.includes(name)}
            onChange={() => handleChange(name)}
          />

          <Icon size={20} />

          <span className="text-sm">{label}</span>
        </label>
      ))}
    </div>
  );
}

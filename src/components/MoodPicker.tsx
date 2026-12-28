import { motion } from 'motion/react';
import { moodIcons } from '../hooks/useMoods';

interface MoodPickerProps {
  selected?: string;
  onSelect: (mood: string) => void;
}

function MoodPicker({ selected, onSelect }: MoodPickerProps) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {Object.entries(moodIcons).map(([mood, icon]) => (
        <motion.button
          type="button"
          key={mood}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-pressed={selected === mood}
          onClick={() => onSelect(mood)}
          className={`rounded-2xl px-3 py-2 text-sm font-bold ${selected === mood ? 'bg-rose text-white' : 'bg-baby'}`}
        >
          <span className="block text-2xl">{icon}</span>
          {mood}
        </motion.button>
      ))}
    </div>
  );
}

export default MoodPicker;
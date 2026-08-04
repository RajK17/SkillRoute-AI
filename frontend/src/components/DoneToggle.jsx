export default function DoneToggle({ done, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-8 w-8 shrink-0 rounded-full border text-xs font-medium transition-colors ${
        done
          ? "border-green-600 bg-green-600 text-white"
          : "border-gray-300 text-gray-400 hover:border-gray-500"
      }`}
      aria-label={done ? "Mark as not done" : "Mark as done"}
    >
      {done ? "✓" : ""}
    </button>
  );
}

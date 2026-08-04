export default function Card({ children, className = "" }) {
  return (
    <div className={`rounded-xl border border-gray-200 p-4 ${className}`}>
      {children}
    </div>
  );
}

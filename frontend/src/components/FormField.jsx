export default function FormField({ label, value, onChange, type = "text", textarea = false, ...rest }) {
  const inputClass =
    "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none";

  return (
    <label className="block text-left text-sm">
      <span className="mb-1 block text-gray-700">{label}</span>
      {textarea ? (
        <textarea className={inputClass} value={value} onChange={onChange} rows={2} {...rest} />
      ) : (
        <input className={inputClass} type={type} value={value} onChange={onChange} {...rest} />
      )}
    </label>
  );
}

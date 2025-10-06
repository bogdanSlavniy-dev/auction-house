import React from 'react';

export const Toggle: React.FC<{ checked: boolean; onChange: () => void; label?: string }> = ({
  checked,
  onChange,
  label,
}) => (
  <label className="inline-flex cursor-pointer select-none items-center gap-2">
    {label && <span className="text-sm opacity-80">{label}</span>}
    <span className="relative inline-flex h-6 w-11 items-center">
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <span
        className={`h-6 w-11 rounded-full transition ${checked ? 'bg-emerald-500' : 'bg-gray-400 dark:bg-gray-600'}`}
      ></span>
      <span
        className={`absolute left-0 top-0 h-6 w-6 transform rounded-full bg-white transition dark:bg-gray-900 ${checked ? 'translate-x-5' : 'translate-x-0'} shadow`}
      ></span>
    </span>
  </label>
);

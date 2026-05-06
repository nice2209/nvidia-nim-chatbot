"use client";

interface Model {
  id: string;
  object: string;
}

interface Props {
  models: Model[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function ModelSelector({ models, value, onChange, disabled }: Props) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
        Model
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled || models.length === 0}
        className="flex-1 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {models.length === 0 ? (
          <option>Loading models...</option>
        ) : (
          models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.id}
            </option>
          ))
        )}
      </select>
    </div>
  );
}

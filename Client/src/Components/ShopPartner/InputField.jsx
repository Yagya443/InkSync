export function InputField({ label, value, onChange }) {
    return (
        <div>
            <label className="mb-1 block text-[11px] font-medium text-gray-500">
                {label}
            </label>

            <input
                type="text"
                value={value}
                onChange={onChange}
                readOnly={!onChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-xs text-gray-700 outline-none transition focus:border-orange-400"
            />
        </div>
    );
}

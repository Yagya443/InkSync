export function ToggleRow({ title, description, enabled, onToggle }) {
    return (
        <div className="flex items-center justify-between p-5">
            <div>
                <p className="text-xs font-medium">{title}</p>
                <p className="text-[11px] text-gray-400">{description}</p>
            </div>

            <button
                type="button"
                onClick={onToggle}
                aria-pressed={enabled}
                className={`relative h-5 w-9 rounded-full transition ${
                    enabled ? "bg-orange-500" : "bg-gray-200"
                }`}
            >
                <div
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                        enabled ? "left-4" : "left-0.5"
                    }`}
                />
            </button>
        </div>
    );
}

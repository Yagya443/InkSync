import { useState } from "react";

export function ToggleRow({ title, description, enabled: initialEnabled }) {
    const [enabled, setEnabled] = useState(initialEnabled);
    return (
        <div className="flex items-center justify-between p-5">
            <div>
                <p className="text-xs font-medium">{title}</p>

                <p className="text-[11px] text-gray-400">{description}</p>
            </div>

            <div
                onClick={() => setEnabled(!enabled)}
                className={`relative h-5 w-9 cursor-pointer rounded-full transition ${
                    enabled ? "bg-orange-500" : "bg-gray-200"
                }`}
            >
                <div
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition ${
                        enabled ? "left-4.5" : "left-0.5"
                    }`}
                />
            </div>
        </div>
    );
}

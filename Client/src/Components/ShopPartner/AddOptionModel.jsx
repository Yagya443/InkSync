import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const AddOptionModel = ({ setToggleModel }) => {
    const queryClient = useQueryClient();

    const [name, setName] = useState("");
    const [value, setValue] = useState("");

    const addOptionMutation = useMutation({
        mutationFn: async (optionData) => {
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/options`,
                optionData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                },
            );

            return response.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["myOptions"],
            });

            setToggleModel(false);
            alert("Printing option added successfully");
        },

        onError: (error) => {
            alert(
                error.response?.data?.error ||
                    "Unable to add printing option",
            );
        },
    });

    const handleAddOption = () => {
        const optionName = name.trim().toUpperCase().replace(/\s+/g, "_");
        const optionValue = Number(value);

        if (!optionName || !value || !Number.isFinite(optionValue) || optionValue <= 0) {
            alert("Enter a valid option name and price");
            return;
        }

        if (["BW", "COLOR"].includes(optionName)) {
            alert("This option name is reserved");
            return;
        }

        addOptionMutation.mutate({
            name: optionName,
            value: optionValue,
        });
    };

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50">
            <div className="w-72 rounded-xl bg-white p-5">
                <h2 className="mb-2 text-sm font-semibold text-gray-800">
                    Add Option
                </h2>

                <div className="mb-2">
                    <label className="mb-1 block text-[11px] font-medium text-gray-500">
                        Option Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 outline-none transition focus:border-orange-400"
                        placeholder="Enter option"
                    />
                </div>

                <div className="mb-4">
                    <label className="mb-1 block text-[11px] font-medium text-gray-500">
                        Value
                    </label>

                    <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 outline-none transition focus:border-orange-400"
                        placeholder="Enter value"
                    />
                </div>

                <div className="flex justify-end gap-2">
                    <button
                        onClick={() => setToggleModel(false)}
                        disabled={addOptionMutation.isPending}
                        className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleAddOption}
                        disabled={addOptionMutation.isPending}
                        className="rounded-lg bg-orange-500 px-4 py-2 text-xs font-medium text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {addOptionMutation.isPending
                            ? "Adding..."
                            : "Add Option"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddOptionModel;

import { MdPrint, MdSave, MdAdd } from "react-icons/md";
import { InputField } from "../../../Components/ShopPartner/InputField";
import { useQueryClient, useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import AddOptionModel from "../../../Components/ShopPartner/AddOptionModel";

const Pricing = () => {
    const [togglemodel, setToggleModel] = useState(false);

    const [updatedPrices, setUpdatedPrices] = useState({});
    const queryClient = useQueryClient();

    const {
        data: priceData,
        isError,
        isLoading,
    } = useQuery({
        queryKey: ["myOptions"],
        queryFn: async () => {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/options`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                },
            );

            return response.data.options;
        },
    });

    const updatePricing = useMutation({
        mutationFn: async (updatedPrice) => {
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/options`,
                updatedPrice,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                },
            );
            return response.data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries(["myOptions"]);
            setUpdatedPrices({});
            alert("Profile updated successfully");
        },

        onError: (error) => {
            console.log(error);

            alert(error.response?.data?.message || "Unable to update profile");
        },
    });

    const handleSavePrice = () => {
        Object.entries(updatedPrices).forEach(([name, value]) => {
            updatePricing.mutate({
                name,
                value: value,
            });
        });
    };

    const deleteOptionMutation = useMutation({
        mutationFn: async (name) => {
            const response = await axios.delete(
                `${import.meta.env.VITE_API_URL}/options/${name}`,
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
        },

        onError: (error) => {
            alert(
                error.response?.data?.error ||
                    "Unable to delete printing option",
            );

        },
    });

    if (isLoading) {
        return <div className="p-7">Loading settings...</div>;
    }

    if (isError) {
        return (
            <div className="p-7 text-red-500">Unable to load shop profile.</div>
        );
    }

    return (
        <>
            <div className="rounded-xl border border-gray-200 bg-white">
                <div className="flex items-center gap-3 border-b border-gray-100 p-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                        <MdPrint size={20} />
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold">
                            Printing & Pricing
                        </h3>

                        <p className="text-xs text-gray-400">
                            Configure your printing prices
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-5 p-5">
                    {priceData.map((pricedata) => (
                        <divF
                            className="flex items-end gap-2"
                            key={pricedata.name}
                        >
                            <div className="flex-1">
                                <InputField
                                    label={pricedata.name}
                                    value={
                                        updatedPrices[pricedata.name] ??
                                        pricedata.value
                                    }
                                    onChange={(e) =>
                                        setUpdatedPrices({
                                            ...updatedPrices,
                                            [pricedata.name]: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <button
                                onClick={() =>
                                    deleteOptionMutation.mutate(pricedata.name)
                                }
                                className="rounded-md bg-red-50 p-1.5 text-red-500 hover:bg-red-100"
                                title="Delete option"
                            >
                                Delete
                            </button>
                        </divF>
                    ))}
                </div>

                <div className="flex justify-end border-t border-gray-100 p-5 gap-4">
                    <button
                        onClick={() => setToggleModel(true)}
                        className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                    >
                        <MdAdd size={16} />
                        Add Options
                    </button>
                    <button
                        onClick={handleSavePrice}
                        className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                    >
                        <MdSave size={16} />
                        Save Changes
                    </button>
                </div>

                {togglemodel && (
                    <AddOptionModel setToggleModel={setToggleModel} />
                )}
            </div>
        </>
    );
};

export default Pricing;

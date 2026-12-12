import { useEffect, useState } from "react";
import { MdStore, MdSave } from "react-icons/md";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { InputField } from "../../../Components/ShopPartner/InputField";

const ShopProfile = () => {
    const queryClient = useQueryClient();

    const [profile, setProfile] = useState({
        shopName: "",
        ownerName: "",
        email: "",
        location: "",
    });

    const {
        data: profileData,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["shopProfile"],
        queryFn: async () => {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/settings/profile`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                },
            );

            return response.data.profile;
        },
    });

    const updateProfileMutation = useMutation({
        mutationFn: async (updatedData) => {
            const response = await axios.patch(
                `${import.meta.env.VITE_API_URL}/settings/profile`,
                updatedData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                },
            );

            return response.data.profile;
        },

        onSuccess: (updatedProfile) => {
            queryClient.setQueryData(["shopProfile"], updatedProfile);
            alert("Profile updated successfully");
        },

        onError: (error) => {
            console.log(error);

            alert(error.response?.data?.message || "Unable to update profile");
        },
    });

    const handleProfileUpdation = () => {
        setProfile({
            shopName: profileData?.shopName || "",
            ownerName: profileData?.ownerName || "",
            email: profileData?.email || "",
            location: profileData?.location || "",
        });
    };

    useEffect(() => {
        handleProfileUpdation();
    }, [profileData]);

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
                        <MdStore size={20} />
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold">Shop Profile</h3>
                        <p className="text-xs text-gray-400">
                            Manage your stationery shop information
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-5 p-5">
                    <InputField
                        label="Shop Name"
                        value={profile.shopName}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                shopName: e.target.value,
                            })
                        }
                    />

                    <InputField
                        label="Owner Name"
                        value={profile.ownerName}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                ownerName: e.target.value,
                            })
                        }
                    />

                    <InputField
                        label="Email"
                        value={profile.email}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                email: e.target.value,
                            })
                        }
                    />

                    <InputField
                        label="Shop Address"
                        value={profile.location}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                location: e.target.value,
                            })
                        }
                    />
                </div>

                <div className="flex justify-end border-t border-gray-100 p-5 gap-4">
                    <button
                        onClick={() => updateProfileMutation.mutate(profile)}
                        className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                    >
                        <MdSave size={16} />
                        Save Changes
                    </button>
                </div>
            </div>
        </>
    );
};

export default ShopProfile;

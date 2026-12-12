import React, { useEffect, useState } from "react";
import {
    MdSecurity,
    MdLock,
} from "react-icons/md";
import AddOptionModel from "../../../Components/ShopPartner/AddOptionModel";
import ShopProfile from "./ShopProfile.Setting";
import Pricing from "./Pricing.Setting";
import Order from "./Order.Setting";
import Finance from "./Finance.Setting";

const Setting = () => {
    const [toggleModel, setToggleModel] = useState(false);

    

    return (
        <div className="min-h-screen bg-[#f8f8f7] p-7 text-[#171717]">
            <div className="mb-7">
                <h2 className="text-2xl font-semibold">Settings</h2>

                <p className="text-xs text-gray-500">
                    Manage your InkSync shop and application preferences
                </p>
            </div>

            <div className="flex flex-col gap-6">
                {/* Shopprofile */}
                <ShopProfile />

                {/* Printing & Pricing */}
                <Pricing />

                {/* Order Settings */}
                <Order />

                <div className="rounded-xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-3 border-b border-gray-100 p-5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                            <MdSecurity size={20} />
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold">Security</h3>
                            <p className="text-xs text-gray-400">
                                Manage your account security
                            </p>
                        </div>
                    </div>

                    <div className="divide-y divide-gray-100">
                        <div className="flex items-center justify-between p-5">
                            <div>
                                <p className="text-xs font-medium">Password</p>
                                <p className="mt-1 text-[11px] text-gray-400">
                                    Change your account password
                                </p>
                            </div>
                            <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50">
                                <MdLock size={15} />
                                Change Password
                            </button>
                        </div>

                        <div className="flex items-center justify-between p-5">
                            <div>
                                <p className="text-xs font-medium">
                                    Active Sessions
                                </p>
                                <p className="mt-1 text-[11px] text-gray-400">
                                    Manage devices currently logged into your
                                    account
                                </p>
                            </div>
                            <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50">
                                Manage Sessions
                            </button>
                        </div>
                    </div>
                </div>

                {/* Finance */}
                <Finance />

                <div className="rounded-xl border border-red-200 bg-white">
                    <div className="border-b border-red-100 p-5">
                        <h3 className="text-sm font-semibold text-red-500">
                            Danger Zone
                        </h3>
                        <p className="mt-1 text-xs text-gray-400">
                            Actions in this section can affect your shop
                        </p>
                    </div>
                    <div className="flex items-center justify-between p-5">
                        <div>
                            <p className="text-xs font-medium">
                                Temporarily Disable Shop
                            </p>
                            <p className="mt-1 text-[11px] text-gray-400">
                                Stop receiving new orders temporarily
                            </p>
                        </div>
                        <button className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50">
                            Disable Shop
                        </button>
                    </div>
                </div>
            </div>

            {toggleModel && <AddOptionModel setToggleModel={setToggleModel} />}
        </div>
    );
};

export default Setting;

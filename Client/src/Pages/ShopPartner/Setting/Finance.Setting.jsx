import { FaRupeeSign } from "react-icons/fa";


const Finance = () => {
    return (
        <>
            <div className="rounded-xl border border-gray-200 bg-white">
                <div className="flex items-center gap-3 border-b border-gray-100 p-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                        <FaRupeeSign size={20} />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold">Finance</h3>

                        <p className="text-xs text-gray-400">
                            Manage your payouts and payment account
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    <div className="flex items-center justify-between p-5">
                        <div>
                            <p className="text-xs font-medium">
                                Razorpay Account
                            </p>

                            <p className="mt-1 text-[11px] text-gray-400">
                                Account connected to receive payments from
                                customers
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-medium text-green-600">
                                Connected
                            </span>

                            <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50">
                                Manage
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-5">
                        <div>
                            <p className="text-xs font-medium">
                                Account Holder
                            </p>

                            <p className="mt-1 text-[11px] text-gray-400">
                                Name registered with your payment account
                            </p>
                        </div>

                        <p className="text-xs font-medium text-gray-700">
                            Yagna Vyas
                        </p>
                    </div>

                    <div className="flex items-center justify-between p-5">
                        <div>
                            <p className="text-xs font-medium">Bank Account</p>

                            <p className="mt-1 text-[11px] text-gray-400">
                                Bank account used for receiving settlements
                            </p>
                        </div>

                        <p className="text-xs font-medium text-gray-700">
                            •••• 4821
                        </p>
                    </div>

                    <div className="flex items-center justify-between p-5">
                        <div>
                            <p className="text-xs font-medium">IFSC Code</p>

                            <p className="mt-1 text-[11px] text-gray-400">
                                IFSC code of your registered bank account
                            </p>
                        </div>

                        <p className="text-xs font-medium text-gray-700">
                            HDFC0001234
                        </p>
                    </div>

                    <div className="flex items-center justify-between p-5">
                        <div>
                            <p className="text-xs font-medium">
                                Total Earnings
                            </p>

                            <p className="mt-1 text-[11px] text-gray-400">
                                Total amount earned through InkSync
                            </p>
                        </div>

                        <p className="text-sm font-semibold text-green-600">
                            ₹4,320
                        </p>
                    </div>

                    <div className="flex items-center justify-between p-5">
                        <div>
                            <p className="text-xs font-medium">Payouts</p>

                            <p className="mt-1 text-[11px] text-gray-400">
                                View your payment settlements and payout history
                            </p>
                        </div>

                        <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50">
                            View Payouts
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Finance;

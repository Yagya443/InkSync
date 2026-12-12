import {
    MdPrint,
} from "react-icons/md";
import { ToggleRow } from "../../../Components/ShopPartner/ToggleRow";

const Order = () => {
    return (
        <>
            <div className="rounded-xl border border-gray-200 bg-white">
                <div className="flex items-center gap-3 border-b border-gray-100 p-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                        <MdPrint size={20} />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold">
                            Order Settings
                        </h3>

                        <p className="text-xs text-gray-400">
                            Control how incoming orders are handled
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-gray-100">
                    <ToggleRow
                        title="Auto Accept Orders"
                        description="Automatically accept incoming print requests"
                        enabled={true}
                    />
                    <ToggleRow
                        title="Allow Orders When Shop Is Closed"
                        description="Allow customers to submit orders when the shop is closed"
                        enabled={false}
                    />
                    <ToggleRow
                        title="New Order"
                        description="Get notified when a new order is received"
                        enabled={true}
                    />
                </div>
            </div>
        </>
    );
};

export default Order;

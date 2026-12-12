import {
    MdPrint,
    MdSave,
    MdAdd,
} from "react-icons/md";
import { InputField } from "../../../Components/ShopPartner/InputField";

const Pricing = () => {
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
                    <InputField label="B&W Printing / Per Page " value="5.00 " />
                    <InputField label="Color Printing / Per Page " value="10.00 " />
                    <InputField label="Spiral Binding / Per Page " value="20.00" />
                </div>

                <div className="flex justify-end border-t border-gray-100 p-5 gap-4">
                    <button
                        onClick={() => setToggleModel(true)}
                        className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                    >
                        <MdAdd size={16} />
                        Add Options
                    </button>

                    <button className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600">
                        <MdSave size={16} />
                        Save Changes
                    </button>
                </div>
            </div>
        </>
    );
};

export default Pricing;

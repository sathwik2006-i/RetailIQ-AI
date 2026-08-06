import { ChevronDown } from "lucide-react";

import { useStore } from "../../contexts/StoreContext";

export default function StoreSelector() {
    const {
        stores,
        selectedStore,
        setSelectedStore,
    } = useStore();

    return (
        <div className="relative">
            <select
                value={selectedStore?.id ?? ""}
                onChange={(e) => {
                    const store = stores.find(
                        (s) => s.id === e.target.value
                    );

                    if (store) {
                        setSelectedStore(store);
                    }
                }}
                className="
                    appearance-none
                    rounded-xl
                    border
                    border-slate-700
                    bg-slate-800
                    px-4
                    py-2
                    pr-10
                    text-white
                    outline-none
                    hover:border-emerald-500
                    transition
                "
            >
                {stores.map((store) => (
                    <option
                        key={store.id}
                        value={store.id}
                    >
                        {store.name}
                    </option>
                ))}
            </select>

            <ChevronDown
                size={18}
                className="
                    pointer-events-none
                    absolute
                    right-3
                    top-3
                    text-slate-400
                "
            />
        </div>
    );
}
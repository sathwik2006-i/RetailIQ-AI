import {
    Plus,
    Search,
} from "lucide-react";

interface Props {
    search: string;

    onSearch: (
        value: string
    ) => void;

    onAdd: () => void;
}

export default function ProductToolbar({

    search,

    onSearch,

    onAdd,

}: Props) {

    return (

        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="relative w-full lg:max-w-md">

                <Search
                    size={18}
                    className="absolute left-4 top-4 text-slate-500"
                />

                <input
                    value={search}
                    onChange={(e) =>
                        onSearch(
                            e.target.value
                        )
                    }
                    placeholder="Search products..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-500"
                />

            </div>

            <button
                onClick={onAdd}
                className="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-600"
            >

                <Plus size={20} />

                Add Product

            </button>

        </div>

    );

}
import { Search } from "lucide-react";

interface Props {

    search: string;

    onSearch: (
        value: string
    ) => void;

}

export default function TransactionToolbar({

    search,

    onSearch,

}: Props) {

    return (

        <div className="mb-8">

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
                    placeholder="Search product..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-500"
                />

            </div>

        </div>

    );

}
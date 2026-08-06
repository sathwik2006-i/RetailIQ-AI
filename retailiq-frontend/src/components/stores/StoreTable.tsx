import {
    Pencil,
    Trash2,
    Store as StoreIcon,
} from "lucide-react";

import type {
    Store,
} from "../../services/store.service";

import {
    useStores,
} from "../../hooks/useStores";

interface Props {

    search: string;

    onEdit: (
        store: Store
    ) => void;

    onDelete: (
        store: Store
    ) => void;

}

export default function StoreTable({

    search,

    onEdit,

    onDelete,

}: Props) {

    const {

        data: stores,

        isLoading,

        isError,

    } = useStores();

    if (isLoading) {

        return (

            <div className="rounded-2xl bg-slate-900 p-8 text-white">

                Loading stores...

            </div>

        );

    }

    if (isError) {

        return (

            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-red-300">

                Unable to load stores.

            </div>

        );

    }

    const query =
        search
            .trim()
            .toLowerCase();

    const filteredStores =
        stores?.filter((store) => {

            if (!query) {

                return true;

            }

            return (

                store.name
                    .toLowerCase()
                    .includes(query)

                ||

                store.city
                    .toLowerCase()
                    .includes(query)

                ||

                store.locality
                    .toLowerCase()
                    .includes(query)

                ||

                store.business_category
                    .toLowerCase()
                    .includes(query)

            );

        });

    if (!filteredStores || filteredStores.length === 0) {

        return (

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

                <StoreIcon
                    size={60}
                    className="mx-auto text-slate-500"
                />

                <h2 className="mt-6 text-2xl font-bold text-white">

                    No Stores Found

                </h2>

                <p className="mt-2 text-slate-400">

                    Create your first store.

                </p>

            </div>

        );

    }

    return (

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

            <table className="min-w-full">

                <thead className="bg-slate-800">

                    <tr>

                        <th className="px-6 py-4 text-left text-slate-300">

                            Store

                        </th>

                        <th className="px-6 py-4 text-left text-slate-300">

                            City

                        </th>

                        <th className="px-6 py-4 text-left text-slate-300">

                            Locality

                        </th>

                        <th className="px-6 py-4 text-left text-slate-300">

                            Category

                        </th>

                        <th className="px-6 py-4 text-center text-slate-300">

                            Status

                        </th>

                        <th className="px-6 py-4 text-center text-slate-300">

                            Actions

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {filteredStores.map((store) => (

                        <tr

                            key={store.id}

                            className="border-t border-slate-800 hover:bg-slate-800/40"

                        >

                            <td className="px-6 py-5 font-semibold text-white">

                                {store.name}

                            </td>

                            <td className="px-6 py-5 text-slate-300">

                                {store.city}

                            </td>

                            <td className="px-6 py-5 text-slate-300">

                                {store.locality}

                            </td>

                            <td className="px-6 py-5 text-slate-300">

                                {store.business_category}

                            </td>

                            <td className="px-6 py-5 text-center">

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                        store.is_active
                                            ? "bg-emerald-500/20 text-emerald-400"
                                            : "bg-red-500/20 text-red-400"
                                    }`}
                                >

                                    {store.is_active
                                        ? "Active"
                                        : "Inactive"}

                                </span>

                            </td>

                            <td className="px-6 py-5">

                                <div className="flex justify-center gap-3">

                                    <button

                                        onClick={() =>
                                            onEdit(store)
                                        }

                                        className="rounded-lg bg-blue-500/20 p-2 text-blue-400 transition hover:bg-blue-500/30"

                                    >

                                        <Pencil size={18} />

                                    </button>

                                    <button

                                        onClick={() =>
                                            onDelete(store)
                                        }

                                        className="rounded-lg bg-red-500/20 p-2 text-red-400 transition hover:bg-red-500/30"

                                    >

                                        <Trash2 size={18} />

                                    </button>

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}
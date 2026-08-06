import { useEffect, useState } from "react";

import {
    useCreateStore,
    useUpdateStore,
} from "../../hooks/useStores";

import type {
    Store,
} from "../../services/store.service";

interface Props {

    open: boolean;

    onClose: () => void;

    store: Store | null;

}

export default function StoreModal({

    open,

    onClose,

    store,

}: Props) {

    const createStore = useCreateStore();

    const updateStore = useUpdateStore();

    const [name, setName] = useState("");

    const [city, setCity] = useState("");

    const [locality, setLocality] = useState("");

    const [businessCategory, setBusinessCategory] =
        useState("GROCERY");

    useEffect(() => {

        if (store) {

            setName(store.name);

            setCity(store.city);

            setLocality(store.locality);

            setBusinessCategory(
                store.business_category
            );

        } else {

            setName("");

            setCity("");

            setLocality("");

            setBusinessCategory("GROCERY");

        }

    }, [store]);

    if (!open) {

        return null;

    }

    async function handleSubmit(
        e: React.FormEvent
    ) {

        e.preventDefault();

        if (store) {

            await updateStore.mutateAsync({

                id: store.id,

                store: {

                    name,

                    city,

                    locality,

                    business_category:
                        businessCategory,

                },

            });

        } else {

            await createStore.mutateAsync({

                name,

                city,

                locality,

                business_category:
                    businessCategory,

            });

        }

        onClose();

    }

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg rounded-2xl bg-slate-900 p-8"
            >

                <h2 className="mb-6 text-2xl font-bold text-white">

                    {store
                        ? "Edit Store"
                        : "Add Store"}

                </h2>

                <div className="space-y-5">

                    <input
                        required
                        value={name}
                        onChange={(e) =>
                            setName(
                                e.target.value
                            )
                        }
                        placeholder="Store Name"
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <input
                        required
                        value={city}
                        onChange={(e) =>
                            setCity(
                                e.target.value
                            )
                        }
                        placeholder="City"
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <input
                        required
                        value={locality}
                        onChange={(e) =>
                            setLocality(
                                e.target.value
                            )
                        }
                        placeholder="Locality"
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <select
                        value={businessCategory}
                        onChange={(e) =>
                            setBusinessCategory(
                                e.target.value
                            )
                        }
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    >

                        <option value="GROCERY">Grocery</option>
                        <option value="PHARMACY">Pharmacy</option>
                        <option value="ELECTRONICS">Electronics</option>
                        <option value="FASHION">Fashion</option>
                        <option value="RESTAURANT">Restaurant</option>

                    </select>

                </div>

                <div className="mt-8 flex justify-end gap-4">

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl bg-slate-700 px-5 py-3 text-white"
                    >

                        Cancel

                    </button>

                    <button
                        type="submit"
                        className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white"
                    >

                        Save

                    </button>

                </div>

            </form>

        </div>

    );

}
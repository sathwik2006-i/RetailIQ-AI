import { useDeleteStore } from "../../hooks/useStores";

import type { Store } from "../../services/store.service";

interface Props {

    open: boolean;

    onClose: () => void;

    store: Store | null;

}

export default function DeleteStoreDialog({

    open,

    onClose,

    store,

}: Props) {

    const deleteStore =
        useDeleteStore();

    if (!open || !store) {

        return null;

    }

    // Preserve narrowed type for TypeScript
    const currentStore = store;

    async function handleDelete() {

        await deleteStore.mutateAsync(
            currentStore.id
        );

        onClose();

    }

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8">

                <h2 className="text-2xl font-bold text-white">

                    Delete Store

                </h2>

                <p className="mt-4 text-slate-400">

                    Are you sure you want to delete

                    <span className="font-semibold text-white">

                        {" "}
                        {currentStore.name}

                    </span>

                    ?

                </p>

                <div className="mt-8 flex justify-end gap-4">

                    <button
                        onClick={onClose}
                        className="rounded-xl bg-slate-700 px-5 py-3 text-white"
                    >

                        Cancel

                    </button>

                    <button
                        onClick={handleDelete}
                        className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white"
                    >

                        Delete

                    </button>

                </div>

            </div>

        </div>

    );

}
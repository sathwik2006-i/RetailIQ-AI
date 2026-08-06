import {
    useDeleteTransaction,
} from "../../hooks/useInventoryTransactions";

import type {
    InventoryTransaction,
} from "../../services/inventoryTransaction.service";

interface Props {

    open: boolean;

    onClose: () => void;

    transaction: InventoryTransaction | null;

}

export default function DeleteTransactionDialog({

    open,

    onClose,

    transaction,

}: Props) {

    const deleteTransaction =
        useDeleteTransaction();

    if (
        !open ||
        !transaction
    ) {

        return null;

    }

    // TypeScript now knows this is never null
    const currentTransaction = transaction;

    async function handleDelete() {

        await deleteTransaction.mutateAsync(
            currentTransaction.id
        );

        onClose();

    }

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8">

                <h2 className="text-2xl font-bold text-white">

                    Delete Sales Record

                </h2>

                <p className="mt-4 text-slate-400">

                    This action cannot be undone.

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
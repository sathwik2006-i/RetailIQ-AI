import { useState } from "react";

import {
    useCreateTransaction,
} from "../../hooks/useInventoryTransactions";

import type {
    TransactionType,
} from "../../services/inventoryTransaction.service";

interface Props {

    open: boolean;

    onClose: () => void;

}

export default function TransactionModal({

    open,

    onClose,

}: Props) {

    const createTransaction =
        useCreateTransaction();

    const [
        inventoryId,
        setInventoryId,
    ] = useState("");

    const [
        quantity,
        setQuantity,
    ] = useState(1);

    const [
        type,
        setType,
    ] = useState<TransactionType>("SALE");

    const [
        notes,
        setNotes,
    ] = useState("");

    if (!open) {

        return null;

    }

    async function handleSubmit(
        e: React.FormEvent
    ) {

        e.preventDefault();

        await createTransaction.mutateAsync({

            inventory_id: inventoryId,

            transaction_type: type,

            quantity,

            notes,

        });

        onClose();

        setInventoryId("");

        setQuantity(1);

        setNotes("");

        setType("SALE");

    }

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg rounded-2xl bg-slate-900 p-8"
            >

                <h2 className="mb-6 text-2xl font-bold text-white">

                    Record Sale

                </h2>

                <div className="space-y-5">

                    <input
                        required
                        value={inventoryId}
                        onChange={(e)=>
                            setInventoryId(
                                e.target.value
                            )
                        }
                        placeholder="Inventory ID"
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <select
                        value={type}
                        onChange={(e)=>
                            setType(
                                e.target.value as TransactionType
                            )
                        }
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    >

                        <option value="SALE">
                            Sale
                        </option>

                        <option value="PURCHASE">
                            Purchase
                        </option>

                        <option value="RETURN">
                            Return
                        </option>

                        <option value="DAMAGE">
                            Damage
                        </option>

                        <option value="ADJUSTMENT">
                            Adjustment
                        </option>

                    </select>

                    <input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e)=>
                            setQuantity(
                                Number(
                                    e.target.value
                                )
                            )
                        }
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    />

                    <textarea
                        rows={3}
                        value={notes}
                        onChange={(e)=>
                            setNotes(
                                e.target.value
                            )
                        }
                        placeholder="Notes"
                        className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
                    />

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
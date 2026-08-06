import {
    AlertTriangle,
    Loader2,
} from "lucide-react";

import { useDeleteProduct } from "../../hooks/useProducts";

import type { Product } from "../../services/product.service";

interface Props {
    open: boolean;
    product: Product | null;
    onClose: () => void;
}

export default function DeleteProductDialog({
    open,
    product,
    onClose,
}: Props) {

    const deleteMutation =
        useDeleteProduct();

    if (!open || !product) {
        return null;
    }

    // Preserve the narrowed type for TypeScript
    const currentProduct = product;

    async function handleDelete() {

        try {

            await deleteMutation.mutateAsync({

                id: currentProduct.id,

                storeId: currentProduct.store_id,

            });

            onClose();

        } catch (error) {

            console.error(
                "Failed to delete product",
                error
            );

        }

    }

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <div className="flex justify-center">

                    <div className="rounded-full bg-red-500/20 p-4">

                        <AlertTriangle
                            size={42}
                            className="text-red-400"
                        />

                    </div>

                </div>

                <h2 className="mt-6 text-center text-2xl font-bold text-white">

                    Delete Product

                </h2>

                <p className="mt-3 text-center text-slate-400">

                    Are you sure you want to permanently delete

                    <span className="font-semibold text-white">

                        {" "}
                        {currentProduct.name}

                    </span>

                    ?

                </p>

                <p className="mt-2 text-center text-sm text-red-400">

                    This action cannot be undone.

                </p>

                <div className="mt-8 flex justify-end gap-3">

                    <button

                        onClick={onClose}

                        disabled={
                            deleteMutation.isPending
                        }

                        className="rounded-xl border border-slate-700 px-5 py-3 text-white transition hover:bg-slate-800 disabled:opacity-60"

                    >

                        Cancel

                    </button>

                    <button

                        onClick={handleDelete}

                        disabled={
                            deleteMutation.isPending
                        }

                        className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-600 disabled:opacity-60"

                    >

                        {deleteMutation.isPending && (

                            <Loader2
                                size={18}
                                className="animate-spin"
                            />

                        )}

                        {deleteMutation.isPending

                            ? "Deleting..."

                            : "Delete"}

                    </button>

                </div>

            </div>

        </div>

    );

}
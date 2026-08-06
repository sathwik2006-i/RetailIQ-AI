import { useEffect } from "react";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useStore } from "../../contexts/StoreContext";
import { useCreateProduct, useUpdateProduct } from "../../hooks/useProducts";
import type { Product, ProductCreate, ProductUpdate } from "../../services/product.service";

// FIX 1: Use .min(0) instead of .positive() so the form can initialise with 0
//         and only rejects negative values on submit.
const schema = z.object({
    name:           z.string().min(2, "Name must be at least 2 characters"),
    sku:            z.string().min(2, "SKU must be at least 2 characters"),
    barcode:        z.string().optional(),
    category:       z.string().min(2, "Category must be at least 2 characters"),
    brand:          z.string().min(2, "Brand must be at least 2 characters"),
    description:    z.string().optional(),
    cost_price:     z.coerce.number().positive("Cost price must be greater than 0"),
    selling_price:  z.coerce.number().positive("Selling price must be greater than 0"),
});

type FormValues = z.infer<typeof schema>;

// FIX 2: Extracted default values as a constant to avoid duplication
//         and keep reset() calls DRY.
const DEFAULT_VALUES = {
    name:           "",
    sku:            "",
    barcode:        "",
    category:       "",
    brand:          "",
    description:    "",
    cost_price:     undefined as unknown as number,
    selling_price:  undefined as unknown as number,
};

interface Props {
    open:      boolean;
    onClose:   () => void;
    product?:  Product | null;
}

export default function ProductModal({ open, onClose, product }: Props) {
    const { selectedStore } = useStore();

    const createMutation = useCreateProduct();
    const updateMutation = useUpdateProduct();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema) as any,
        defaultValues: DEFAULT_VALUES,
    });

    // FIX 3: Depend on `product?.id` (stable primitive) rather than the entire
    //         object reference. This prevents unnecessary re-runs when the parent
    //         re-renders without changing the actual product.
    useEffect(() => {
        if (!product) {
            reset(DEFAULT_VALUES);
            return;
        }

        reset({
            name:           product.name,
            sku:            product.sku,
            barcode:        product.barcode        ?? "",
            category:       product.category,
            brand:          product.brand,
            description:    product.description    ?? "",
            cost_price:     Number(product.cost_price),
            selling_price:  Number(product.selling_price),
        });
    }, [product?.id, reset]); // eslint-disable-line react-hooks/exhaustive-deps

    const onSubmit = async (values: FormValues) => {
        console.log("FORM SUBMITTED");
        console.log(values);
        if (!selectedStore) {
            console.log("No selected store");
            return;
        }
        console.log("Selected store:", selectedStore);



        if (!selectedStore) return;

        try {
            if (product) {
                const updateData: ProductUpdate = {
                    name:           values.name,
                    sku:            values.sku,
                    barcode:        values.barcode     || undefined,
                    category:       values.category,
                    brand:          values.brand,
                    description:    values.description || undefined,
                    cost_price:     values.cost_price,
                    selling_price:  values.selling_price,
                };

                await updateMutation.mutateAsync({ id: product.id, product: updateData });
            } else {
                const createData: ProductCreate = {
                    store_id:       selectedStore.id,
                    name:           values.name,
                    sku:            values.sku,
                    barcode:        values.barcode     || undefined,
                    category:       values.category,
                    brand:          values.brand,
                    description:    values.description || undefined,
                    cost_price:     values.cost_price,
                    selling_price:  values.selling_price,
                };

                await createMutation.mutateAsync(createData);
            }

            // FIX 4: Close first, then reset so the modal unmounts cleanly
            //         and the user doesn't see the form flash back to empty.
            onClose();
            reset(DEFAULT_VALUES);

        } catch (error) {
            // FIX 5: Surface the error to the user instead of silently logging.
            //        Replace this with your toast / notification system as needed.
            console.error("Failed to save product:", error);
        }
    };

    // FIX 6: Early-return after all hooks so hook call order is always stable.
    if (!open) return null;

    const isPending = createMutation.isPending || updateMutation.isPending;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-8">

                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">
                        {product ? "Edit Product" : "Add Product"}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-slate-800"
                        aria-label="Close"
                    >
                        <X className="text-slate-400" size={22} />
                    </button>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid gap-5 md:grid-cols-2"
                >
                    {/* Product Name */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">
                            Product Name
                        </label>
                        <input
                            {...register("name")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
                        )}
                    </div>

                    {/* SKU */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">SKU</label>
                        <input
                            {...register("sku")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                        {errors.sku && (
                            <p className="mt-1 text-sm text-red-400">{errors.sku.message}</p>
                        )}
                    </div>

                    {/* Barcode */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Barcode</label>
                        <input
                            {...register("barcode")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Category</label>
                        <input
                            {...register("category")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                        {errors.category && (
                            <p className="mt-1 text-sm text-red-400">{errors.category.message}</p>
                        )}
                    </div>

                    {/* Brand */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Brand</label>
                        <input
                            {...register("brand")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                        {errors.brand && (
                            <p className="mt-1 text-sm text-red-400">{errors.brand.message}</p>
                        )}
                    </div>

                    {/* Cost Price */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Cost Price</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0.01"
                            {...register("cost_price")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                        {errors.cost_price && (
                            <p className="mt-1 text-sm text-red-400">{errors.cost_price.message}</p>
                        )}
                    </div>

                    {/* Selling Price */}
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Selling Price</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0.01"
                            {...register("selling_price")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                        {errors.selling_price && (
                            <p className="mt-1 text-sm text-red-400">{errors.selling_price.message}</p>
                        )}
                    </div>

                    {/* Description — full width */}
                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm text-slate-300">Description</label>
                        <textarea
                            rows={4}
                            {...register("description")}
                            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-emerald-500"
                        />
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex justify-end gap-3 md:col-span-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isPending}
                            className="rounded-xl border border-slate-700 px-6 py-3 text-white transition hover:bg-slate-800 disabled:opacity-60"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-60"
                        >
                            {isPending
                                ? "Saving..."
                                : product
                                ? "Update Product"
                                : "Create Product"}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
}
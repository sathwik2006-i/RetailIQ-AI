import { Pencil, Trash2, Package } from "lucide-react";

import type { Product } from "../../services/product.service";
import { useStore } from "../../contexts/StoreContext";
import { useProducts } from "../../hooks/useProducts";

interface Props {
    search:   string;
    onEdit:   (product: Product) => void;
    onDelete: (product: Product) => void;
}

// FIX 1: Add minimumFractionDigits so values are always "₹1,200.00",
//         never "₹1,200" — consistent regardless of the stored value.
const currency = new Intl.NumberFormat("en-IN", {
    style:                 "currency",
    currency:              "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export default function ProductTable({ search, onEdit, onDelete }: Props) {
    const { selectedStore } = useStore();

    const { data: products, isLoading, isError } = useProducts(selectedStore?.id);

    if (isLoading) {
        return (
            <div className="rounded-2xl bg-slate-900 p-8 text-white">
                Loading products...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-red-300">
                Unable to load products.
            </div>
        );
    }

    // FIX 2: Compute the normalised search value once, outside the filter
    //         callback, so it isn't re-evaluated on every iteration.
    const query = search.trim().toLowerCase();

    const filteredProducts = products?.filter((product) => {
        if (!query) return true;

        return (
            product.name.toLowerCase().includes(query)     ||
            product.sku.toLowerCase().includes(query)      ||
            product.brand.toLowerCase().includes(query)    ||
            product.category.toLowerCase().includes(query)
        );
    });

    if (!filteredProducts || filteredProducts.length === 0) {
        return (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">
                <Package size={60} className="mx-auto text-slate-500" />
                <h2 className="mt-6 text-2xl font-bold text-white">No Products Found</h2>
                <p className="mt-2 text-slate-400">
                    Try changing your search or add a new product.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            <table className="min-w-full">
                <thead className="bg-slate-800">
                    <tr>
                        <th className="px-6 py-4 text-left text-slate-300">Product</th>
                        <th className="px-6 py-4 text-left text-slate-300">Category</th>
                        <th className="px-6 py-4 text-left text-slate-300">Brand</th>
                        <th className="px-6 py-4 text-left text-slate-300">SKU</th>
                        <th className="px-6 py-4 text-right text-slate-300">Cost</th>
                        <th className="px-6 py-4 text-right text-slate-300">Selling</th>
                        <th className="px-6 py-4 text-center text-slate-300">Status</th>
                        <th className="px-6 py-4 text-center text-slate-300">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {/* FIX 3: Removed stray tab characters that were breaking
                               indentation inside the map callback. */}
                    {filteredProducts.map((product) => (
                        <tr
                            key={product.id}
                            className="border-t border-slate-800 transition hover:bg-slate-800/40"
                        >
                            {/* Product name + barcode */}
                            <td className="px-6 py-5">
                                <p className="font-semibold text-white">{product.name}</p>
                                <p className="text-sm text-slate-400">
                                    {product.barcode ?? "-"}
                                </p>
                            </td>

                            <td className="px-6 py-5 text-slate-300">{product.category}</td>
                            <td className="px-6 py-5 text-slate-300">{product.brand}</td>
                            <td className="px-6 py-5 text-slate-300">{product.sku}</td>

                            {/* Cost price */}
                            <td className="px-6 py-5 text-right text-slate-300">
                                {currency.format(Number(product.cost_price))}
                            </td>

                            {/* Selling price */}
                            <td className="px-6 py-5 text-right font-semibold text-emerald-400">
                                {currency.format(Number(product.selling_price))}
                            </td>

                            {/* Status badge */}
                            <td className="px-6 py-5 text-center">
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                        product.is_active
                                            ? "bg-emerald-500/20 text-emerald-400"
                                            : "bg-red-500/20 text-red-400"
                                    }`}
                                >
                                    {product.is_active ? "Active" : "Inactive"}
                                </span>
                            </td>

                            {/* Actions */}
                            <td className="px-6 py-5">
                                <div className="flex justify-center gap-3">
                                    {/* FIX 4: Added aria-label to icon-only buttons
                                               for screen-reader accessibility. */}
                                    <button
                                        type="button"
                                        aria-label={`Edit ${product.name}`}
                                        onClick={() => onEdit(product)}
                                        className="rounded-lg bg-blue-500/20 p-2 text-blue-400 transition hover:bg-blue-500/30"
                                    >
                                        <Pencil size={18} />
                                    </button>

                                    <button
                                        type="button"
                                        aria-label={`Delete ${product.name}`}
                                        onClick={() => onDelete(product)}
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
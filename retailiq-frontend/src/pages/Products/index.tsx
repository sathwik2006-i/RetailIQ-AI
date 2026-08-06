import { useState } from "react";

import type { Product } from "../../services/product.service";

import PageHeader from "../../components/common/PageHeader";

import ProductToolbar from "../../components/products/ProductToolbar";
import ProductTable from "../../components/products/ProductTable";
import ProductModal from "../../components/products/ProductModal";
import DeleteProductDialog from "../../components/products/DeleteProductDialog";
import ProductUploadCard from "../../components/products/ProductUploadCard";

export default function Products() {

    const [search, setSearch] =
        useState("");

    const [
        modalOpen,
        setModalOpen,
    ] = useState(false);

    const [
        deleteOpen,
        setDeleteOpen,
    ] = useState(false);

    const [
        selectedProduct,
        setSelectedProduct,
    ] = useState<Product | null>(null);

    function handleAddProduct() {

        setSelectedProduct(null);

        setModalOpen(true);

    }

    function handleEditProduct(
        product: Product
    ) {

        setSelectedProduct(product);

        setModalOpen(true);

    }

    function handleDeleteProduct(
        product: Product
    ) {

        setSelectedProduct(product);

        setDeleteOpen(true);

    }

    return (

        <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

            <PageHeader />

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h1 className="text-4xl font-bold text-white">

                    Products

                </h1>

                <p className="mt-2 text-slate-400">

                    Manage your product catalog for the selected store.

                </p>

            </section>

            <ProductToolbar
                search={search}
                onSearch={setSearch}
                onAdd={handleAddProduct}
            />
            <ProductUploadCard />

            <ProductTable
                search={search}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
            />

            <ProductModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                product={selectedProduct}
            />

            <DeleteProductDialog
                open={deleteOpen}
                onClose={() => setDeleteOpen(false)}
                product={selectedProduct}
            />

        </main>

    );

}
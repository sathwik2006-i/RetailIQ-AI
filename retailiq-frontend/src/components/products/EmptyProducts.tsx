import { Package } from "lucide-react";

export default function EmptyProducts() {

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-16 text-center">

            <Package
                size={70}
                className="mx-auto text-slate-600"
            />

            <h2 className="mt-6 text-2xl font-bold text-white">
                No Products Found
            </h2>

            <p className="mt-3 text-slate-400">
                Add your first product to start managing your catalog.
            </p>

        </div>

    );

}
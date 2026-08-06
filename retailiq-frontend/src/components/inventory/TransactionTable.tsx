import { Package } from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useRetailSales } from "../../hooks/useRetailSales";

interface Props {

    search: string;

}

export default function TransactionTable({

    search,

}: Props) {

    const {

        selectedStore,

    } = useStore();

    const {

        data: sales,

        isLoading,

        isError,

    } = useRetailSales(
        selectedStore?.id
    );

    if (isLoading) {

        return (

            <div className="rounded-2xl bg-slate-900 p-8 text-white">

                Loading Inventory History...

            </div>

        );

    }

    if (isError) {

        return (

            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-red-300">

                Failed to load Inventory History.

            </div>

        );

    }

    const query =

        search

            .trim()

            .toLowerCase();

    const filtered =

        sales?.filter((sale) =>

            sale.product_name

                .toLowerCase()

                .includes(query)

        );

    if (!filtered || filtered.length === 0) {

        return (

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

                <Package
                    size={60}
                    className="mx-auto text-slate-500"
                />

                <h2 className="mt-6 text-2xl font-bold text-white">

                    No Sales History

                </h2>

                <p className="mt-2 text-slate-400">

                    Upload a Sales CSV to populate inventory history.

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

                            Date

                        </th>

                        <th className="px-6 py-4 text-left text-slate-300">

                            Product

                        </th>

                        <th className="px-6 py-4 text-center text-slate-300">

                            Quantity

                        </th>

                        <th className="px-6 py-4 text-center text-slate-300">

                            Cost

                        </th>

                        <th className="px-6 py-4 text-center text-slate-300">

                            Selling

                        </th>

                        <th className="px-6 py-4 text-center text-slate-300">

                            Revenue

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {filtered.map((sale) => (

                        <tr
                            key={sale.id}
                            className="border-t border-slate-800 hover:bg-slate-800/40"
                        >

                            <td className="px-6 py-5 text-slate-300">

                                {sale.sale_date}

                            </td>

                            <td className="px-6 py-5 font-semibold text-white">

                                {sale.product_name}

                            </td>

                            <td className="px-6 py-5 text-center text-white">

                                {sale.quantity}

                            </td>

                            <td className="px-6 py-5 text-center text-slate-300">

                                ₹{sale.cost_price}

                            </td>

                            <td className="px-6 py-5 text-center text-slate-300">

                                ₹{sale.selling_price}

                            </td>

                            <td className="px-6 py-5 text-center font-semibold text-emerald-400">

                                ₹{(

                                    Number(

                                        sale.selling_price

                                    ) *

                                    sale.quantity

                                ).toFixed(2)}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}
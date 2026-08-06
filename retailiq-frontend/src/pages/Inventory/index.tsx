import { useMemo, useState } from "react";

import PageHeader from "../../components/common/PageHeader";

import { useStore } from "../../contexts/StoreContext";
import { useRetailSales } from "../../hooks/useRetailSales";

export default function Inventory() {

    const { selectedStore } = useStore();

    const [search, setSearch] = useState("");

    const {
        data: sales = [],
        isLoading,
        isError,
    } = useRetailSales(selectedStore?.id);

    const filteredSales = useMemo(() => {

        const query = search.trim().toLowerCase();

        return sales.filter((sale) =>

            sale.product_name
                .toLowerCase()
                .includes(query)

        );

    }, [sales, search]);

    const totalUnits = useMemo(() => {

        return filteredSales.reduce(

            (sum, sale) => sum + sale.quantity,

            0

        );

    }, [filteredSales]);

    const totalRevenue = useMemo(() => {

        return filteredSales.reduce(

            (sum, sale) =>

                sum +

                Number(sale.selling_price) *

                    sale.quantity,

            0

        );

    }, [filteredSales]);

    if (isLoading) {

        return (

            <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

                <PageHeader />

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center text-white">

                    Loading Inventory History...

                </div>

            </main>

        );

    }

    if (isError) {

        return (

            <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

                <PageHeader />

                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-10 text-center text-red-300">

                    Failed to load Inventory History.

                </div>

            </main>

        );

    }

    return (

        <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

            <PageHeader />

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h1 className="text-4xl font-bold text-white">

                    Inventory History

                </h1>

                <p className="mt-2 text-slate-400">

                    Historical catalog of products sold through uploaded sales records.

                </p>

            </section>

            <div className="grid gap-6 md:grid-cols-3">

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                    <p className="text-sm text-slate-400">

                        Sales Records

                    </p>

                    <h2 className="mt-3 text-4xl font-bold text-white">

                        {filteredSales.length}

                    </h2>

                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                    <p className="text-sm text-slate-400">

                        Units Sold

                    </p>

                    <h2 className="mt-3 text-4xl font-bold text-emerald-400">

                        {totalUnits}

                    </h2>

                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                    <p className="text-sm text-slate-400">

                        Revenue

                    </p>

                    <h2 className="mt-3 text-4xl font-bold text-cyan-400">

                        ₹{totalRevenue.toFixed(2)}

                    </h2>

                </div>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <input

                    value={search}

                    onChange={(e) =>

                        setSearch(

                            e.target.value

                        )

                    }

                    placeholder="Search product..."

                    className="mb-6 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-emerald-500"

                />

                <div className="overflow-x-auto">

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

                                    Cost Price

                                </th>

                                <th className="px-6 py-4 text-center text-slate-300">

                                    Selling Price

                                </th>

                                <th className="px-6 py-4 text-center text-slate-300">

                                    Revenue

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredSales.length === 0 ? (

                                <tr>

                                    <td

                                        colSpan={6}

                                        className="py-16 text-center text-slate-500"

                                    >

                                        No sales history found.

                                    </td>

                                </tr>

                            ) : (

                                filteredSales.map((sale) => (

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

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </main>

    );

}
interface Props {

    totalTransactions: number;

    totalUnits: number;

}

export default function TransactionOverview({

    totalTransactions,

    totalUnits,

}: Props) {

    return (

        <section className="grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <p className="text-sm text-slate-400">

                    Sales Records

                </p>

                <h2 className="mt-2 text-4xl font-bold text-white">

                    {totalTransactions}

                </h2>

            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <p className="text-sm text-slate-400">

                    Total Units Sold

                </p>

                <h2 className="mt-2 text-4xl font-bold text-emerald-400">

                    {totalUnits}

                </h2>

            </div>

        </section>

    );

}
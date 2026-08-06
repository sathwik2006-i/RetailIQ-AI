interface Props {
    revenue: number;
    cost: number;
    profit: number;
    margin: number;
}

const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export default function FinancialCards({
    revenue,
    cost,
    profit,
    margin,
}: Props) {

    const cards = [
        {
            title: "Revenue",
            value: currency.format(revenue),
            color: "text-emerald-400",
        },
        {
            title: "Cost",
            value: currency.format(cost),
            color: "text-orange-400",
        },
        {
            title: "Profit",
            value: currency.format(profit),
            color: "text-cyan-400",
        },
        {
            title: "Profit Margin",
            value: `${margin.toFixed(2)}%`,
            color: "text-purple-400",
        },
    ];

    return (
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >
                    <p className="text-sm text-slate-400">
                        {card.title}
                    </p>

                    <h2
                        className={`mt-3 text-3xl font-bold ${card.color}`}
                    >
                        {card.value}
                    </h2>
                </div>
            ))}
        </section>
    );
}
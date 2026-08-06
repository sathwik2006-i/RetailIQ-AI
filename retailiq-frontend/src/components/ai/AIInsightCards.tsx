interface Props {

    revenue: number;

    profit: number;

    margin: number;

    topProduct: string;

    healthScore: number;

}

const currency = new Intl.NumberFormat("en-IN", {

    style: "currency",

    currency: "INR",

    minimumFractionDigits: 2,

});

export default function AIInsightCards({

    revenue,

    profit,

    margin,

    topProduct,

    healthScore,

}: Props) {

    const cards = [

        {

            title: "Revenue",

            value: currency.format(revenue),

        },

        {

            title: "Profit",

            value: currency.format(profit),

        },

        {

            title: "Profit Margin",

            value: `${margin.toFixed(1)}%`,

        },

        {

            title: "Top Product",

            value: topProduct,

        },

        {

            title: "Business Health",

            value: `${healthScore.toFixed(1)} / 10`,

        },

    ];

    return (

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

            {cards.map((card) => (

                <div

                    key={card.title}

                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6"

                >

                    <p className="text-sm text-slate-400">

                        {card.title}

                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-emerald-400">

                        {card.value}

                    </h2>

                </div>

            ))}

        </section>

    );

}
interface Props {

    recommendations: string[];

}

export default function AIRecommendations({

    recommendations,

}: Props) {

    return (

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <h2 className="mb-6 text-3xl font-bold text-white">

                🤖 RetailIQ AI Recommendations

            </h2>

            <div className="space-y-4">

                {recommendations.map(

                    (item, index) => (

                        <div

                            key={index}

                            className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-white"

                        >

                            {item}

                        </div>

                    )

                )}

            </div>

        </section>

    );

}
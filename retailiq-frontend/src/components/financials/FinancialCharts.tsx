import {

    Area,

    AreaChart,

    CartesianGrid,

    ResponsiveContainer,

    Tooltip,

    XAxis,

    YAxis,

} from "recharts";

interface Props {

    data: {

        date: string;

        revenue: number;

    }[];

}

export default function FinancialCharts({

    data,

}: Props) {

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-6 text-2xl font-bold text-white">

                Revenue Trend

            </h2>

            <ResponsiveContainer
                width="100%"
                height={350}
            >

                <AreaChart
                    data={data}
                >

                    <CartesianGrid
                        strokeDasharray="3 3"
                    />

                    <XAxis
                        dataKey="date"
                    />

                    <YAxis />

                    <Tooltip />

                    <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#10b981"
                        fill="#10b98133"
                    />

                </AreaChart>

            </ResponsiveContainer>

        </div>

    );

}
import PageHeader from "../../components/common/PageHeader";

import BenchmarkHero from "../../components/benchmark/BenchmarkHero";
import OverallComparison from "../../components/benchmark/OverallComparison";
import ProductBenchmarkTable from "../../components/benchmark/ProductBenchmarkTable";
import MarketOpportunities from "../../components/benchmark/MarketOpportunities";

export default function Benchmark() {
    return (
        <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

            <PageHeader />

            <BenchmarkHero />

            <OverallComparison />

            <ProductBenchmarkTable />

            <MarketOpportunities />

        </main>
    );
}
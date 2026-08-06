import PageHeader from "../../components/common/PageHeader";

import BusinessHealth from "../../components/dashboard/BusinessHealth";
import KPISection from "../../components/dashboard/KPISection";
import RevenueChart from "../../components/dashboard/RevenueChart";
import TodaySnapshot from "../../components/dashboard/TodaySnapshot";
import TopProducts from "../../components/dashboard/TopProducts";
import AIRecommendations from "../../components/dashboard/AIRecommendations";

export default function Dashboard() {
    return (
        <div className="space-y-8">

            <PageHeader />

            <BusinessHealth />

            <KPISection />

            <div className="grid gap-6 lg:grid-cols-3">

                <div className="lg:col-span-2">
                    <RevenueChart />
                </div>

                <TodaySnapshot />

            </div>

            <div className="grid gap-6 lg:grid-cols-2">

                <TopProducts />

                <AIRecommendations />

            </div>

        </div>
    );
}
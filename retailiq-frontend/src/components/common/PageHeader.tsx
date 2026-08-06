import { useAuth } from "../../contexts/AuthContext";
import { useStore } from "../../contexts/StoreContext";

export default function PageHeader() {
    const { user } = useAuth();
    const { selectedStore } = useStore();

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 18
            ? "Good Afternoon"
            : "Good Evening";

    return (
        <div className="mb-8">

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-4xl font-bold text-white">
                        {greeting},{" "}
                        {user?.full_name.split(" ")[0]} 👋
                    </h1>

                    <p className="mt-2 text-slate-400 text-lg">
                        {selectedStore?.name}
                    </p>

                    <p className="text-slate-500">
                        Here's your executive summary for today.
                    </p>

                </div>

            </div>

        </div>
    );
}
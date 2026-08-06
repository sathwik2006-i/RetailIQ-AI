import {
    Bell,
    Search,
    UserCircle,
    Moon,
    Settings,
} from "lucide-react";
import StoreSelector from "./StoreSelector";
import { useAuth } from "../../contexts/AuthContext";

export default function Navbar() {
    const { user } = useAuth();

    return (
        <header className="h-20 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-8">

            <div className="flex items-center gap-5">

                <div className="flex items-center gap-3">

                    <Search className="text-slate-500" />

                    <input
                        placeholder="Search products, customers..."
                        className="
                            bg-slate-800
                            rounded-xl
                            px-4
                            py-2
                            w-80
                            outline-none
                            text-white
                        "
                    />

                </div>

                <StoreSelector />

            </div>

            <div className="flex items-center gap-6">

                <Moon
                    className="text-slate-400 cursor-pointer"
                />

                <Bell
                    className="text-slate-400 cursor-pointer"
                />

                <Settings
                    className="text-slate-400 cursor-pointer"
                />

                <div
                    className="
                        flex
                        items-center
                        gap-3
                        rounded-xl
                        border
                        border-slate-700
                        px-3
                        py-2
                    "
                >
                    <UserCircle
                        size={34}
                        className="text-emerald-400"
                    />

                    <div>

                        <p className="text-sm font-semibold text-white">
                            {user?.full_name ?? "User"}
                        </p>

                        <p className="text-xs text-slate-400">
                            Retail Manager
                        </p>

                    </div>

                </div>

            </div>

        </header>
    );
}
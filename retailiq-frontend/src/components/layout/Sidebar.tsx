import {
    LayoutDashboard,
    BarChart3,
    Bot,
    Trophy,
    Package,
    ShoppingBag,
    Wallet,
    Store,
    LogOut,
} from "lucide-react";

import {
    NavLink,
} from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";

const menu = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Analytics",
        path: "/analytics",
        icon: BarChart3,
    },
    {
        title: "AI Advisor",
        path: "/ai-advisor",
        icon: Bot,
    },
    {
        title: "Benchmark",
        path: "/benchmark",
        icon: Trophy,
    },
    {
        title: "Inventory",
        path: "/inventory",
        icon: Package,
    },
    {
        title: "Products",
        path: "/products",
        icon: ShoppingBag,
    },
    {
        title: "Financials",
        path: "/financials",
        icon: Wallet,
    },
    {
        title: "Stores",
        path: "/stores",
        icon: Store,
    },
];

export default function Sidebar() {

    const { logout } = useAuth();

    return (
        <aside className="flex w-72 flex-col border-r border-slate-800 bg-slate-900">

            <div className="border-b border-slate-800 p-6">

                <h1 className="text-2xl font-bold text-emerald-400">
                    RetailIQ AI
                </h1>

                <p className="mt-1 text-sm text-slate-400">
                    Smart Retail Analytics
                </p>

            </div>

            <nav className="flex-1 px-4 py-6">

                {menu.map((item) => {

                    const Icon = item.icon;

                    return (

                        <NavLink
                            key={item.title}
                            to={item.path}
                            className={({ isActive }) =>
                                `mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                                    isActive
                                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >

                            <Icon size={20} />

                            <span>{item.title}</span>

                        </NavLink>

                    );

                })}

            </nav>

            <div className="border-t border-slate-800 p-5 space-y-4">

                <button
                    onClick={logout}
                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 font-medium text-red-400 transition hover:bg-red-500/20"
                >
                    <LogOut size={18} />
                    Logout
                </button>

                <div className="rounded-xl bg-slate-800 p-4">

                    <p className="text-sm font-medium text-white">
                        RetailIQ AI
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        Version 1.0
                    </p>

                </div>

            </div>

        </aside>
    );

}
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    positive: boolean;
    icon: LucideIcon;
}

export default function StatCard({
    title,
    value,
    change,
    positive,
    icon: Icon,
}: StatCardProps) {
    return (
        <motion.div
            whileHover={{
                y: -5,
                scale: 1.02,
            }}
            className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900
                p-6
                shadow-lg
                transition
            "
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-400">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-white">
                        {value}
                    </h2>

                    <p
                        className={`mt-2 text-sm ${
                            positive
                                ? "text-emerald-400"
                                : "text-red-400"
                        }`}
                    >
                        {change}
                    </p>
                </div>

                <div className="rounded-xl bg-slate-800 p-4">
                    <Icon
                        size={28}
                        className="text-emerald-400"
                    />
                </div>
            </div>
        </motion.div>
    );
}
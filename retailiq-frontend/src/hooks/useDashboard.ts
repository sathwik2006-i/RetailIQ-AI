import { useQuery } from "@tanstack/react-query";

import { getDashboard } from "../services/analytics.service";

export function useDashboard(
    storeId?: string
) {
    return useQuery({
        queryKey: [
            "dashboard",
            storeId,
        ],

        queryFn: () =>
            getDashboard(storeId!),

        enabled: !!storeId,
    });
}
import { useQuery } from "@tanstack/react-query";

import {
    getRevenueAnalytics,
} from "../services/analytics.service";

export function useRevenue(
    storeId?: string
) {
    return useQuery({

        queryKey: [
            "revenue",
            storeId,
        ],

        queryFn: () =>
            getRevenueAnalytics(
                storeId!
            ),

        enabled: !!storeId,

        staleTime: 1000 * 60 * 5,

    });
}
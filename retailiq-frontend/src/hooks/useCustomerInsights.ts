import { useQuery } from "@tanstack/react-query";

import {
    getCustomerInsights,
} from "../services/analytics.service";

export function useCustomerInsights(
    storeId?: string
) {
    return useQuery({
        queryKey: [
            "customer-insights",
            storeId,
        ],

        queryFn: () =>
            getCustomerInsights(storeId!),

        enabled: !!storeId,

        staleTime: 1000 * 60 * 5,
    });
}
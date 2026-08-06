import { useQuery } from "@tanstack/react-query";

import {
    getExpenseAnalytics,
} from "../services/analytics.service";

export function useExpenses(
    storeId?: string
) {
    return useQuery({

        queryKey: [
            "expenses",
            storeId,
        ],

        queryFn: () =>
            getExpenseAnalytics(
                storeId!
            ),

        enabled: !!storeId,

        staleTime: 1000 * 60 * 5,

    });
}
import { useQuery } from "@tanstack/react-query";

import {
    getCategorySales,
} from "../services/analytics.service";

export function useCategorySales(
    storeId?: string
) {
    return useQuery({

        queryKey: [
            "category-sales",
            storeId,
        ],

        queryFn: () =>
            getCategorySales(storeId!),

        enabled: !!storeId,

        staleTime: 1000 * 60 * 5,

    });
}
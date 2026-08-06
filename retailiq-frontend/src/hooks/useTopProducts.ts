import { useQuery } from "@tanstack/react-query";

import {
    getTopProducts,
} from "../services/analytics.service";

export function useTopProducts(
    storeId?: string
) {
    return useQuery({

        queryKey: [
            "top-products",
            storeId,
        ],

        queryFn: () =>
            getTopProducts(storeId!),

        enabled: !!storeId,

    });
}
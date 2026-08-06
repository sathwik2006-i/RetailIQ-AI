import { useQuery } from "@tanstack/react-query";

import {
    getFastMovingProducts,
    getSlowMovingProducts,
} from "../services/analytics.service";

export function useFastMovingProducts(
    storeId?: string
) {
    return useQuery({
        queryKey: ["fast-products", storeId],
        queryFn: () => getFastMovingProducts(storeId!),
        enabled: !!storeId,
        staleTime: 1000 * 60 * 5,
    });
}

export function useSlowMovingProducts(
    storeId?: string
) {
    return useQuery({
        queryKey: ["slow-products", storeId],
        queryFn: () => getSlowMovingProducts(storeId!),
        enabled: !!storeId,
        staleTime: 1000 * 60 * 5,
    });
}
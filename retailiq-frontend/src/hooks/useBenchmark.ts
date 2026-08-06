import { useQuery } from "@tanstack/react-query";

import { getBenchmark } from "../services/benchmark.service";

export function useBenchmark(storeId?: string) {
    return useQuery({
        queryKey: ["benchmark", storeId],
        queryFn: () => getBenchmark(storeId!),
        enabled: !!storeId,
        staleTime: 1000 * 60 * 5,
    });
}
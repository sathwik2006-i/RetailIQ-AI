import { useQuery } from "@tanstack/react-query";

import { getAIAdvisor } from "../services/aiAdvisor.service";

export function useAIAdvisor(
    storeId?: string
) {
    return useQuery({
        queryKey: [
            "ai-advisor",
            storeId,
        ],
        queryFn: () =>
            getAIAdvisor(storeId!),
        enabled: !!storeId,
    });
}
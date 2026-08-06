import api from "./api";

export interface AIAdvisorResponse {
    business_health: number;
    benchmark_score: number;
    summary: string;
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
    priority: string;
}

export async function getAIAdvisor(
    storeId: string
): Promise<AIAdvisorResponse> {
    console.log("AI Store ID:", storeId);
    const response = await api.get(
        `/ai-advisor/${storeId}`
    );
    console.log(response.data);

    return response.data;
}
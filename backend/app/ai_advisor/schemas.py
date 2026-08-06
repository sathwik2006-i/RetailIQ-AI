from pydantic import BaseModel


class AIAdvisorResponse(BaseModel):
    business_health: int

    benchmark_score: int

    summary: str

    strengths: list[str]

    weaknesses: list[str]

    recommendations: list[str]

    priority: str
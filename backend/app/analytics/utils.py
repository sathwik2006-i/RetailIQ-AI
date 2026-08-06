from __future__ import annotations


def classify_expense(description: str) -> str:
    description = description.lower()

    rules = {
        "Inventory": [
            "inventory",
            "purchase",
            "stock",
            "supplier",
        ],
        "Salary": [
            "salary",
            "payroll",
            "employee",
        ],
        "Rent": [
            "rent",
            "lease",
        ],
        "Utilities": [
            "electricity",
            "water",
            "internet",
            "gas",
            "utility",
        ],
        "Marketing": [
            "marketing",
            "advertisement",
            "ads",
            "promotion",
        ],
        "Transport": [
            "fuel",
            "transport",
            "travel",
            "delivery",
        ],
    }

    for category, keywords in rules.items():
        for keyword in keywords:
            if keyword in description:
                return category

    return "Other"
"""Generate a deterministic synthetic churn dataset for local demonstration only."""
from pathlib import Path
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "churn_demo.csv"

def main():
    rng = np.random.default_rng(42)
    n = 1600
    tenure = rng.integers(1, 73, n)
    monthly = np.round(rng.uniform(25, 125, n), 2)
    contract = rng.choice(["Month-to-month", "One year", "Two year"], n, p=[0.58, 0.24, 0.18])
    internet = rng.choice(["DSL", "Fiber optic", "No"], n, p=[0.35, 0.48, 0.17])
    payment = rng.choice(["Electronic check", "Mailed check", "Bank transfer", "Credit card"], n)
    support = rng.choice(["Yes", "No"], n, p=[0.38, 0.62])
    paperless = rng.choice(["Yes", "No"], n)
    total = np.round(tenure * monthly, 2)

    # Synthetic relationship, intentionally transparent and not a real-world model.
    logit = (
        1.05
        - 0.045 * tenure
        + 0.018 * (monthly - 70)
        + 0.95 * (contract == "Month-to-month")
        - 0.55 * (contract == "Two year")
        + 0.42 * (internet == "Fiber optic")
        + 0.48 * (payment == "Electronic check")
        - 0.65 * (support == "Yes")
        + 0.18 * (paperless == "Yes")
    )
    probability = 1 / (1 + np.exp(-logit))
    churn = rng.binomial(1, probability)

    df = pd.DataFrame({
        "tenure_months": tenure,
        "monthly_charges": monthly,
        "total_charges": total,
        "contract_type": contract,
        "internet_service": internet,
        "payment_method": payment,
        "tech_support": support,
        "paperless_billing": paperless,
        "churn": churn,
    })
    df.to_csv(OUT, index=False)
    print(f"Created {OUT} with {len(df)} synthetic rows.")
    print("Reminder: this dataset is synthetic and for demonstration only.")

if __name__ == "__main__":
    main()

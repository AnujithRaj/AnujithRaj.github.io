# Customer Churn Prediction

A portfolio starter project that demonstrates a basic end-to-end machine-learning workflow:
synthetic demo data → preprocessing → model training/evaluation → FastAPI prediction API → React interface.

> **Important:** The included dataset is synthetic and generated for software demonstration. It is not real telecom customer data. Model metrics are illustrative results from this generated dataset, not evidence of business performance. Replace the data with a properly licensed real dataset before making real-world claims.

## Project structure

```text
customer-churn-prediction/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   └── train_model.py
│   ├── data/
│   │   └── generate_data.py
│   ├── models/              # trained model saved here
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   └── package.json
└── .gitignore
```

## 1. Backend setup (macOS)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python data/generate_data.py
python -m app.train_model
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000  
Interactive API docs: http://127.0.0.1:8000/docs

## 2. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 3. API endpoint

`POST /api/predict`

Example JSON:

```json
{
  "tenure_months": 18,
  "monthly_charges": 79.5,
  "total_charges": 1431,
  "contract_type": "Month-to-month",
  "internet_service": "Fiber optic",
  "payment_method": "Electronic check",
  "tech_support": "No",
  "paperless_billing": "Yes"
}
```

## 4. Next improvements

- Replace synthetic data with a real, appropriately licensed dataset.
- Add exploratory data analysis and explain feature distributions.
- Compare a baseline model with tree-based models using a stratified holdout set and cross-validation.
- Report precision, recall, F1, ROC-AUC and a confusion matrix; choose metrics based on business costs.
- Add input validation, automated tests, logging and model versioning.
- Add PostgreSQL persistence for prediction history only if it serves a clear product need.
- Deploy the API and frontend, then add their real URLs to your portfolio.

## Resume / portfolio wording

Until you have trained and tested the model yourself, describe this as an **in-progress project starter**. After completion, replace this wording with the work you actually performed and the measured evaluation results.

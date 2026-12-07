import { useState } from 'react';

const initial = {
  tenure_months: 18,
  monthly_charges: 79.5,
  total_charges: 1431,
  contract_type: 'Month-to-month',
  internet_service: 'Fiber optic',
  payment_method: 'Electronic check',
  tech_support: 'No',
  paperless_billing: 'Yes',
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function App() {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setForm(current => ({
      ...current,
      [name]: ['tenure_months'].includes(name) ? Number(value)
        : ['monthly_charges', 'total_charges'].includes(name) ? Number(value) : value
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await fetch(`${API_URL}/api/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Prediction request failed');
      setResult(data);
    } catch (err) {
      setError(`${err.message}. Check that the FastAPI server is running and the model has been trained.`);
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    ['tenure_months', 'Tenure (months)', 'number'],
    ['monthly_charges', 'Monthly charges', 'number'],
    ['total_charges', 'Total charges', 'number'],
  ];

  return (
    <main className="shell">
      <nav><a className="brand" href="#">AR<span>.</span></a><span>DATA SCIENCE / MACHINE LEARNING</span></nav>
      <section className="hero">
        <p className="eyebrow">PORTFOLIO PROJECT 01</p>
        <h1>Customer churn<br/><em>prediction.</em></h1>
        <p className="intro">Explore a machine-learning demo that estimates whether a customer may leave a subscription service.</p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <div><p className="eyebrow">CUSTOMER PROFILE</p><h2>Enter customer details</h2></div>
          <span className="step">01 / INPUT</span>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            {fields.map(([name, label]) => (
              <label key={name}>{label}
                <input name={name} type="number" min="0" step="any" value={form[name]} onChange={update} required />
              </label>
            ))}
            {[
              ['contract_type', 'Contract', ['Month-to-month', 'One year', 'Two year']],
              ['internet_service', 'Internet service', ['DSL', 'Fiber optic', 'No']],
              ['payment_method', 'Payment method', ['Electronic check', 'Mailed check', 'Bank transfer', 'Credit card']],
              ['tech_support', 'Tech support', ['Yes', 'No']],
              ['paperless_billing', 'Paperless billing', ['Yes', 'No']],
            ].map(([name, label, options]) => (
              <label key={name}>{label}
                <select name={name} value={form[name]} onChange={update}>
                  {options.map(option => <option key={option}>{option}</option>)}
                </select>
              </label>
            ))}
          </div>
          <button disabled={loading}>{loading ? 'Analyzing…' : 'Predict churn probability →'}</button>
        </form>
      </section>

      {error && <div className="notice error">{error}</div>}
      {result && (
        <section className="result">
          <p className="eyebrow">MODEL OUTPUT</p>
          <h2>{result.churn_label}</h2>
          <div className="prob">{(result.churn_probability * 100).toFixed(1)}<small>%</small></div>
          <div className="track"><span style={{ width: `${result.churn_probability * 100}%` }} /></div>
          <p>{result.demo_warning}</p>
        </section>
      )}
      <footer>
        <span>Built by Anujith Raj</span>
        <span>React · FastAPI · Scikit-learn</span>
      </footer>
      <p className="disclaimer">Educational portfolio demonstration only. The model uses synthetic data and must not be used to make real customer decisions.</p>
    </main>
  );
}

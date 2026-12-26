// One place to change the backend address
const API_URL = "https://mental-health-prediction-model-dbu4.onrender.com";

async function getPrediction(payload) {
  let res;
  try {
    res = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    throw new Error(`Cannot reach the backend at ${API_URL}. Make sure Uvicorn is running, then retry.`);
  }
  if (!res.ok) {
    let detail = "";
    try { detail = JSON.stringify((await res.json()).detail); } catch (e) {}
    throw new Error(res.status === 422
      ? `The backend rejected the input. ${detail}`
      : `Backend error (${res.status}). Check the Uvicorn terminal for details.`);
  }
  const data = await res.json();
  if (typeof data.predicted_mental_health_score !== "number") throw new Error("The backend returned an unexpected response.");
  return data.predicted_mental_health_score;
}

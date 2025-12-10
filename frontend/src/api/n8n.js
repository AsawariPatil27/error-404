// src/api/n8n.js
import axios from "axios";

const START_WEBHOOK = import.meta.env.VITE_N8N_WEBHOOK_URL;
const GET_WEBHOOK = import.meta.env.VITE_N8N_GET_RESULT_URL;

if (!START_WEBHOOK || !GET_WEBHOOK) {
  console.warn("VITE_N8N_WEBHOOK_URL or VITE_N8N_GET_RESULT_URL not set in .env");
}

export async function triggerN8N({ file, paperId }) {
  const formData = new FormData();
  formData.append("paper", file); // name MUST be "paper"
  formData.append("paperId", paperId);

  const resp = await axios.post(START_WEBHOOK, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 120000
  });
  return resp.data;
}

export async function pollN8N(paperId) {
  const url = `${GET_WEBHOOK}?paperId=${encodeURIComponent(paperId)}`;
  const resp = await axios.get(url, { timeout: 60000 });
  return resp.data;
}

import axios from "axios";

/**
 * Trigger n8n webhook by sending multipart/form-data
 * Must append:
 *   - "paper"  -> File object (PDF)
 *   - "githubUrl" -> string (optional)
 *
 * Returns axios response (n8n should return JSON that contains paper_id)
 */
export const triggerN8N = async (paperFile, githubUrl) => {
  if (!import.meta.env.VITE_N8N_WEBHOOK_URL) {
    throw new Error("VITE_N8N_WEBHOOK_URL is not set in .env");
  }

  const formData = new FormData();
  formData.append("paper", paperFile);               // IMPORTANT: name = "paper"
  formData.append("githubUrl", githubUrl || "");     // optional

  try {
    const response = await axios.post(import.meta.env.VITE_N8N_WEBHOOK_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      // timeout optional
      timeout: 120000
    });

    return response;
  } catch (error) {
    console.error("Error triggering n8n:", error);
    throw error;
  }
};

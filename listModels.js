require("dotenv").config();

async function listModels() {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    console.log("Available Models:");
    data.models.forEach(m => {
      console.log(`- ${m.name} (Supported: ${m.supportedGenerationMethods?.join(", ")})`);
    });
  } catch (err) {
    console.error("Error fetching models:", err.message);
  }
}

listModels();

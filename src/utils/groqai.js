import Groq from "groq-sdk";
import { GROQ_KEY } from "./constants";

let groq = null;
if (GROQ_KEY) {
  groq = new Groq({
    apiKey: GROQ_KEY,
    dangerouslyAllowBrowser: true,
  });
} else {
  // Use info instead of warn to avoid alarming messages during development when key is absent
  console.info(
    "GROQ API key not found. GPT search will remain disabled until REACT_APP_GROQ_API_KEY is added to .env."
  );
}

export default groq;
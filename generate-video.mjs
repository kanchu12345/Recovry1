import { GoogleGenAI } from "@google/genai";

// Make sure GEMINI_API_KEY is set in your environment variables before running:
// PowerShell: $env:GEMINI_API_KEY="YOUR_API_KEY"
// Then run: node generate-video.mjs
const ai = new GoogleGenAI({});

const prompt = `A realistic, cinematic daytime commercial video in Sri Lanka. A friendly Sri Lankan driver stands beside a silver sedan with hazard lights blinking on a palm-lined Colombo road. Within moments, a clean white flatbed car carrier truck with green and black Rescue 24 branding arrives with amber safety lights glowing. A uniformed Rescue 24 technician steps out, smiles reassuringly, and safely loads the car onto the flatbed carrier. Smooth camera movement, bright natural tropical daylight, 16:9 widescreen.`;

console.log("Starting Rescue 24 video generation with Veo 3.1...");
let operation = await ai.models.generateVideos({
  model: "veo-3.1-generate-preview",
  prompt: prompt,
});

while (!operation.done) {
  console.log("Waiting for video generation to complete...");
  await new Promise((resolve) => setTimeout(resolve, 10000));
  operation = await ai.operations.getVideosOperation({
    operation: operation,
  });
}

const video = operation.response?.generatedVideos?.[0]?.video;
if (video) {
  await ai.files.download({
    file: video,
    downloadPath: "images/rescue24_promo.mp4",
  });
  console.log("Generated video saved to images/rescue24_promo.mp4");
} else {
  console.error("No video was returned by the API.");
}

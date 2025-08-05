
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

// Ensure the API key is available in the environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we'll throw an error if the key is missing.
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

export const getRootCauseAnalysis = async (lotId: string, yieldValue: number): Promise<string> => {
  try {
    const prompt = `You are a semiconductor manufacturing expert. A wafer lot (${lotId}) has a low yield of ${yieldValue}%. 
    Analyze the following simulated process parameters and identify the most likely root causes.
    - Etching Step: Plasma Power Fluctuation: +5%
    - Lithography: Overlay Shift: 12nm (norm < 5nm)
    - Deposition: Temperature variation: -8°C from setpoint
    Present your findings as a concise, bulleted list of contributing factors and their impact, similar to a SHAP analysis. Do not use markdown formatting.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error in getRootCauseAnalysis:", error);
    return "Error: Could not perform root cause analysis. The AI model might be unavailable.";
  }
};

export const analyzeWaferDefects = async (): Promise<any> => {
  try {
    const prompt = `You are a computer vision AI for semiconductor wafer defect detection. From a wafer inspection image, you've identified three defects.
    Provide their type, position (as percentages from top-left), and a severity level.
    Respond ONLY with a JSON object containing a 'defects' key, which is an array of defect objects.
    Each defect object must have 'type' (string), 'position' (object with 'x' and 'y' numbers from 0-100), and 'severity' ('Low', 'Medium', or 'High').
    Example defect types: 'Particle', 'Scratch', 'Contamination', 'Edge Chip'.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              defects: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    position: {
                      type: Type.OBJECT,
                      properties: {
                        x: { type: Type.NUMBER },
                        y: { type: Type.NUMBER },
                      },
                      required: ['x', 'y']
                    },
                    severity: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] }
                  },
                  required: ['type', 'position', 'severity']
                }
              }
            },
            required: ['defects']
          },
        }
    });

    const jsonText = response.text;
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error in analyzeWaferDefects:", error);
    // Fallback with mock data if API fails
    return {
      defects: [
        { type: 'Fallback Particle', position: { x: 30, y: 45 }, severity: 'Medium' },
        { type: 'Fallback Scratch', position: { x: 60, y: 70 }, severity: 'High' },
      ]
    };
  }
};

export const runDigitalTwinSimulation = async (params: { temp: number; pressure: number; flow: number }): Promise<string> => {
  try {
    const prompt = `You are a semiconductor process simulation AI. Based on these input parameters:
    - Temperature: ${params.temp}°C
    - Pressure: ${params.pressure} mTorr
    - Gas Flow: ${params.flow} sccm
    Predict the resulting wafer yield (%), identify potential process bottlenecks, and suggest one optimization. Format the response as plain text with clear headings: 'Predicted Yield', 'Potential Bottlenecks', and 'Optimization Suggestion'. Do not use markdown.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
        model,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error in runDigitalTwinSimulation:", error);
    return "Error: Could not run simulation. The AI model may be temporarily unavailable.";
  }
};

import { GoogleGenAI, Type, Schema } from "@google/genai";
import { StarData } from "../types";

// Helper to create the AI client
const createClient = (apiKeyOverride?: string) => {
  const apiKey = (apiKeyOverride || process.env.API_KEY || '').trim();
  if (!apiKey) {
    throw new Error("No Gemini API key provided. Enter your key in the header to fetch live datasets.");
  }
  return new GoogleGenAI({ apiKey });
};

// Defined schema for the response
const starSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    stars: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Real Catalog Name (e.g., Gliese 123, Gaia DR3 ...)" },
          u: { type: Type.NUMBER, description: "Actual U velocity component in km/s" },
          v: { type: Type.NUMBER, description: "Actual V velocity component in km/s (relative to LSR)" },
          w: { type: Type.NUMBER, description: "Actual W velocity component in km/s" },
        },
        required: ["u", "v", "w"],
      },
    },
  },
  required: ["stars"],
};

// Helper for exponential backoff retry
const generateWithRetry = async (ai: GoogleGenAI, modelId: string, prompt: string, config: any, retries = 3, baseDelay = 2000) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await ai.models.generateContent({
        model: modelId,
        contents: prompt,
        config: config,
      });
    } catch (error: any) {
      // Check for 503 (Overloaded) or 429 (Rate Limit)
      const isTransient = 
        error.code === 503 || 
        error.status === 503 || 
        error.code === 429 || 
        error.status === 429 ||
        (error.message && error.message.includes('overloaded'));

      if (isTransient && i < retries - 1) {
        const delay = baseDelay * Math.pow(2, i); // 2s, 4s, 8s
        console.warn(`Gemini API overloaded/rate-limited. Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw new Error("Max retries reached");
};

export const fetchStellarData = async (
  datasetType: 'local' | 'pleiades' | 'nyx' | 'omega_centauri' | 'halo_streams' | 'cygnus' | 'auriga' | 'radcliffe' | 'cygnus_rift' | 'named_stars',
  apiKeyOverride?: string
): Promise<StarData[]> => {
  const ai = createClient(apiKeyOverride);
  const modelId = "gemini-3-flash-preview"; 

  let prompt = "";
  
  switch (datasetType) {
    case 'local':
      prompt = "Retrieve a dataset of 50 REAL, SPECIFIC stars within 50pc of the Sun using the Gliese-Jahreiss (GJ) or Hipparcos catalogs. Provide their actual, measured U, V, W velocities from Gaia DR3 data. Include a mix of spectral types (F, G, K, M).";
      break;
    case 'pleiades':
      prompt = "Retrieve a dataset of 40 REAL, CONFIRMED members of the Pleiades (M45) open cluster. Include bright members (Alcyone, Atlas, etc.) and fainter catalogued members (HII or Gaia IDs). Provide their actual kinematic values.";
      break;
    case 'nyx':
      prompt = "Retrieve a dataset of 40 REAL candidate stars belonging to the Nyx stellar stream, as identified in Necib et al. (2020) or subsequent Gaia stream catalogs. Use specific Gaia DR2/DR3 IDs where possible and their actual stream velocities.";
      break;
    case 'omega_centauri':
      prompt = "Retrieve a dataset of 50 REAL member stars of the Omega Centauri (NGC 5139) cluster. Use data from catalogs like Bellini et al. or Gaia EDR3. Ensure the velocities reflect the retrograde nature (V ~ -220 km/s) and high dispersion of the actual cluster members.";
      break;
    case 'halo_streams':
      prompt = "Retrieve a dataset of 50 REAL stars belonging to known Halo streams (specifically the Helmi Stream, GD-1, or Sgr Stream). Provide their actual catalog names (e.g., from Koppelman et al. or H99) and measured velocities.";
      break;
    case 'cygnus':
      prompt = "Retrieve a dataset of 35 REAL stars belonging to the Cygnus OB2 or OB3 associations. Use actual O/B star catalog names (e.g., Schulte numbers, MT91, or CPR2002 IDs) and their measured kinematics.";
      break;
    case 'auriga':
      prompt = "Retrieve a dataset of 35 REAL stars associated with the Auriga-California molecular cloud or the local Gould Belt structures in Auriga. Use actual Hipparcos or Gaia members and their real velocities.";
      break;
    case 'radcliffe':
      prompt = "Retrieve a dataset of 45 REAL young stars and YSOs that are physically associated with the Radcliffe Wave structure (e.g., members of Orion OB1, Cepheus OB3, North America Nebula). Explicitly select stars that trace this structure and provide their real Gaia velocities.";
      break;
    case 'cygnus_rift':
      prompt = "Retrieve a dataset of 35 REAL stars located within or foreground to the Cygnus Rift (Great Rift) dust clouds. Provide actual velocities for these catalogued stars.";
      break;
    case 'named_stars':
      prompt = "Provide the accurate kinematic data (U, V, W relative to LSR in km/s) for exactly these 19 famous stars: 1. The Sun (Sol), 2. Arcturus, 3. Alpha Centauri A, 4. Barnard's Star, 5. Betelgeuse, 6. Deneb, 7. Vega, 8. Proxima Centauri, 9. Kapteyn's Star, 10. Sirius A, 11. Rigel, 12. Altair, 13. Fomalhaut, 14. Aldebaran, 15. Pollux, 16. Spica, 17. Antares, 18. Canopus, 19. Capella. Use scientific literature values. Return exactly 19 items.";
      break;
  }

  try {
    const response = await generateWithRetry(ai, modelId, prompt, {
      responseMimeType: "application/json",
      responseSchema: starSchema,
      // Updated System Instruction to enforce Real Data
      systemInstruction: "You are an expert astronomer and data archivist. You DO NOT generate synthetic data. You retrieve ACTUAL catalog data (Gaia DR3, Hipparcos, APOGEE, etc.) for specific real stars. Precision is key. Return JSON only.",
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    const parsed = JSON.parse(jsonText);
    const stars = parsed.stars.map((s: any, index: number) => ({
      ...s,
      id: `${datasetType}-${index}-${Date.now()}`,
      type: datasetType,
    }));

    return stars;
  } catch (error) {
    console.error(`Error fetching ${datasetType} data:`, error);
    throw error;
  }
};

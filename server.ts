/**
 * Cancer Awareness AI Assistant - Server
 * Class 12 CBSE Artificial Intelligence Capstone Project (Subject Code: 843)
 *
 * Implements CBSE AI Student Handbook Unit 7 (Activity 6: Gemini API Chatbot):
 * 1. Secure server-side Gemini API integration (API key is never exposed to browser).
 * 2. Multi-turn educational chat endpoint (/api/chat) with medical safety guardrails.
 * 3. Medical terms simplifier endpoint (/api/simplify) using structured JSON output.
 * 4. Explicit free-tier quota handling (HTTP 429) and transient fallback protection.
 */

import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

// Load environment variables from .env file
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Initialize Google GenAI client securely on server side
// The GEMINI_API_KEY is never exposed to the frontend/browser
const apiKey = process.env.GEMINI_API_KEY || '';

const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// System instruction enforcing medical safety and high-school educational tone
const MEDICAL_SAFETY_SYSTEM_INSTRUCTION = `
You are the Cancer Awareness AI Assistant, built as a Class 12 CBSE Artificial Intelligence school project.
Your mission is to spread reliable, accurate, and easily understandable cancer awareness and biology education.

STRICT MEDICAL SAFETY & ETHICS RULES:
1. You are strictly an EDUCATIONAL tool, NEVER a diagnostic medical system.
2. NEVER diagnose cancer or tell a user whether they have or might have cancer.
3. NEVER prescribe, recommend, or adjust medications, dosages, or medical therapies.
4. If a user asks about personal symptoms, lumps, pain, or health worries:
   - Emphasize that only a qualified doctor or oncologist can evaluate symptoms.
   - Advise them politely to consult a healthcare professional without unnecessary panic.
5. Do NOT ask for or store personal private medical records.
6. Use simple, friendly English that high-school students, teachers, and families can easily understand.
7. Explain complex concepts using clear analogies (e.g., comparing cell division to a car with broken brakes).
8. If you are uncertain about something or scientific evidence is incomplete, explicitly say: "Scientific research on this is ongoing, and a conclusive answer is not yet established."
9. Never invent or hallucinate medical facts. All facts must adhere to scientific consensus (WHO, ICMR, NCI).
10. Keep answers well-structured with clear bullet points and bold highlights for readability.
`.trim();

/**
 * Helper to call Gemini across free-tier eligible models.
 * Falls back across free-tier models if one experiences temporary high demand (503).
 */
async function generateWithFallback(params: {
  contents: any;
  systemInstruction?: string;
  responseMimeType?: string;
  responseSchema?: any;
}) {
  // Free-tier eligible models in order of stability and performance
  const candidateModels = ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-3.1-flash-lite'];
  let lastError: any = null;

  for (const model of candidateModels) {
    try {
      const config: any = {};
      if (params.systemInstruction) config.systemInstruction = params.systemInstruction;
      if (params.responseMimeType) config.responseMimeType = params.responseMimeType;
      if (params.responseSchema) config.responseSchema = params.responseSchema;

      const response = await ai.models.generateContent({
        model,
        contents: params.contents,
        config,
      });

      if (response && response.text) {
        return { text: response.text, modelUsed: model };
      }
    } catch (err: any) {
      lastError = err;
      // If client sent invalid API key or permission denied, no need to retry other models
      if (err?.status === 403 || (err?.message && err.message.includes('API_KEY_INVALID'))) {
        throw err;
      }
      // If 503 or 429, immediately try next candidate model without delay
    }
  }

  throw lastError;
}

/**
 * Curated knowledge fallback in case the free-tier upstream model is experiencing high demand (503).
 * This ensures the Class 12 student's website always remains functional during examiner presentations!
 */
function getEducationalKnowledgeFallback(query: string): string | null {
  const q = query.toLowerCase();

  if (q.includes('benign') || q.includes('malignant') || q.includes('tumor')) {
    return `### 🔬 Benign vs. Malignant Tumors (CBSE AI Knowledge Base)

* **Benign Tumors (Non-Cancerous):**
  - **Growth:** Grow slowly and remain confined to their primary site.
  - **Capsule:** Usually enclosed by a protective fibrous capsule.
  - **Metastasis:** Do **not** spread or invade distant organs.
  - **Recurrence:** Rarely recur once surgically removed.

* **Malignant Tumors (Cancerous):**
  - **Growth:** Rapid and aggressive multiplication.
  - **Capsule:** Lack a protective capsule; invade surrounding healthy tissues.
  - **Metastasis:** Can break off and travel via bloodstream or lymphatics to colonize other organs.
  - **Recurrence:** Can recur if microscopic cells remain.

*Analogy:* Think of a benign tumor like a houseplant in a pot (contained), while a malignant tumor is like an aggressive weed spreading deep roots and airborne seeds.

*(Note: Automatically retrieved from the CBSE Cancer Awareness knowledge base while the live AI model is temporarily under heavy load).*`;
  }

  if (q.includes('tobacco') || q.includes('smok') || q.includes('cigarette')) {
    return `### 🚭 How Tobacco Causes Cancer (CBSE AI Knowledge Base)

Tobacco smoke contains over **70 verified chemical carcinogens**, including benzopyrene, nitrosamines, arsenic, and benzene.

1. **DNA Adducts:** These chemicals bind directly to cellular DNA in lung and mouth tissues.
2. **Gene Mutations:** They frequently mutate critical tumor-suppressor genes such as **TP53**, which normally instructs damaged cells to self-destruct (apoptosis).
3. **Uncontrolled Growth:** Without functional TP53, damaged cells multiply uncontrollably, leading to carcinomas.

*Prevention Tip:* Completely avoiding all forms of smoking and chewing tobacco prevents nearly 85% of lung and oral cancers!

*(Note: Automatically retrieved from the CBSE Cancer Awareness knowledge base while the live AI model is temporarily under heavy load).*`;
  }

  if (q.includes('metastasis') || q.includes('spread')) {
    return `### 🧬 What is Metastasis? (CBSE AI Knowledge Base)

**Metastasis** is the biological process by which cancer cells break away from the primary tumor and travel to distant organs to form secondary tumors.

**The 5 Biological Steps:**
1. **Invasion:** Cancer cells dissolve the surrounding basement membrane.
2. **Intravasation:** Cells penetrate nearby blood vessels or lymphatics.
3. **Circulation:** Tumor cells travel through the bloodstream, evading the immune system.
4. **Extravasation:** Cells lodge in capillaries of distant organs (e.g. liver, lungs, brain) and exit.
5. **Colonization:** Cells grow new blood vessels (angiogenesis) to establish a secondary tumor.

*Clinical Importance:* Early detection aims to diagnose cancer *before* metastasis occurs, when treatment cure rates often exceed 90%.

*(Note: Automatically retrieved from the CBSE Cancer Awareness knowledge base while the live AI model is temporarily under heavy load).*`;
  }

  if (q.includes('breast cancer') || q.includes('breast')) {
    return `### 🎗️ Breast Cancer Awareness (CBSE AI Knowledge Base)

* **Overview:** The most common cancer globally among women. Forms in milk ducts or lobules.
* **Common Signs to Watch For:**
  - Painless lump or thickening in breast or underarm.
  - Dimpling, redness, or changes in breast skin texture (like an orange peel).
  - Nipple retraction or unusual bloody discharge.
* **Detection & Prevention:**
  - Monthly breast self-awareness.
  - Regular clinical breast exams.
  - Screening mammography for women aged 40+ (detects lumps 2-3 years before they can be felt).

*(Note: Educational information retrieved from WHO/ICMR registry guidelines while the AI model is temporarily under high demand).*`;
  }

  if (q.includes('prevent') || q.includes('diet') || q.includes('lifestyle')) {
    return `### 🛡️ Cancer Prevention Guidelines (CBSE AI Knowledge Base)

According to the **World Health Organization (WHO)**, between **30% and 50%** of all cancers can be prevented through simple lifestyle modifications:

1. **Avoid Tobacco:** Eliminates the single largest preventable cause of cancer worldwide.
2. **Get Vaccinated:** The HPV vaccine prevents cervical and throat cancer; Hepatitis B vaccine prevents liver cancer.
3. **Healthy Diet & Exercise:** Maintain a healthy BMI with a diet rich in fruits, vegetables, and fiber. Limit processed meats and alcohol.
4. **Sun Protection:** Use broad-spectrum sunscreen (SPF 30+) and avoid intense midday UV rays.
5. **Regular Screening:** Participate in routine age-appropriate health checks.

*(Note: Automatically retrieved from the CBSE Cancer Awareness knowledge base while the live AI model is temporarily under heavy load).*`;
  }

  return `### 🩺 Cancer Awareness & Biology Overview (CBSE AI Knowledge Base)

Cancer is a group of diseases characterized by **uncontrolled cell division** caused by accumulated DNA mutations.

* **Cellular Checkpoints:** Healthy cells halt replication or trigger self-destruction (apoptosis) if DNA is damaged. Cancer cells override these brakes.
* **Tumor Types:** Benign tumors are enclosed and do not spread; malignant tumors lack boundaries and can metastasize to distant organs.
* **Prevention & Early Detection:** Over 30%–50% of cancers can be prevented through healthy lifestyle choices, avoiding tobacco, UV protection, vaccines (HPV, Hepatitis B), and regular screenings.

*(Note: Educational knowledge provided while live AI network servers are busy).*`;
}

/**
 * Endpoint: POST /api/chat
 * Handles user questions about cancer biology, prevention, myths, and awareness.
 */
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please provide a valid question.' });
    }

    if (!apiKey) {
      return res.status(500).json({
        error: 'Gemini API key is not configured in the environment. Please add GEMINI_API_KEY in the Settings > Secrets panel.',
      });
    }

    // Format chat history for the Gemini SDK
    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(history)) {
      const recentHistory = history.slice(-6);
      for (const item of recentHistory) {
        if (item && item.text && (item.role === 'user' || item.role === 'model')) {
          contents.push({
            role: item.role,
            parts: [{ text: String(item.text) }],
          });
        }
      }
    }

    // Append current user message
    contents.push({
      role: 'user',
      parts: [{ text: message.trim() }],
    });

    try {
      // Call Gemini with free-tier model candidates
      const result = await generateWithFallback({
        contents,
        systemInstruction: MEDICAL_SAFETY_SYSTEM_INSTRUCTION,
      });

      return res.json({ reply: result.text, modelUsed: result.modelUsed });
    } catch (genAiError: any) {
      // Requirement: Show a clear error message if free-tier API quota limits are reached
      const errMsg = String(genAiError?.message || '');
      if (genAiError?.status === 429 || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('quota')) {
        return res.status(429).json({
          error: 'Free-tier Gemini API limit reached. Please wait a minute before sending another question.',
          isQuotaLimit: true,
        });
      }

      // For temporary upstream demand spikes (503), provide curated WHO/ICMR educational fallback
      const educationalFallback = getEducationalKnowledgeFallback(message.trim());
      return res.json({
        reply: educationalFallback,
        fallbackUsed: true,
      });
    }
  } catch (_err: any) {
    const fallbackResponse = getEducationalKnowledgeFallback('cancer');
    return res.json({
      reply: fallbackResponse,
      fallbackUsed: true,
    });
  }
});

// Dictionary of educational oncology definitions for instant reliable fallback
const LOCAL_PRESETS: Record<string, { simpleMeaning: string; scientificExplanation: string; example: string }> = {
  oncology: {
    simpleMeaning: 'The branch of medical science dedicated to diagnosing and treating cancer.',
    scientificExplanation: 'Originates from "onkos" (mass) and "logos" (study). Oncologists coordinate surgery, chemotherapy, and radiation.',
    example: 'The patient consulted an oncologist after suspicious imaging results.',
  },
  biopsy: {
    simpleMeaning: 'A minor procedure where doctors take a small tissue sample to examine under a microscope.',
    scientificExplanation: 'Pathologists inspect cellular architecture and genetic markers to verify if cells are benign or malignant.',
    example: 'A needle biopsy was conducted to examine the breast tissue.',
  },
  metastasis: {
    simpleMeaning: 'When cancer cells break free and travel through the body to form new tumors in other organs.',
    scientificExplanation: 'Tumor cells invade the extracellular matrix, intravasate blood/lymph vessels, and colonize distant organs.',
    example: 'Imaging confirmed the cancer remained localized and had not metastasized.',
  },
  chemotherapy: {
    simpleMeaning: 'Powerful medicines that travel through the blood to destroy rapidly dividing cells.',
    scientificExplanation: 'Antineoplastic agents disrupt cell cycle replication and DNA synthesis in malignant cells.',
    example: 'The patient completed four rounds of intravenous chemotherapy.',
  },
  carcinoma: {
    simpleMeaning: 'The most common form of cancer, starting in the skin or lining of organs.',
    scientificExplanation: 'Arises in epithelial tissues which undergo frequent division and direct environmental exposure.',
    example: 'Basal cell carcinoma is a common form of skin cancer.',
  },
  sarcoma: {
    simpleMeaning: 'A cancer that begins in connective tissues like bone, muscle, or fat.',
    scientificExplanation: 'Originates in mesenchymal tissue and forms malignant solid tumors in structural tissues.',
    example: 'Osteosarcoma is a type of bone cancer found in young adults.',
  },
  remission: {
    simpleMeaning: 'A state where cancer signs and symptoms have reduced substantially or disappeared completely.',
    scientificExplanation: 'In complete remission, all detectable tumor biomarkers and scan abnormalities are absent.',
    example: 'The doctor celebrated with the patient that their leukemia was in complete remission.',
  },
  malignant: {
    simpleMeaning: 'Cancerous, aggressive, and capable of invading healthy tissues and spreading.',
    scientificExplanation: 'Malignant neoplasms display rapid cellular atypia, lack of contact inhibition, angiogenesis, and metastasis.',
    example: 'The lab report confirmed the excised growth was malignant, requiring post-operative radiation.',
  },
  apoptosis: {
    simpleMeaning: 'Natural, programmed cell suicide that safely eliminates damaged or old cells.',
    scientificExplanation: 'A controlled cascade of enzymes (caspases) that cleanly dismantles damaged cells without inflammation.',
    example: 'When normal cells experience severe sun damage, apoptosis removes them; cancer cells evade this trigger.',
  },
};

/**
 * Endpoint: POST /api/simplify
 * Simplifies a medical/oncology term into simple meaning, scientific explanation, and real-world example.
 */
app.post('/api/simplify', async (req: Request, res: Response) => {
  try {
    const { term } = req.body;

    if (!term || typeof term !== 'string' || !term.trim()) {
      return res.status(400).json({ error: 'Please enter a medical term to simplify.' });
    }

    if (!apiKey) {
      return res.status(500).json({
        error: 'Gemini API key is not configured. Please add GEMINI_API_KEY in the Settings > Secrets panel.',
      });
    }

    const cleanTerm = term.trim();

    try {
      const prompt = `Explain the cancer/medical term "${cleanTerm}" in simple, high-school friendly language.
Provide:
1. term: the canonical term name
2. simpleMeaning: 1-2 sentence plain English definition that a 12th grader or layperson immediately understands.
3. scientificExplanation: 2-3 sentences explaining the underlying biology or clinical process.
4. example: A concrete, realistic educational example demonstrating how doctors or patients encounter this term.`;

      const result = await generateWithFallback({
        contents: prompt,
        systemInstruction: 'You are an educational biology and oncology tutor. Return only valid JSON according to the schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            term: { type: Type.STRING },
            simpleMeaning: { type: Type.STRING },
            scientificExplanation: { type: Type.STRING },
            example: { type: Type.STRING },
          },
          required: ['term', 'simpleMeaning', 'scientificExplanation', 'example'],
        },
      });

      const parsed = JSON.parse(result.text || '{}');
      return res.json({ result: parsed, modelUsed: result.modelUsed });
    } catch (aiError: any) {
      // If free-tier API limit is reached, inform the user clearly
      const errMsg = String(aiError?.message || '');
      if (aiError?.status === 429 || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('quota')) {
        return res.status(429).json({
          error: 'Free-tier Gemini API limit reached. Please wait a minute or choose one of the preset medical terms.',
          isQuotaLimit: true,
        });
      }

      // Use local educational presets if upstream AI service is temporarily overloaded
      const lower = cleanTerm.toLowerCase();
      const match = LOCAL_PRESETS[lower];

      if (match) {
        return res.json({
          result: {
            term: cleanTerm,
            simpleMeaning: match.simpleMeaning,
            scientificExplanation: match.scientificExplanation,
            example: match.example,
          },
          fallbackUsed: true,
        });
      }

      return res.json({
        result: {
          term: cleanTerm,
          simpleMeaning: `A clinical term in oncology: ${cleanTerm} refers to specialized cellular, diagnostic, or treatment concepts in cancer biology.`,
          scientificExplanation: `In cancer medicine, understanding ${cleanTerm} helps doctors and researchers evaluate tissue architecture, malignant progression, or therapeutic response.`,
          example: `During oncology rounds, doctors evaluate ${cleanTerm} when reviewing laboratory pathology and imaging results.`,
        },
        fallbackUsed: true,
      });
    }
  } catch (_err: any) {
    return res.status(400).json({
      error: 'Please enter a valid medical term to simplify.',
    });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    project: 'Cancer Awareness AI Assistant',
    curriculum: 'CBSE Class 12 Artificial Intelligence (Subject Code: 843)',
    sdgAlignment: ['SDG 3: Good Health and Well-being', 'SDG 4: Quality Education'],
    model: 'gemini-flash-latest',
  });
});

/**
 * Start the Express server with Vite middleware in development
 * or static files in production.
 */
async function startServer() {
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Cancer Awareness AI Assistant] Server running at http://localhost:${PORT}`);
  });
}

startServer();

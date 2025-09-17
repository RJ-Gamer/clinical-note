import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResults, AnalysisTask } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const getResponseSchema = (tasks: AnalysisTask[]) => {
    const properties: any = {};
    if (tasks.includes('preprocessing')) {
        properties.preprocessedText = { type: Type.STRING, description: "The preprocessed text: tokenized, normalized to lowercase, and lemmatized." };
    }
    if (tasks.includes('phi')) {
        properties.phiRemovedText = { type: Type.STRING, description: "The text with all PHI (names, dates, locations) replaced with '[REDACTED]'." };
    }
    if (tasks.includes('ner')) {
        properties.entities = {
            type: Type.ARRAY,
            description: "A list of all text parts and their identified entities.",
            items: {
                type: Type.OBJECT,
                properties: {
                    text: { type: Type.STRING },
                    label: { type: Type.STRING, description: "Entity label (e.g., 'DISEASE', 'DRUG', 'TEXT' for non-entities)." }
                }
            }
        };
    }
    if (tasks.includes('relation')) {
        properties.relations = {
            type: Type.ARRAY,
            description: "Identified relationships between entities.",
            items: {
                type: Type.OBJECT,
                properties: {
                    drug: { type: Type.STRING },
                    disease: { type: Type.STRING },
                    relationship: { type: Type.STRING, description: "e.g., 'treats', 'causes', 'is a symptom of'."}
                }
            }
        };
    }
     if (tasks.includes('classification')) {
        properties.classification = {
            type: Type.OBJECT,
            properties: {
                type: { type: Type.STRING, description: "Type of clinical note (e.g., 'Discharge Summary', 'Radiology Report')." },
                confidence: { type: Type.NUMBER }
            }
        };
    }
    if (tasks.includes('sentiment')) {
        properties.sentiment = {
            type: Type.OBJECT,
            properties: {
                label: { type: Type.STRING, enum: ['Positive', 'Negative', 'Neutral'] },
                score: { type: Type.NUMBER, description: "Sentiment score from -1 (negative) to 1 (positive)." }
            }
        };
    }
    if (tasks.includes('topic')) {
        properties.topics = {
            type: Type.ARRAY,
            description: "Discovered topics in the note.",
            items: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING },
                    keywords: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
            }
        };
    }

    return { type: Type.OBJECT, properties };
};


export const analyzeClinicalNote = async (note: string, tasks: AnalysisTask[]): Promise<AnalysisResults> => {
    
    const schema = getResponseSchema(tasks);

    const systemInstruction = `You are an expert clinical NLP pipeline. Analyze the following clinical note based on the user's selected tasks.
- NER: Identify entities like DISEASE, DRUG, PROCEDURE, ANATOMY, SYMPTOM. For text that is not an entity, label it 'TEXT'. Return the entire note as a sequence of text and entity parts.
- PHI Removal: Replace any personally identifiable information (names, dates, addresses, etc.) with '[REDACTED]'.
- Relation Extraction: Identify relationships between drugs and diseases.
- Classification: Determine the most likely type of clinical note.
- Sentiment: Analyze the overall sentiment.
- Topic Modeling: Extract the main topics and associated keywords.
- Preprocessing: Tokenize the text, convert to lowercase, and perform lemmatization.
Return a valid JSON object adhering to the provided schema.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Analyze this clinical note performing the following tasks: ${tasks.join(', ')}.\n\nNOTE:\n"""\n${note}\n"""`,
        config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: schema,
        },
    });

    try {
        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);
        return parsedJson as AnalysisResults;
    } catch (e) {
        console.error("Failed to parse Gemini JSON response:", e);
        console.error("Raw response text:", response.text);
        throw new Error("Invalid JSON response from the server.");
    }
};
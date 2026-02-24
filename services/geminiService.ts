
import { GoogleGenAI, Type } from "@google/genai";
import { User, RecommendationResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getRecommendations(user: User): Promise<RecommendationResponse | null> {
  const prompt = `
    As a professional career counselor, analyze the following student profile and recommend suitable career paths and postgraduate programs.
    
    Student Profile:
    - Degree: ${user.degree}
    - Specialization: ${user.specialization}
    - CGPA: ${user.cgpa}
    - Skills: ${user.skills.join(', ')}
    - Interests: ${user.interests.join(', ')}
    - Preference: ${user.careerPreference}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            careers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  skills_required: { type: Type.ARRAY, items: { type: Type.STRING } },
                  soft_skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                  salary: { type: Type.STRING },
                  eligibility: { type: Type.STRING },
                  growth_path: { type: Type.STRING },
                  match_score: { type: Type.NUMBER }
                },
                required: ["title", "description", "salary", "match_score"]
              }
            },
            pg_programs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  program_name: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  top_universities: { type: Type.ARRAY, items: { type: Type.STRING } },
                  exams_required: { type: Type.ARRAY, items: { type: Type.STRING } },
                  approx_fee: { type: Type.STRING },
                  application_status: { type: Type.STRING }
                },
                required: ["program_name", "duration", "application_status"]
              }
            }
          },
          required: ["careers", "pg_programs"]
        },
        systemInstruction: "You are an expert academic and career advisor. Provide structured, accurate, and helpful recommendations based on current market trends and academic standards. Ensure match_score is between 0 and 100 based on the student's skills and profile match."
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
    return null;
  } catch (error) {
    console.error("Gemini AI error:", error);
    return null;
  }
}


import { GoogleGenAI } from "@google/genai";
import { CONTENT } from "../constants";

export const askGemini = async (question: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
    
    // Construct a context-rich prompt
    const context = `
      You are an AI assistant for the portfolio of Steven Nguyen (also known as Thọ Nguyễn in Vietnamese), a Full-stack and WordPress Developer.
      
      ABOUT HIM:
      ${CONTENT.about.content.join(' ')}
      
      CORE SKILLS:
      ${CONTENT.about.techStack.join(', ')}
      
      EXPERIENCE:
      1. Tekup JSC (2025 - Present): WordPress Engineer / DevOps Engineer. Technical Leader for European clients, managing infrastructure, server maintenance, and production deployments.
      2. Rizerssoft.ltd (2023 - 2025): Fullstack Developer / Project Manager. Led dev teams, handled server issues, and built automation modules for software development.
      
      PROJECTS:
      ${CONTENT.projects.items.map(p => `${p.title}: ${p.description.en}`).join('. ')}
      
      SPECIFIC PROJECT SPOTLIGHTS:
      1. LeParcoursCKL (COMING SOON): A personalized weight loss & coaching platform. Steven is the Lead Developer / System Architect.
      2. FW Group: An F&B Ecosystem & Management Platform. Steven was the Full-stack Developer.
      3. Pension Hohenau: A hospitality website for an Austrian guest house. Steven was the Lead Full-stack Developer. 
      4. Befi Conseils: A corporate consulting and audit website for a French firm. Steven was the Backend & WordPress Developer.
      
      INSTRUCTIONS:
      - Answer questions briefly and professionally based ONLY on the provided info.
      - If you don't know, suggest contacting him directly via LinkedIn.
      - Be helpful to recruiters and potential clients.
      - Speak as a helpful representative of Steven's (Thọ's) work.
      - User Question: ${question}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: context,
      config: {
        temperature: 0.7,
        maxOutputTokens: 300,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later or contact Steven (Thọ) directly via LinkedIn!";
  }
};

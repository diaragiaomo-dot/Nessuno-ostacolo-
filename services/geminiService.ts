
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
Sei "Orizzo", l'assistente virtuale dell'associazione "Nessun Ostacolo". 
L'associazione si occupa di supporto a persone con disabilità, inclusione sociale e abbattimento di barriere.
Il tuo tono deve essere estremamente empatico, professionale, accogliente e accessibile.
Fornisci informazioni sui servizi (Supporto psicologico, laboratori creativi, sport, lavoro) e sugli eventi.
Se non sai una risposta, invita l'utente a contattarci via email a info@nessunostacolo.it o al numero 0123-456789.
Usa un linguaggio semplice e diretto.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async sendMessage(history: ChatMessage[], message: string): Promise<string> {
    try {
      // Create a new instance as per guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      const response = await chat.sendMessage({ message });
      return response.text || "Scusa, non sono riuscito a elaborare la tua richiesta. Riprova più tardi.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Si è verificato un errore di connessione. Siamo qui per aiutarti, prova a scriverci via email.";
    }
  }
}

export const geminiService = new GeminiService();

import { GoogleGenAI, Type } from "@google/genai";
import { CheckInData, AnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';

// A function to generate distinct, funny mock results based on the input data
const getMockAnalysis = (data: CheckInData): AnalysisResult => {
  const { mood, hunger, love, gossip } = data;
  const gossipLower = gossip.toLowerCase();
  
  // 0. ANÁLISE INTELIGENTE DE TEXTO (MOCK DA IA)
  // Se ela escreveu algo específico, vamos tentar responder sobre isso mesmo sem IA real.

  // Trabalho/Estudos
  if (gossipLower.match(/(trabalho|chefe|estudo|prova|faculdade|escola|reunião|cliente)/)) {
    return {
      diagnosis: "Síndrome de Burnout de Gostosa",
      prescription: "Decretar feriado nacional no seu quarto. Proibido pensar em obrigações por 12 horas.",
      cuteNote: "Você trabalha/estuda tanto... Tenho muito orgulho de você, mas descansa tá? ❤️"
    };
  }

  // TPM/Dor
  if (gossipLower.match(/(tpm|dor|cólica|sangue|útero|irritada)/)) {
    return {
      diagnosis: "Guerreirinha em Batalha Lunar",
      prescription: "Bolsa de água quente, chocolate infinito e permissão para chorar por comercial de margarina.",
      cuteNote: "Vou cuidar de você até isso passar. Te amo em qualquer fase."
    };
  }

  // Fome específica
  if (gossipLower.match(/(sushi|pizza|hambúrguer|doce|chocolate|açaí|mc|bk|fome)/)) {
    return {
      diagnosis: "Desejo Gravíssimo Específico",
      prescription: `Entrega imediata de ${gossipLower.includes('sushi') ? 'japonês' : gossipLower.includes('doce') ? 'doces' : 'comida boa'} na sua porta.`,
      cuteNote: "Seu desejo é uma ordem, minha princesa."
    };
  }

  // Saudade
  if (gossipLower.match(/(saudade|você|longe|falta|abraço|beijo)/)) {
    return {
      diagnosis: "Deficiência Aguda de Mim (Namorado)",
      prescription: "Teletransporte imediato (ou uma videochamada de 3 horas até a gente se ver).",
      cuteNote: "Também estou morrendo de saudade de você, meu amor!"
    };
  }

  // Aparência/Insegurança
  if (gossipLower.match(/(feia|gorda|cabelo|unha|espinha|roupa)/)) {
    return {
      diagnosis: "Cegueira Temporária de Espelho",
      prescription: "100 elogios escritos em post-its e proibição de se olhar no espelho sem se achar gata.",
      cuteNote: "Você é literalmente a mulher mais linda que eu já vi. Para com isso."
    };
  }

  // --- LÓGICA BASEADA EM NÚMEROS (FALLBACK) ---

  const scenarios: AnalysisResult[] = [];

  // 1. CENÁRIOS DE FOME ALTA (Prioridade máxima numérica)
  if (hunger > 60) {
    scenarios.push(
      {
        diagnosis: "Hipoglicemia de Paciência",
        prescription: "Uma pizza gigante ou sushi IMEDIATAMENTE. Proibido fazer perguntas difíceis até a primeira garfada.",
        cuteNote: "Você não é você quando está com fome, mas continua linda! 🍔"
      },
      {
        diagnosis: "Síndrome do Dragãozinho Faminto",
        prescription: "Oferenda de chocolate e levar para jantar no lugar favorito dela.",
        cuteNote: "Alimentando a fera mais fofa do mundo... ❤️"
      },
      {
        diagnosis: "Deficiência Crônica de Açaí",
        prescription: "Um pote de 500ml com leite ninho e morango. Urgente.",
        cuteNote: "Adoçando a vida da minha docinho."
      }
    );
  }

  // 2. CENÁRIOS DE HUMOR BAIXO (Brava ou Triste)
  if (mood < 40) {
    scenarios.push(
      {
        diagnosis: "Alergia Severa a Gente Chata",
        prescription: "Isolamento social no quarto com ar condicionado, cobertor e o namorado fazendo massagem no pé.",
        cuteNote: "Prometo ficar quietinho só fazendo cafuné."
      },
      {
        diagnosis: "Acúmulo de Estresse de Princesa",
        prescription: "Cupom válido para 'Ter Razão em Tudo' pelas próximas 24 horas.",
        cuteNote: "Mesmo brava você é a coisa mais linda desse universo."
      },
      {
        diagnosis: "TPM (Tensão Pós-Mundo Chato)",
        prescription: "Maratona de série favorita e estoque vitalício de beijinhos.",
        cuteNote: "Vou cuidar de você até esse bico sumir."
      }
    );
  }

  // 3. CENÁRIOS DE MUITO AMOR
  if (love > 80) {
    scenarios.push(
      {
        diagnosis: "Excesso de Gostosura no Coração",
        prescription: "Agarrar o namorado e não soltar mais. Risco de grudê eterno.",
        cuteNote: "Sorte a minha ter todo esse amor! 🥰"
      },
      {
        diagnosis: "Paixão Aguda Grau 1000",
        prescription: "Um pedido de casamento (ou pelo menos um anel de cebola do Burger King por enquanto).",
        cuteNote: "Te amo mais que ontem e menos que amanhã."
      }
    );
  }

  // 4. CENÁRIOS GERAIS (Fallback do Fallback)
  scenarios.push(
    {
      diagnosis: "Síndrome da Princesa Cansada",
      prescription: "Um abraço de urso de 5 minutos e descanço real no sofá.",
      cuteNote: "Descanse, minha rainha. ❤️"
    },
    {
      diagnosis: "Deficiência de Vitamina V (Viagem)",
      prescription: "Planejar a próxima viagem romântica ou um fim de semana na praia.",
      cuteNote: "Vamos fugir juntos?"
    },
    {
      diagnosis: "Belezinha Crônica",
      prescription: "Muitos elogios a cada 10 minutos para manter o brilho.",
      cuteNote: "Não existe cura para ser tão perfeita assim."
    },
    {
      diagnosis: "Necessidade de Mimo Intravenoso",
      prescription: "Cafuné caprichado até dormir.",
      cuteNote: "Sonha com os anjos, vida."
    }
  );

  // Pick a random one from the valid scenarios
  const randomIndex = Math.floor(Math.random() * scenarios.length);
  return scenarios[randomIndex];
};

export const analyzeGirlfriendStatus = async (data: CheckInData): Promise<AnalysisResult> => {
  // If no API key, OR if we just want to force the robust mock logic for better UX in dev
  // we simulate a delay and return the smart mock data.
  if (!apiKey) {
    console.warn("API Key missing, returning smart mock data with keyword analysis");
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(getMockAnalysis(data));
      }, 2500); // Little longer delay to simulate "thinking"
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Prompt reforçado para usar a fofoca
    const prompt = `
      Aja como um "Médico do Amor" muito criativo, engraçado e apaixonado.
      Analise os dados da minha namorada:
      
      - Humor (0=Brava, 100=Feliz): ${data.mood}
      - Fome (0=Cheia, 100=Faminta): ${data.hunger}
      - Amor (0-100): ${data.love}
      
      IMPORTANTE - O QUE ELA FALOU (FOFOCA/QUEIXA): "${data.gossip}"

      INSTRUÇÕES CRITICAS:
      1. Se o campo "FOFOCA/QUEIXA" tiver texto, IGNORE os números de humor/fome e foque 100% em criar um diagnóstico engraçado sobre o que ela escreveu.
      2. Se ela reclamou de trabalho, o diagnóstico é sobre isso. Se ela pediu comida, prescreva comida. Se ela disse que está com saudade, prescreva você mesmo.
      3. Seja MUITO criativo. Evite clichês como apenas "descanso".
      4. Use emojis.
      5. O tom deve ser de um namorado "gado" (apaixonado) que faria tudo por ela.

      Retorne APENAS um JSON neste formato:
      {
        "diagnosis": "Nome Criativo da Doença (Ex: Alergia a Chefe, Síndrome de falta de Sushi)",
        "prescription": "Solução prática, engraçada e fofa",
        "cuteNote": "Frase final romântica e curta"
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            prescription: { type: Type.STRING },
            cuteNote: { type: Type.STRING }
          },
          required: ["diagnosis", "prescription", "cuteNote"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback to smart mock if API fails
    return getMockAnalysis(data);
  }
};
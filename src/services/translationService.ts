import axios from 'axios';

interface TranslationResponse {
  translation: string;
  pronunciation?: string;
}

// API gratuita de tradução usando MyMemory Translation API
const TRANSLATION_API = 'https://api.mymemory.translated.net/get';

export const translateText = async (
  text: string,
  sourceLang: string = 'en',
  targetLang: string = 'pt'
): Promise<TranslationResponse> => {
  try {
    const response = await axios.get(TRANSLATION_API, {
      params: {
        q: text,
        langpair: `${sourceLang}|${targetLang}`,
      },
    });

    return {
      translation: response.data.responseData.translatedText,
      pronunciation: undefined, // Pode ser expandido com API de pronúncia
    };
  } catch (error) {
    console.error('Translation error:', error);
    
    // Fallback: usar tradução offline básica se API falhar
    return {
      translation: `[Tradução temporariamente indisponível para: ${text}]`,
    };
  }
};

// Cache de traduções para melhorar performance
const translationCache = new Map<string, TranslationResponse>();

export const translateWithCache = async (
  text: string,
  sourceLang: string = 'en',
  targetLang: string = 'pt'
): Promise<TranslationResponse> => {
  const cacheKey = `${text}-${sourceLang}-${targetLang}`;
  
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!;
  }

  const result = await translateText(text, sourceLang, targetLang);
  translationCache.set(cacheKey, result);
  
  return result;
};

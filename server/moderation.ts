// OpenAI Moderation Service - referenced from javascript_openai blueprint
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error('Missing required OpenAI secret: OPENAI_API_KEY');
}

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface ModerationResult {
  flagged: boolean;
  categories: {
    sexual: boolean;
    hate: boolean;
    harassment: boolean;
    selfHarm: boolean;
    violence: boolean;
    sexualMinors: boolean;
    hateThreatening: boolean;
    violenceGraphic: boolean;
  };
  categoryScores: {
    sexual: number;
    hate: number;
    harassment: number;
    selfHarm: number;
    violence: number;
    sexualMinors: number;
    hateThreatening: number;
    violenceGraphic: number;
  };
  highestCategory?: string;
  highestScore?: number;
}

export async function moderateContent(text: string): Promise<ModerationResult> {
  try {
    const response = await openai.moderations.create({
      input: text,
    });

    const result = response.results[0];

    const categories = {
      sexual: result.categories.sexual,
      hate: result.categories.hate,
      harassment: result.categories.harassment,
      selfHarm: result.categories['self-harm'],
      violence: result.categories.violence,
      sexualMinors: result.categories['sexual/minors'],
      hateThreatening: result.categories['hate/threatening'],
      violenceGraphic: result.categories['violence/graphic'],
    };

    const categoryScores = {
      sexual: result.category_scores.sexual,
      hate: result.category_scores.hate,
      harassment: result.category_scores.harassment,
      selfHarm: result.category_scores['self-harm'],
      violence: result.category_scores.violence,
      sexualMinors: result.category_scores['sexual/minors'],
      hateThreatening: result.category_scores['hate/threatening'],
      violenceGraphic: result.category_scores['violence/graphic'],
    };

    let highestCategory: string | undefined;
    let highestScore: number | undefined;

    if (result.flagged) {
      const scores = Object.entries(categoryScores);
      const highest = scores.reduce((max, current) => 
        current[1] > max[1] ? current : max
      );
      highestCategory = highest[0];
      highestScore = highest[1];
    }

    return {
      flagged: result.flagged,
      categories,
      categoryScores,
      highestCategory,
      highestScore,
    };
  } catch (error: any) {
    throw new Error(`Moderation API error: ${error.message}`);
  }
}

export function getSeverityFromScore(score: number): 'low' | 'medium' | 'high' | 'critical' {
  if (score >= 0.9) return 'critical';
  if (score >= 0.7) return 'high';
  if (score >= 0.5) return 'medium';
  return 'low';
}

export async function analyzeContentSafety(
  content: string,
  contentType: 'post' | 'profile' | 'review' | 'comment' | 'message'
): Promise<{
  shouldFlag: boolean;
  category?: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
  score?: number;
  fullResult: ModerationResult;
}> {
  const result = await moderateContent(content);

  if (!result.flagged) {
    return {
      shouldFlag: false,
      fullResult: result,
    };
  }

  return {
    shouldFlag: true,
    category: result.highestCategory,
    severity: getSeverityFromScore(result.highestScore || 0),
    score: result.highestScore,
    fullResult: result,
  };
}

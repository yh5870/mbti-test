import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import resultData from "@/data/routes/result.json";

export const maxDuration = 60; // Vercel 함수 타임아웃 60초로 연장

// ─── 랜덤 선택 유틸 ────────────────────────────────────────────
function pick<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

// ─── 다이나믹 페르소나 풀 ───────────────────────────────────────
const PERSONAS = [
    "통찰력 있는 심리학 박사",
    "경험 많은 커플 상담 전문가",
    "솔직 담백한 연애 코치",
    "명쾌하고 분석적인 MBTI 전문가",
];

// ─── 비유 컨셉 풀 (최소한만 사용) ──────────────────────────────────
const METAPHORS = [
    "영화나 드라마의 역학",
    "음식 궁합",
    "다른 계절이나 날씨의 만남",
];

export async function POST(req: NextRequest) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_gemini_api_key_here") {
        return NextResponse.json(
            { error: "GEMINI_API_KEY is not configured" },
            { status: 500 }
        );
    }

    let myMbti: string;
    let yourMbti: string;

    try {
        const body = await req.json();
        myMbti = body.myMbti?.toUpperCase();
        yourMbti = body.yourMbti?.toUpperCase();
        if (!myMbti || !yourMbti) throw new Error("missing params");
    } catch {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    // 1. 기존 데이터(grade, score, alias, summary)를 무조건 고정으로 가져옴
    const pairKey = `${myMbti}_${yourMbti}`;
    const fallback = (resultData.compatibility as any)[pairKey] || (resultData.compatibility as any)["DEFAULT"];

    const persona = pick(PERSONAS);
    const metaphor = pick(METAPHORS);

    // 2. AI에게는 keywords, chemistry, tip만 생성하도록 지시 (등급 고정, 비유 축소)
    const prompt = `당신은 ${persona}입니다.
분석 대상: ${myMbti} (나) × ${yourMbti} (상대)
이 두 사람의 실제 MBTI 성격 특성을 바탕으로 궁합을 매우 현실적이고 구체적으로 분석해주세요.

규칙:
1. 비유("${metaphor}")는 글의 제일 처음에 딱 한 번(반 문장 정도)만 가볍게 양념처럼 사용하세요. 과도한 비유나 문학적 표현은 절대 금지합니다.
2. 주된 내용은 "실제 두 MBTI가 왜 잘 맞는지 혹은 왜 충돌하는지" 등 실제 성격 특성과 인지 기능의 차이/공통점 설명에 90% 비중을 두세요.
3. keywords는 이 두 유형의 관계에서 핵심적인 단어 3개 (각 5자 이내).
4. chemistry는 3문장 정도의 뼈때리고 현실적인 관계 분석.
5. tip은 두 사람이 긍정적인 관계를 유지하기 위해 현실에서 당장 해야 할 명확한 행동 지침 1가지.
6. 모든 답변은 한국어로 작성.

반드시 아래 JSON 형식만 단독으로 출력하라 (마크다운 코드블록 없이, 설명 없이):
{
  "keywords": ["키워드1", "키워드2", "키워드3"],
  "chemistry": "실질적이고 현실적인 MBTI 기반 분석 내용",
  "tip": "실전 행동 꿀팁"
}`;

    const MODELS = ["gemini-2.5-flash", "gemini-2.5-flash-lite"];
    const genAI = new GoogleGenerativeAI(apiKey);
    let lastError: unknown = null;

    for (const modelId of MODELS) {
        try {
            const model = genAI.getGenerativeModel({
                model: modelId,
                generationConfig: {
                    temperature: 1.1,
                    topP: 0.95,
                    maxOutputTokens: 4096,
                },
            });

            const result = await model.generateContent(prompt);
            let text = result.response.text().trim();

            if (text.startsWith('```')) {
                text = text.replace(/^```(json)?\n?/, '').replace(/```$/, '').trim();
            }

            console.log(`[analyze] ${modelId} raw response length:`, text.length);

            let parsed: { keywords?: string[]; chemistry?: string; tip?: string };
            try {
                parsed = JSON.parse(text);
            } catch (parseErr) {
                console.warn(`[analyze] ${modelId} JSON parse failed, retrying once:`, parseErr);
                const retryResult = await model.generateContent(prompt);
                text = retryResult.response.text().trim();
                if (text.startsWith('```')) {
                    text = text.replace(/^```(json)?\n?/, '').replace(/```$/, '').trim();
                }
                parsed = JSON.parse(text);
            }

            if (
                !Array.isArray(parsed.keywords) ||
                parsed.keywords.length !== 3 ||
                !parsed.chemistry ||
                !parsed.tip
            ) {
                throw new Error("Invalid AI response format");
            }

            return NextResponse.json({
                ok: true,
                data: {
                    grade: fallback.grade,
                    alias: fallback.alias,
                    score: fallback.score,
                    summary: fallback.summary,
                    keywords: parsed.keywords,
                    chemistry: parsed.chemistry,
                    tip: parsed.tip
                }
            });
        } catch (err) {
            lastError = err;
            const msg = String(err);
            const isRetryable = msg.includes("429") || msg.includes("503") || msg.includes("404") || msg.includes("not found") || msg.includes("no longer available");
            if (isRetryable && modelId !== MODELS[MODELS.length - 1]) {
                console.warn(`[analyze] ${modelId} failed, trying next model:`, msg.slice(0, 150));
                continue;
            }
            break;
        }
    }

    console.error("[analyze] Gemini error:", lastError);
    return NextResponse.json(
        { error: "AI analysis failed", detail: String(lastError) },
        { status: 500 }
    );
}

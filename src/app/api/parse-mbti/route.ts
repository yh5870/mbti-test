import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const maxDuration = 30;

const MBTI_TYPES = [
    "INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP",
    "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP",
];

export async function POST(req: NextRequest) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_gemini_api_key_here") {
        return NextResponse.json(
            { error: "GEMINI_API_KEY is not configured" },
            { status: 500 }
        );
    }

    let text: string;

    try {
        const body = await req.json();
        text = String(body.text ?? "").trim();
        if (!text) {
            return NextResponse.json({ myMbti: null, yourMbti: null });
        }
    } catch {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const MODELS = ["gemini-2.5-flash-lite", "gemini-2.5-flash"];
    const genAI = new GoogleGenerativeAI(apiKey);

    const prompt = `다음 문장에서 말하는 사람(나)의 MBTI와 상대방의 MBTI를 추출하세요.
문장: "${text}"

규칙:
- MBTI는 반드시 16가지 중 하나: ${MBTI_TYPES.join(", ")}
- "나", "저", "내가" 등은 첫 번째 MBTI(내 MBTI)
- "상대", "그 사람", "애인", "연인", "친구" 등은 두 번째 MBTI(상대방 MBTI)
- 하나만 나오면 둘 다 같은 값으로
- MBTI가 없으면 null

JSON 형식만 출력 (마크다운 없이):
{"myMbti":"ENFP","yourMbti":"INTJ"}`;

    for (const modelId of MODELS) {
        try {
            const model = genAI.getGenerativeModel({
                model: modelId,
                generationConfig: {
                    temperature: 0.1,
                    maxOutputTokens: 64,
                },
            });

            const result = await model.generateContent(prompt);
            let raw = result.response.text().trim();
            if (raw.startsWith("```")) {
                raw = raw.replace(/^```(json)?\n?/, "").replace(/```$/, "").trim();
            }

            const parsed = JSON.parse(raw);
            let myMbti = parsed.myMbti?.toUpperCase?.();
            let yourMbti = parsed.yourMbti?.toUpperCase?.();

            if (myMbti && !MBTI_TYPES.includes(myMbti)) myMbti = null;
            if (yourMbti && !MBTI_TYPES.includes(yourMbti)) yourMbti = null;

            return NextResponse.json({ myMbti: myMbti ?? null, yourMbti: yourMbti ?? null });
        } catch {
            continue;
        }
    }

    return NextResponse.json({ myMbti: null, yourMbti: null });
}

const fs = require("fs");

const chartFile = "src/data/routes/chart.json";
const chartData = JSON.parse(fs.readFileSync(chartFile, "utf-8"));
const matrix = chartData.view.gradeMatrix;

const resultFile = "src/data/routes/result.json";
const resultData = JSON.parse(fs.readFileSync(resultFile, "utf-8"));

const aliases = {
    "S+": "결혼이든 뭐든 해라",
    "S": "궁합좋디",
    "A": "친구까지는 괜찮다",
    "B": "인사만 하고 지내자",
    "C": "인사 굳이 해야되나",
    "D": "눈만 마주쳐라",
    "F": "각자 살자"
};

const gradeTemplates = {
    "S+": { score: 98, summary: "정반대라 오히려 완벽히 맞아요. 서로가 서로의 세계를 넓혀주는 베스트 케미!" },
    "S": { score: 92, summary: "척하면 척! 언제 어디서나 가장 든든한 아군이 되어주는 찰떡 케미!" },
    "A": { score: 85, summary: "함께할 때 더 빛나요. 서로의 장점을 끌어올려주는 훌륭한 파트너!" },
    "B": { score: 72, summary: "큰 갈등 없이 편안해요. 가끔은 서로 다름을 인정하고 즐겨보세요." },
    "C": { score: 58, summary: "가치관이 조금 다를 수 있어요. 대화할 때 한 템포 쉬어가는 노력이 필요해요." },
    "D": { score: 40, summary: "세상을 보는 눈이 많이 달라요. 충분한 이해와 양보가 필수입니다." },
    "F": { score: 15, summary: "달라도 너무 달라요! 오해하지 않기 위해 더 많은 소통이 필요한 관계예요." }
};

const keywordsByGrade = {
    "S+": ["운명적끌림", "영혼의단짝", "퍼펙트"],
    "S": ["척하면척", "환상호흡", "짜릿함"],
    "A": ["좋은시너지", "상호보완", "티키타카"],
    "B": ["무난함", "편안함", "스테디셀러"],
    "C": ["서로다름", "배려필요", "한보양보"],
    "D": ["노력필수", "조심조심", "오해주의"],
    "F": ["도전의연속", "상극", "깊은소통요망"]
};

// Generate all 256 pairs
const types = Object.keys(matrix);
const newCompat = { DEFAULT: resultData.compatibility.DEFAULT };

types.forEach(my => {
    types.forEach(your => {
        const grade = matrix[my][your];
        const template = gradeTemplates[grade] || gradeTemplates["C"];
        const pairKey = `${my}_${your}`;

        const existing = resultData.compatibility[pairKey];

        newCompat[pairKey] = {
            grade: grade,
            alias: aliases[grade],
            score: existing?.score ?? (template.score + Math.floor(Math.random() * 4) - 2),
            summary: existing?.summary ?? template.summary,
            keywords: existing?.keywords ?? [...keywordsByGrade[grade]],
            chemistry: existing?.chemistry ?? `${my}의 특징과 ${your}의 특성이 만나 특별한 화학작용을 일으킵니다.`,
            tip: existing?.tip ?? "서로의 다름을 인정하고 배려할 때 관계는 더 성숙해집니다."
        };
    });
});

resultData.compatibility = newCompat;

fs.writeFileSync(resultFile, JSON.stringify(resultData, null, 2));

console.log("256 pairs generated in result.json with new aliases!");

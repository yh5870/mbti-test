const fs = require("fs");

const types = [
    "INTJ", "INTP", "ENTJ", "ENTP",
    "INFJ", "INFP", "ENFJ", "ENFP",
    "ISTJ", "ISTP", "ESTJ", "ESTP",
    "ISFJ", "ISFP", "ESFJ", "ESFP"
];

// Initialize matrix with default 'C'
const matrix = {};
types.forEach(t1 => {
    matrix[t1] = {};
    types.forEach(t2 => {
        matrix[t1][t2] = "C";
    });
});

const setGrade = (t1, t2, grade) => {
    if (matrix[t1] && matrix[t1][t2]) {
        matrix[t1][t2] = grade;
        matrix[t2][t1] = grade; // Symmetric
    }
};

const mapLines = (lines, grade) => {
    lines.forEach(line => {
        if (!line.trim() || !line.includes("&")) return;
        const parts = line.replace("-", "").trim().split("&");
        const base = parts[0].trim();
        const targets = parts[1].split(",").map(t => t.trim().replace(".", ""));
        targets.forEach(target => {
            setGrade(base, target, grade);
        });
    });
};

const rules = {
    "S+": [
        "- ENFP & INTJ, INFJ",
        "- INFP & ENFJ, ENTJ",
        "- ENTP & INFJ, INTJ",
        "- INTP & ENTJ, ENFJ",
        "- ESFP & ISTJ, ISFJ",
        "- ISFP & ESTJ, ESFJ",
        "- ESTP & ISFJ, ISTJ",
        "- ISTP & ESFJ, ESTJ"
    ],
    "S": [
        "- ENFJ & ENFJ, ENTJ",
        "- INFJ & INFJ, INTJ",
        "- ENFP & ENFP, ENTP",
        "- INFP & INFP, INTP",
        "- ESFP & ESFP, ESTP",
        "- ISFP & ISFP, ISTP",
        "- ESTP & ESTP, ENTP",
        "- ISTP & ISTP, INTP"
    ],
    "A": [
        "- ENFP & ENFJ, INFP",
        "- ENTP & ENTJ, INTP",
        "- ESFP & ESFJ, ISFP",
        "- ESTP & ESTJ, ISTP",
        "- INFJ & INFP, ENFJ",
        "- INTJ & INTP, ENTJ",
        "- ISFJ & ISFP, ESFJ",
        "- ISTJ & ISTP, ESTJ"
    ],
    "B": [
        "- ENFP & ESFP, ENTP",
        "- INFP & ISFP, INTP",
        "- ENFJ & ESFJ, INFJ",
        "- ENTJ & ESTJ, INTJ",
        "- ISFJ & ISTJ, INFJ",
        "- ESFJ & ESTJ, ENFJ",
        "- ISFP & ISTP, INFP",
        "- ISTP & ESTP, INTP"
    ],
    "C": [
        "- ENFP & ISTP, ESTP",
        "- INFP & ISTJ, ESTJ",
        "- ENTP & ISFP, ESFP",
        "- INTP & ISFJ, ESFJ",
        "- INFJ & ISTP, ESTP",
        "- INTJ & ISFP, ESFP",
        "- ENFJ & ISTJ, ESTJ",
        "- ENTJ & ISFJ, ESFJ"
    ],
    "D": [
        "- ENFP & ISFJ, ESFJ",
        "- INFP & ISFP, ESFP",
        "- ENTP & ISTJ, ESTJ",
        "- INTP & ISTP, ESTP",
        "- INFJ & ISFJ, ESFJ",
        "- INTJ & ISTJ, ESTJ",
        "- ENFJ & ISFP, ESFP",
        "- ENTJ & ISTP, ESTP"
    ],
    "F": [
        "- INFP & ESTJ",
        "- ENFP & ISTJ",
        "- INFJ & ESTP",
        "- ENTP & ISFJ",
        "- ISFP & ENTJ",
        "- ISTP & ENFJ",
        "- ISFJ & ENTP",
        "- ESFP & INTJ"
    ]
};

Object.entries(rules).forEach(([grade, lines]) => {
    mapLines(lines, grade);
});

// Calculate some missing self-pairs if they exist (defaults to B if not set explicitly, but let's keep it minimal)
types.forEach(t => {
    if (matrix[t][t] === "C") {
        matrix[t][t] = "S"; // Same MBTI is generally good, fallback to S if missing
    }
});

const chartFile = "src/data/routes/chart.json";
const chartData = JSON.parse(fs.readFileSync(chartFile, "utf-8"));
chartData.view.gradeMatrix = matrix;
fs.writeFileSync(chartFile, JSON.stringify(chartData, null, 2));

const resultFile = "src/data/routes/result.json";
const resultData = JSON.parse(fs.readFileSync(resultFile, "utf-8"));

resultData.gradeConfig = {
    "S+": { "label": "환상의 천생연분", "color": "#FFD700", "glow": "#FFD70066", "emoji": "✨" },
    "S": { "label": "아주 좋은 관계", "color": "#FBBF24", "glow": "#FBBF2466", "emoji": "🌟" },
    "A": { "label": "시너지가 좋은 사이", "color": "#C77DFF", "glow": "#C77DFF66", "emoji": "💜" },
    "B": { "label": "무난하고 평범한 사이", "color": "#56CFE1", "glow": "#56CFE166", "emoji": "💙" },
    "C": { "label": "조금씩 배려가 필요한 사이", "color": "#80B918", "glow": "#80B91866", "emoji": "💚" },
    "D": { "label": "상극에 가까운 주의 단계", "color": "#9CA3AF", "glow": "#9CA3AF66", "emoji": "🩶" },
    "F": { "label": "파란만장한 도전 과제", "color": "#EF4444", "glow": "#EF444466", "emoji": "💔" }
};

// Also inject the specific compatibility objects
// ENFP_INTJ is S+, etc.
Object.entries(resultData.compatibility).forEach(([key, val]) => {
    // Try to match the new matrix grade
    if (key !== "DEFAULT") {
        const [t1, t2] = key.split("_");
        if (matrix[t1] && matrix[t1][t2]) {
            val.grade = matrix[t1][t2];
        }
    }
});

fs.writeFileSync(resultFile, JSON.stringify(resultData, null, 2));

console.log("JSON generated!");

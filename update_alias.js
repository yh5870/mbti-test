const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/data/routes/result.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// 등급별 새 별칭 + 요약 매핑
const GRADE_MAP = {
    'S+': {
        alias: '이 조합, 찰떡이에요',
        summary: '정반대라 오히려 완벽히 맞아요. 서로가 서로의 세계를 넓혀주는 베스트 케미!',
    },
    'S': {
        alias: '아주 잘 통하는 사이',
        summary: '척하면 척! 언제 어디서나 가장 든든한 아군이 되어주는 찰떡 케미!',
    },
    'A': {
        alias: '함께하면 더 빛나요',
        summary: '함께할 때 더 빛나요. 서로의 장점을 끌어올려주는 훌륭한 파트너!',
    },
    'B': {
        alias: '무난하게 잘 지내요',
        summary: '큰 갈등 없이 편안해요. 가끔은 서로 다름을 인정하고 즐겨보세요.',
    },
    'C': {
        alias: '조금씩 맞춰가는 사이',
        summary: '가치관이 조금 달라요. 대화할 때 한 템포 쉬어가는 노력이 필요해요.',
    },
    'D': {
        alias: '노력이 많이 필요해요',
        summary: '세상을 보는 눈이 많이 달라요. 충분한 이해와 양보가 필수입니다.',
    },
    'F': {
        alias: '정반대의 두 사람',
        summary: '달라도 너무 달라요! 오해하지 않기 위해 더 많은 소통이 필요한 관계예요.',
    },
};

let updated = 0;
for (const [key, entry] of Object.entries(data.compatibility)) {
    if (key === 'DEFAULT') continue;
    const grade = entry.grade;
    if (GRADE_MAP[grade]) {
        data.compatibility[key].alias = GRADE_MAP[grade].alias;
        data.compatibility[key].summary = GRADE_MAP[grade].summary;
        updated++;
    }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
console.log(`✅ ${updated}개 쌍 별칭/요약 업데이트 완료`);

// 결과 확인
const grades = ['S+', 'S', 'A', 'B', 'C', 'D', 'F'];
grades.forEach(g => {
    const sample = Object.entries(data.compatibility).find(([k, v]) => v.grade === g && k !== 'DEFAULT');
    if (sample) console.log(`${g} → alias: "${sample[1].alias}"`);
});

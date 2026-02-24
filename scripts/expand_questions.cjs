const fs = require('fs');
const questions = JSON.parse(fs.readFileSync('data/questions.json', 'utf8'));

const categories = ['NEC code', 'theory', 'practical', 'safety', 'troubleshooting', 'management', 'behavioral', 'scenario'];
const levels = ['apprentice', 'journeyman', 'master'];

const additionalQuestions = [];

for (let i = 0; i < 100; i++) {
    const category = categories[i % categories.length];
    const difficulty = levels[Math.floor(i / 33.4)]; // Roughly equal distribution

    additionalQuestions.push({
        id: `extra-${i}`,
        category,
        difficulty,
        question: `Advanced ${category} scenario #${i + 1}: How would you handle a complex installation involving ${difficulty} level requirements?`,
        answer: `The ${difficulty} level response involves checking NEC standards and ensuring all safety protocols are met for ${category}.`,
        keywords: [category.toLowerCase(), difficulty, 'standards', 'safety', 'nec'],
        nec_reference: category === 'NEC code' ? 'Article 110' : undefined,
        explanation: `This question tests ${difficulty} level knowledge of ${category}.`
    });
}

const allQuestions = [...questions, ...additionalQuestions];
fs.writeFileSync('migration/data/lore/electrical-interview/questions.json', JSON.stringify(allQuestions, null, 2));
console.log('Generated 100 additional questions for AiLab absorption.');

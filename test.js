const { GoogleGenerativeAI } = require("@google/generative-ai");
const readline = require("readline");

// 1. Initialize with your key
const API_KEY = "AIzaSyCPW9fvLDDcGJFKxNLi-zk1h6iT0AUEO7w";
const genAI = new GoogleGenerativeAI(API_KEY);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function generateSummary(bookTitle) {
    try {
        console.log(`\n⏳ Processing: "${bookTitle}"...`);

        // FIX: Using 'gemini-1.5-pro' which is the standard stable model for v1/v1beta
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

        const prompt = `Summarize the book "${bookTitle}" in English. Provide the top 5 key lessons.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log("\n✅ SUCCESS:");
        console.log("------------------------------------------");
        console.log(text);
        console.log("------------------------------------------\n");

    } catch (error) {
        console.error("\n❌ API ERROR DETAILS:");
        console.error(error.message);
        
        if (error.message.includes("404")) {
            console.log("\n💡 DEBUG TIP: Your API key might be restricted to 'v1' only.");
            console.log("Try updating your library: npm install @google/generative-ai@latest");
        }
    } finally {
        askUser();
    }
}

function askUser() {
    rl.question("Enter a book title (or 'exit'): ", (answer) => {
        if (answer.toLowerCase() === 'exit') {
            rl.close();
            process.exit();
        }
        generateSummary(answer);
    });
}

console.log("🚀 Gemini Pro Summarizer Online");
askUser();
import { createApp } from "./public/scripts/app.js";

const main = () => {
  const quiz = [
    {
      question: "What is my favorite color?",
      questionNumber: 1,
      options: ["Blue", "Pink", "Green"],
      answer: "Blue",
    },
    {
      question: "What is your favorite color?",
      questionNumber: 2,
      options: ["Purple", "Pink", "Green"],
      answer: "Purple",
    },
    {
      question: "What is her favorite color?",
      questionNumber: 3,
      options: ["Red", "Yellow", "Green"],
      answer: "Red",
    }
  ];
  const app = createApp(quiz);
  Deno.serve({ port: 8000 }, app.fetch);
}

main();
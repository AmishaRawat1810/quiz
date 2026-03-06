import { createFragment } from "./dom.js"
import { ELEMENTS } from "./configs.js";

const { FORM, FIELDSET, LEGEND, H2, DIV, INPUT, LABEL, BUTTON } = ELEMENTS;
const fetchQuiz = async () => [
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
  }
];

const createOptionDiv = (opt, id) => [
  DIV, {},
  [INPUT, { type: "radio", name: "option", id: `option-${id}`, value: opt }],
  [LABEL, { for: `option-${id}` }, opt]
];

const submitResponse = (quiz, section) => {
  section.innerHTML = "";
  displayQuiz(quiz, section, 1);
};

const addListener = (form, quiz, section) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitResponse(quiz, section);
  })
}

const displayQuiz = (quiz, section, id = 0) => {
  const q = quiz[id];
  const ques = `${q.questionNumber}. ${q.question}`;
  const formData = [
    FORM, { id: "quiz-form" },
    [
      FIELDSET, {},
      [LEGEND, {}, [H2, {}, ques]],
      ...q.options.map((opt, id) => createOptionDiv(opt, id + 1)),
      [BUTTON, { type: "submit" }, "next"]
    ]
  ];
  const form = createFragment(formData, quiz);
  addListener(form, quiz, section);
  section.append(form);
}

window.onload = () => {
  const section = document.querySelector("section");
  fetchQuiz().then(quiz => displayQuiz(quiz, section));
}

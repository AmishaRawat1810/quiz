import { createFragment } from "./dom.js"
import { ELEMENTS } from "./configs.js";

const { FORM, FIELDSET, LEGEND, H2, DIV, INPUT, LABEL, BUTTON } = ELEMENTS;
const fetchQuiz = () => fetch("/question").then(res => res.json());

const createOptionDiv = (opt, id) => [
  DIV, {},
  [INPUT, { type: "radio", name: "option", id: `option-${id}`, value: opt }],
  [LABEL, { for: `option-${id}` }, opt]
];

const addListener = (form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    fetch("/question/next", { method: "post", body: formData })
      .then(async res => {
        const section = document.querySelector("section");
        const quiz = await res.json();
        displayQuiz(quiz, section);
      });
  })
}

const displayQuiz = (quiz, section) => {
  section.innerHTML = "";
  const ques = `${quiz.questionNumber}. ${quiz.question}`;
  const formData = [
    FORM, { id: "quiz-form", method: "POST" },
    [
      FIELDSET, {},
      [LEGEND, {}, [H2, {}, ques]],
      ...quiz.options.map((opt, id) => createOptionDiv(opt, id + 1)),
      [BUTTON, { type: "submit" }, "next"]
    ]
  ];
  const form = createFragment(formData);
  addListener(form);
  section.append(form);
}

globalThis.onload = () => {
  fetchQuiz().then(quiz => {
    const question = quiz[0];
    const section = document.querySelector("section");
    displayQuiz(question, section);
  });
}

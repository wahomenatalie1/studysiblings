
"use strict";

// ============================================
// THE STUDY SIBLINGS
// COMPLETE WEBSITE JAVASCRIPT
// ============================================


// ============================================
// 1. CURRICULUM DATA
// ============================================

const curriculum = {

  biology: {
    name: "Biology",

    topics: [

      {
        id: "living-things",
        grade: 7,
        title: "Characteristics of Living Things",
        summary: "Learn how living organisms are identified.",

        objectives: [
          "Define living organisms.",
          "Describe the characteristics of living things.",
          "Differentiate living things from non-living things."
        ],

        notes: [
          {
            heading: "Living things",
            text: "Living things are organisms that carry out life processes. Examples include plants, animals, fungi and microorganisms."
          },
          {
            heading: "Characteristics of living things",
            text: "Living things carry out nutrition, respiration, movement, growth, reproduction, sensitivity and excretion. These processes are remembered using MRS GREN."
          }
        ],

        terms: ["Nutrition", "Respiration", "Growth", "Reproduction", "Excretion"],

        quiz: {
          question: "Which process involves removal of metabolic waste?",
          options: ["Nutrition", "Excretion", "Reproduction", "Movement"],
          answer: 1,
          explanation: "Excretion removes metabolic waste products from an organism."
        }
      },

      {
        id: "cells",
        grade: 8,
        title: "Cells and Cell Organisation",
        summary: "Explore the basic structural and functional units of life.",

        objectives: [
          "Define a cell.",
          "Identify major cell structures.",
          "Compare plant and animal cells."
        ],

        notes: [
          {
            heading: "The cell",
            text: "A cell is the basic structural and functional unit of life."
          },
          {
            heading: "Cell structures",
            text: "The cell membrane controls movement of substances. The cytoplasm is where many chemical reactions occur. The nucleus contains genetic material and controls many cell activities."
          },
          {
            heading: "Plant and animal cells",
            text: "Plant cells typically have a cellulose cell wall, chloroplasts and a large permanent vacuole. Animal cells lack a cellulose cell wall and chloroplasts."
          }
        ],

        terms: ["Cell", "Nucleus", "Cytoplasm", "Cell membrane", "Cell wall"],

        quiz: {
          question: "Which structure controls most activities of the cell?",
          options: ["Cell wall", "Nucleus", "Vacuole", "Cell membrane"],
          answer: 1,
          explanation: "The nucleus contains genetic material and regulates many cell activities."
        }
      },

      {
        id: "nutrition",
        grade: 9,
        title: "Nutrition in Plants and Animals",
        summary: "Understand how organisms obtain and use nutrients.",

        objectives: [
          "Explain nutrition.",
          "Describe photosynthesis.",
          "Explain the importance of a balanced diet."
        ],

        notes: [
          {
            heading: "Nutrition",
            text: "Nutrition is the process by which organisms obtain and use nutrients for energy, growth, repair and maintenance."
          },
          {
            heading: "Photosynthesis",
            text: "Photosynthesis is the process by which green plants use light energy absorbed by chlorophyll to manufacture glucose from carbon dioxide and water, releasing oxygen."
          },
          {
            heading: "Balanced diet",
            text: "A balanced diet contains carbohydrates, proteins, fats, vitamins, minerals, fibre and water in appropriate amounts."
          }
        ],

        terms: ["Photosynthesis", "Chlorophyll", "Glucose", "Carbohydrates", "Proteins"],

        quiz: {
          question: "Which pigment absorbs light energy for photosynthesis?",
          options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"],
          answer: 1,
          explanation: "Chlorophyll absorbs light energy used during photosynthesis."
        }
      },

      {
        id: "transport",
        grade: 9,
        title: "Transport in Living Organisms",
        summary: "Discover how substances move around plants and animals.",

        objectives: [
          "Explain why transport systems are necessary.",
          "Describe xylem and phloem.",
          "Identify the components of blood."
        ],

        notes: [
          {
            heading: "Transport in plants",
            text: "Xylem transports water and mineral salts mainly from roots towards leaves. Phloem transports organic substances, especially sugars, between sources and sinks."
          },
          {
            heading: "Transport in humans",
            text: "The circulatory system consists of the heart, blood and blood vessels. Blood transports oxygen, nutrients, hormones and waste products."
          },
          {
            heading: "Components of blood",
            text: "Plasma transports dissolved substances. Red blood cells transport oxygen using haemoglobin. White blood cells defend the body. Platelets are involved in blood clotting."
          }
        ],

        terms: ["Xylem", "Phloem", "Plasma", "Haemoglobin", "Platelets"],

        quiz: {
          question: "Which tissue transports water in plants?",
          options: ["Phloem", "Xylem", "Epidermis", "Cortex"],
          answer: 1,
          explanation: "Xylem transports water and mineral salts through plants."
        }
      }

    ]
  },


  chemistry: {
    name: "Chemistry",

    topics: [

      {
        id: "matter",
        grade: 7,
        title: "Matter and Its States",
        summary: "Explore solids, liquids, gases and changes of state.",

        objectives: [
          "Define matter.",
          "Describe the three common states.",
          "Explain changes of state."
        ],

        notes: [
          {
            heading: "Matter",
            text: "Matter is anything that has mass and occupies space."
          },
          {
            heading: "Solids",
            text: "Solids have a definite shape and volume. Their particles are closely packed and vibrate about fixed positions."
          },
          {
            heading: "Liquids and gases",
            text: "Liquids have a definite volume but no definite shape. Gases have neither a definite shape nor a definite volume."
          },
          {
            heading: "Changes of state",
            text: "Melting changes a solid into a liquid. Freezing changes a liquid into a solid. Evaporation changes a liquid into a gas. Condensation changes a gas into a liquid."
          }
        ],

        terms: ["Matter", "Solid", "Liquid", "Gas", "Melting", "Condensation"],

        quiz: {
          question: "Which state has a definite volume but no definite shape?",
          options: ["Solid", "Liquid", "Gas", "Plasma"],
          answer: 1,
          explanation: "A liquid has a definite volume but takes the shape of its container."
        }
      },

      {
        id: "elements",
        grade: 8,
        title: "Elements, Compounds and Mixtures",
        summary: "Understand the different ways substances are classified.",

        objectives: [
          "Define elements and compounds.",
          "Distinguish compounds from mixtures.",
          "Give examples."
        ],

        notes: [
          {
            heading: "Elements",
            text: "An element is a pure substance made up of only one type of atom. Examples include oxygen, iron and copper."
          },
          {
            heading: "Compounds",
            text: "A compound is a pure substance formed when two or more different elements are chemically combined in fixed proportions."
          },
          {
            heading: "Mixtures",
            text: "A mixture contains two or more substances that are physically combined and can often be separated by physical methods."
          },
          {
            heading: "Separation",
            text: "Methods include filtration, evaporation, distillation, chromatography and magnetic separation."
          }
        ],

        terms: ["Element", "Atom", "Compound", "Mixture", "Filtration", "Distillation"],

        quiz: {
          question: "Which of the following is a compound?",
          options: ["Iron", "Oxygen", "Water", "Air"],
          answer: 2,
          explanation: "Water is a compound of hydrogen and oxygen."
        }
      },

      {
        id: "atoms",
        grade: 9,
        title: "Atomic Structure",
        summary: "Learn about atoms, subatomic particles and atomic number.",

        objectives: [
          "Describe atomic structure.",
          "Identify protons, neutrons and electrons.",
          "Explain atomic number and mass number."
        ],

        notes: [
          {
            heading: "Structure of an atom",
            text: "An atom consists of a small, dense nucleus containing protons and neutrons, surrounded by electrons occupying energy levels or shells."
          },
          {
            heading: "Subatomic particles",
            text: "Protons have a positive charge, neutrons have no charge and electrons have a negative charge."
          },
          {
            heading: "Atomic number",
            text: "Atomic number is the number of protons in the nucleus. In a neutral atom, electrons equal protons."
          },
          {
            heading: "Mass number",
            text: "Mass number is the total number of protons and neutrons in the nucleus. Number of neutrons = mass number minus atomic number."
          }
        ],

        terms: ["Atom", "Proton", "Neutron", "Electron", "Atomic number", "Mass number"],

        quiz: {
          question: "What determines the atomic number?",
          options: ["Neutrons", "Protons", "Shells", "Compounds"],
          answer: 1,
          explanation: "Atomic number is defined by the number of protons in the nucleus."
        }
      },

      {
        id: "reactions",
        grade: 9,
        title: "Chemical Reactions",
        summary: "Explore how reactants change into new substances.",

        objectives: [
          "Define a chemical reaction.",
          "Identify reactants and products.",
          "Explain conservation of mass."
        ],

        notes: [
          {
            heading: "Chemical reactions",
            text: "A chemical reaction is a process in which reactants are converted into new substances called products."
          },
          {
            heading: "Conservation of mass",
            text: "Atoms are rearranged rather than created or destroyed. In a closed system, the total mass of reactants equals the total mass of products."
          },
          {
            heading: "Balancing equations",
            text: "A chemical equation is balanced when the number of atoms of each element is equal on both sides. Change coefficients, not subscripts."
          }
        ],

        terms: ["Reactants", "Products", "Chemical equation", "Coefficient"],

        quiz: {
          question: "What should you change when balancing a chemical equation?",
          options: ["Subscripts", "Element symbols", "Coefficients", "Formulae"],
          answer: 2,
          explanation: "Change coefficients, not subscripts, when balancing equations."
        }
      }

    ]
  },


  physics: {
    name: "Physics",

    topics: [

      {
        id: "measurement",
        grade: 7,
        title: "Measurement and Physical Quantities",
        summary: "Learn how physical quantities are measured.",

        objectives: [
          "Define a physical quantity.",
          "Identify SI units.",
          "Explain accurate measurement."
        ],

        notes: [
          {
            heading: "Physical quantities",
            text: "A physical quantity is a property that can be measured and expressed using a numerical value and a unit."
          },
          {
            heading: "SI units",
            text: "The metre measures length, the kilogram measures mass and the second measures time."
          },
          {
            heading: "Measuring instruments",
            text: "A ruler measures length, a balance measures mass, a stopwatch measures time and a thermometer measures temperature."
          }
        ],

        terms: ["Physical quantity", "SI unit", "Length", "Mass", "Time"],

        quiz: {
          question: "Which SI unit is used to measure mass?",
          options: ["Metre", "Kilogram", "Second", "Newton"],
          answer: 1,
          explanation: "The kilogram is the SI base unit of mass."
        }
      },

      {
        id: "forces",
        grade: 8,
        title: "Forces and Their Effects",
        summary: "Understand how forces affect movement and shape.",

        objectives: [
          "Define force.",
          "Identify types of forces.",
          "Describe the effects of forces."
        ],

        notes: [
          {
            heading: "Force",
            text: "A force is a push or pull that can change the state of motion, direction, speed or shape of an object. Its SI unit is the newton."
          },
          {
            heading: "Types of forces",
            text: "Contact forces include friction and tension. Non-contact forces include gravitational, magnetic and electrostatic forces."
          },
          {
            heading: "Friction",
            text: "Friction is a force that opposes relative motion between surfaces in contact."
          }
        ],

        terms: ["Force", "Newton", "Friction", "Gravity", "Contact force"],

        quiz: {
          question: "What is the SI unit of force?",
          options: ["Joule", "Watt", "Newton", "Pascal"],
          answer: 2,
          explanation: "Force is measured in newtons."
        }
      },

      {
        id: "energy",
        grade: 9,
        title: "Forms and Transformation of Energy",
        summary: "Explore energy forms and their transformations.",

        objectives: [
          "Define energy.",
          "Identify common forms of energy.",
          "Explain energy transformations."
        ],

        notes: [
          {
            heading: "Energy",
            text: "Energy is the capacity to do work."
          },
          {
            heading: "Forms of energy",
            text: "Common forms include kinetic, gravitational potential, elastic potential, chemical, thermal, electrical, light and sound energy."
          },
          {
            heading: "Energy transformations",
            text: "In an electric lamp, electrical energy is transformed mainly into light and thermal energy."
          },
          {
            heading: "Conservation of energy",
            text: "Energy cannot be created or destroyed. It can only be transferred or transformed."
          }
        ],

        terms: ["Energy", "Kinetic energy", "Potential energy", "Thermal energy"],

        quiz: {
          question: "Which transformation occurs in a battery-powered torch?",
          options: [
            "Chemical to electrical to light and thermal",
            "Light to chemical to sound",
            "Thermal to nuclear to electrical",
            "Sound to chemical to light"
          ],
          answer: 0,
          explanation: "Chemical energy in the battery becomes electrical energy, then light and thermal energy."
        }
      },

      {
        id: "electricity",
        grade: 9,
        title: "Electricity and Simple Circuits",
        summary: "Understand current, circuits and electrical components.",

        objectives: [
          "Define electric current.",
          "Identify circuit components.",
          "Distinguish series and parallel circuits."
        ],

        notes: [
          {
            heading: "Electric current",
            text: "Electric current is the rate of flow of electric charge. Its SI unit is the ampere."
          },
          {
            heading: "Circuit components",
            text: "A simple circuit may contain a cell, connecting wires, a switch and a load such as a lamp."
          },
          {
            heading: "Series circuits",
            text: "In a series circuit, components are connected along one path. The same current passes through each component."
          },
          {
            heading: "Parallel circuits",
            text: "In a parallel circuit, components are connected along separate branches."
          }
        ],

        terms: ["Current", "Charge", "Ampere", "Circuit", "Series", "Parallel"],

        quiz: {
          question: "What is the SI unit of electric current?",
          options: ["Volt", "Ohm", "Ampere", "Watt"],
          answer: 2,
          explanation: "Electric current is measured in amperes."
        }
      }

    ]
  }

};


// ============================================
// 2. MENTOR DATA
// ============================================

const mentors = [
  { name: "Natalie", role: "Student Mentor" },
  { name: "Yvonne", role: "Student Mentor" },
  { name: "Safura", role: "Student Mentor" },
  { name: "Amina", role: "Student Mentor" },
  { name: "Daisy", role: "Student Mentor" },
  { name: "Stacy", role: "Student Mentor" },
  { name: "Alice", role: "Student Mentor" }
];


// ============================================
// 3. WEBSITE STATE
// ============================================

let currentSubject = null;
let currentTopic = null;
let toastTimer = null;


// ============================================
// 4. SAFE LOCAL STORAGE
// ============================================

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showToast("Your browser could not save this change.");
    return false;
  }
}


// ============================================
// 5. PAGE NAVIGATION
// ============================================

function showPage(page) {
  const pages = {
    home: document.getElementById("homePage"),
    subject: document.getElementById("subjectPage"),
    lesson: document.getElementById("lessonPage")
  };

  Object.entries(pages).forEach(([name, element]) => {
    if (element) {
      element.hidden = name !== page;
    }
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// Navigate to a section on the home page.

function navigateTo(section) {
  showPage("home");

  if (section === "home") {
    return;
  }

  window.setTimeout(() => {
    const target = document.getElementById(section);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, 120);
}


// ============================================
// 6. SUBJECT NAVIGATION
// ============================================

function showSubject(subject) {
  if (!curriculum[subject]) {
    showToast("Subject not found.");
    return;
  }

  currentSubject = subject;

  const descriptions = {
    biology:
      "Discover living organisms, their structures, functions and relationships with the environment.",

    chemistry:
      "Understand matter, materials, chemical changes and everyday substances.",

    physics:
      "Discover energy, forces, motion, measurement and electricity."
  };

  const data = curriculum[subject];

  document.getElementById("subjectTitle").textContent =
    `Explore ${data.name}`;

  document.getElementById("subjectDescription").textContent =
    descriptions[subject];

  document.getElementById("subjectHero").className =
    `subject-hero ${subject}-hero`;

  const foundation = data.topics.filter(topic => topic.grade <= 8);
  const grade9 = data.topics.filter(topic => topic.grade === 9);

  document.getElementById("foundationTopics").innerHTML =
    foundation.map(topic => createTopicCard(topic, subject)).join("");

  document.getElementById("grade9Topics").innerHTML =
    grade9.map(topic => createTopicCard(topic, subject)).join("");

  showPage("subject");
}


// ============================================
// 7. TOPIC CARDS
// ============================================

function createTopicCard(topic, subject) {
  return `
    <article class="topic-card">
      <span class="grade-label">GRADE ${topic.grade}</span>

      <h3>${escapeHTML(topic.title)}</h3>

      <p>${escapeHTML(topic.summary)}</p>

      <button class="card-button"
        onclick="showLesson('${subject}', '${topic.id}')">
        Explore Lesson →
      </button>
    </article>
  `;
}


// ============================================
// 8. LESSON DISPLAY
// ============================================

function showLesson(subject, topicId) {
  const data = curriculum[subject];

  if (!data) {
    showToast("Subject not found.");
    return;
  }

  const topic = data.topics.find(item => item.id === topicId);

  if (!topic) {
    showToast("Lesson not found.");
    return;
  }

  currentSubject = subject;
  currentTopic = topicId;

  document.getElementById("lessonGrade").textContent =
    `${data.name.toUpperCase()} • GRADE ${topic.grade}`;

  document.getElementById("lessonTitle").textContent = topic.title;

  document.getElementById("lessonSummary").textContent = topic.summary;

  document.getElementById("lessonObjectives").innerHTML =
    topic.objectives.map(item =>
      `<li>${escapeHTML(item)}</li>`
    ).join("");

  document.getElementById("lessonNotes").innerHTML =
    topic.notes.map(section => `
      <div class="note-section">
        <h3>${escapeHTML(section.heading)}</h3>
        <p>${escapeHTML(section.text)}</p>
      </div>
    `).join("");

  document.getElementById("lessonTerms").innerHTML =
    topic.terms.map(term =>
      `<span class="term-tag">${escapeHTML(term)}</span>`
    ).join("");

  setupQuiz(topic);
  setupCompletion(subject, topic);

  showPage("lesson");
}


// ============================================
// 9. QUIZ FUNCTIONALITY
// ============================================

function setupQuiz(topic) {
  const quiz = topic.quiz;

  const options = document.getElementById("quizOptions");
  const feedback = document.getElementById("quizFeedback");
  const submit = document.getElementById("submitQuiz");
  const retry = document.getElementById("retryQuiz");

  document.getElementById("quizQuestion").textContent =
    quiz.question;

  function resetQuiz() {
    options.innerHTML = quiz.options.map((option, index) => `
      <label class="quiz-option">
        <input type="radio" name="answer" value="${index}">
        <span>${escapeHTML(option)}</span>
      </label>
    `).join("");

    feedback.textContent = "";
    feedback.className = "quiz-feedback";

    submit.hidden = false;
    retry.classList.add("hidden");
  }

  submit.onclick = function () {
    const selected = document.querySelector(
      'input[name="answer"]:checked'
    );

    if (!selected) {
      feedback.textContent = "Please select an answer first.";
      feedback.className = "quiz-feedback incorrect";
      return;
    }

    const correct = Number(selected.value) === quiz.answer;

    feedback.textContent = correct
      ? `Correct! ${quiz.explanation}`
      : `Not quite. ${quiz.explanation}`;

    feedback.className = correct
      ? "quiz-feedback correct"
      : "quiz-feedback incorrect";

    submit.hidden = true;
    retry.classList.remove("hidden");
  };

  retry.onclick = resetQuiz;

  resetQuiz();
}


// ============================================
// 10. LESSON COMPLETION
// ============================================

function setupCompletion(subject, topic) {
  const key = `${subject}-${topic.id}`;

  const button = document.getElementById("completeLesson");
  const message = document.getElementById("completionMessage");

  function getCompleted() {
    return readStorage("completedLessons", []);
  }

  function update() {
    const completed = getCompleted();

    if (completed.includes(key)) {
      button.textContent = "✓ Lesson Completed";
      message.textContent =
        "Great work! You have completed this lesson.";
    } else {
      button.textContent = "Mark Lesson as Complete";
      message.textContent = "";
    }
  }

  button.onclick = function () {
    const completed = getCompleted();

    if (!completed.includes(key)) {
      completed.push(key);

      if (!saveStorage("completedLessons", completed)) {
        return;
      }
    }

    update();
    showToast("Lesson marked as completed!");
  };

  update();
}


// ============================================
// 11. MENTOR DISPLAY
// ============================================

function displayMentors() {
  const grid = document.getElementById("mentorGrid");

  if (!grid) return;

  const selectedMentor = localStorage.getItem("selectedMentor");

  grid.innerHTML = mentors.map(mentor => {
    const isSelected = selectedMentor === mentor.name;

    return `
      <article class="mentor-card">
        <div class="mentor-avatar">
          ${escapeHTML(mentor.name.charAt(0))}
        </div>

        <h3>${escapeHTML(mentor.name)}</h3>

        <p>${escapeHTML(mentor.role)}</p>

        <button class="mentor-button"
          onclick="chooseMentor('${mentor.name}')">
          ${isSelected ? "✓ Selected" : "Choose Mentor"}
        </button>
      </article>
    `;
  }).join("");
}


// ============================================
// 12. MENTOR SELECTION
// ============================================

function chooseMentor(name) {
  const mentorExists = mentors.some(mentor => mentor.name === name);

  if (!mentorExists) {
    showToast("Mentor not found.");
    return;
  }

  try {
    localStorage.setItem("selectedMentor", name);
  } catch (error) {
    showToast("Your browser could not save the mentor selection.");
    return;
  }

  document.getElementById("mentorFeedback").textContent =
    `You have selected ${name} as your mentor.`;

  displayMentors();

  showToast(`${name} selected!`);
}


// ============================================
// 13. ROLE SELECTION
// ============================================

function setupRoleSelector() {
  const selector = document.getElementById("roleSelect");
  const message = document.getElementById("welcomeMessage");

  if (!selector || !message) return;

  const messages = {
    Student: "Welcome, Student! Ready to learn?",
    Parent: "Welcome, Parent! Follow your learner's journey.",
    Mentor: "Welcome, Mentor! Ready to guide a learner?"
  };

  selector.addEventListener("change", function () {
    message.textContent = messages[selector.value] || "";
  });

  message.textContent = messages[selector.value];
}


// ============================================
// 14. BACK TO SUBJECT
// ============================================

function backToSubject() {
  if (currentSubject) {
    showSubject(currentSubject);
  } else {
    showPage("home");
  }
}


// ============================================
// 15. TOAST NOTIFICATIONS
// ============================================

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(toastTimer);

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


// ============================================
// 16. TEXT SAFETY
// ============================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}


// ============================================
// 17. INITIALISE WEBSITE
// ============================================

document.addEventListener("DOMContentLoaded", function () {

  displayMentors();

  setupRoleSelector();

  document.getElementById("currentYear").textContent =
    new Date().getFullYear();

  showPage("home");

  console.log("The Study Siblings website is ready!");

});

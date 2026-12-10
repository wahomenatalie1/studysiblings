
/* ==========================================
   THE STUDY SIBLINGS
   Main JavaScript Application
========================================== */

const tutors = [
    "Daisy",
    "Yvonne",
    "Natalie",
    "Safura",
    "Amina",
    "Alice",
    "Tracy"
];

const subjects = {
    chemistry: {
        name: "Chemistry",
        icon: "🧪",
        description: "Explore matter, materials, substances and chemical changes.",
        grades: {
            "Foundation Topics – Grade 7": [
                {
                    title: "Introduction to Matter",
                    notes: [
                        ["Meaning of Matter", "Matter is anything that has mass and occupies space. Everything around us, including air, water and rocks, is made of matter."],
                        ["States of Matter", "The three common states of matter are solids, liquids and gases. Solids have a fixed shape and volume. Liquids have a fixed volume but take the shape of their container. Gases have neither a fixed shape nor a fixed volume."],
                        ["Properties of Matter", "Matter has physical properties such as colour, density, mass, volume and state. These properties help us identify substances."]
                    ],
                    key: "Matter has mass and occupies space. Solids have a fixed shape and volume; liquids have a fixed volume; gases have neither.",
                    question: "Which state of matter has a fixed volume but no fixed shape?",
                    options: ["Solid", "Liquid", "Gas", "Plasma"],
                    answer: 1
                },
                {
                    title: "Separation of Mixtures",
                    notes: [
                        ["Meaning of a Mixture", "A mixture consists of two or more substances that are physically combined without forming a new substance."],
                        ["Filtration", "Filtration separates an insoluble solid from a liquid using a filter. The solid left behind is called the residue, while the liquid that passes through is the filtrate."],
                        ["Evaporation", "Evaporation can be used to recover a dissolved solid from a solution by removing the solvent."],
                        ["Other Methods", "Sieving separates particles according to size. Decantation separates substances by carefully pouring off a liquid. Magnetic separation uses a magnet to remove magnetic materials."]
                    ],
                    key: "Choose a separation method based on differences in physical properties such as particle size, solubility and magnetism.",
                    question: "Which method separates sand from water?",
                    options: ["Filtration", "Magnetic separation", "Distillation", "Sieving"],
                    answer: 0
                },
                {
                    title: "Water and Its Properties",
                    notes: [
                        ["Importance of Water", "Water is essential for life. It is used for drinking, cleaning, agriculture and many industrial processes."],
                        ["Properties", "Pure water is colourless, odourless and tasteless. At standard atmospheric pressure, pure water freezes at 0°C and boils at 100°C."],
                        ["Water Treatment", "Water can be treated through sedimentation, filtration and disinfection. Boiling can also kill many disease-causing microorganisms."]
                    ],
                    key: "Water is a solvent and is essential for biological and everyday processes.",
                    question: "At standard atmospheric pressure, pure water boils at:",
                    options: ["0°C", "50°C", "100°C", "150°C"],
                    answer: 2
                }
            ],

            "Foundation Topics – Grade 8": [
                {
                    title: "Elements, Compounds and Mixtures",
                    notes: [
                        ["Elements", "An element is a pure substance made up of only one type of atom. Examples include oxygen, iron and copper."],
                        ["Compounds", "A compound is a pure substance formed when two or more different elements chemically combine in fixed proportions. Water (H₂O) is a compound containing hydrogen and oxygen."],
                        ["Mixtures", "A mixture contains two or more substances that are physically combined and can usually be separated by physical methods."],
                        ["Differences", "Compounds have fixed compositions and new properties, while mixtures can have variable compositions and retain the properties of their components."]
                    ],
                    key: "Elements contain one type of atom. Compounds contain chemically bonded elements. Mixtures contain physically combined substances.",
                    question: "Which of the following is a compound?",
                    options: ["Iron", "Oxygen", "Water", "Air"],
                    answer: 2
                },
                {
                    title: "Atoms and Molecules",
                    notes: [
                        ["Atoms", "An atom is the smallest unit of an element that retains the chemical properties of that element."],
                        ["Atomic Structure", "An atom contains protons and neutrons in the nucleus, with electrons occupying regions around the nucleus."],
                        ["Molecules", "A molecule consists of two or more atoms chemically bonded together. Examples include O₂, H₂O and CO₂."],
                        ["Subatomic Particles", "Protons have a positive charge, electrons have a negative charge, and neutrons have no electrical charge."]
                    ],
                    key: "Atomic number = number of protons. In a neutral atom, number of electrons = number of protons.",
                    question: "Which subatomic particle has a negative charge?",
                    options: ["Proton", "Neutron", "Electron", "Nucleus"],
                    answer: 2
                },
                {
                    title: "Acids, Bases and Indicators",
                    notes: [
                        ["Acids", "Acids produce hydrogen ions (H⁺) in aqueous solution. Examples include hydrochloric acid and sulfuric acid."],
                        ["Bases and Alkalis", "Bases neutralise acids. An alkali is a base that dissolves in water and produces hydroxide ions (OH⁻)."],
                        ["Indicators", "Litmus, universal indicator and phenolphthalein help identify acidic and alkaline solutions."],
                        ["pH Scale", "The pH scale commonly ranges from 0 to 14. A pH below 7 is acidic, pH 7 is neutral, and a pH above 7 is alkaline."]
                    ],
                    key: "Acidic solutions have pH below 7. Neutral solutions have pH 7. Alkaline solutions have pH above 7.",
                    question: "A solution with pH 3 is:",
                    options: ["Alkaline", "Neutral", "Acidic", "Pure water"],
                    answer: 2
                }
            ],

            "Grade 9 Topics": [
                {
                    title: "Chemical Reactions and Equations",
                    notes: [
                        ["Chemical Reactions", "A chemical reaction occurs when reactants are converted into new substances called products."],
                        ["Evidence of Reactions", "Evidence may include colour change, gas production, formation of a precipitate, temperature change or light production."],
                        ["Chemical Equations", "Chemical equations represent reactions using symbols and formulae. Reactants are written on the left and products on the right."],
                        ["Conservation of Mass", "Mass is conserved in a chemical reaction. Atoms are rearranged but are neither created nor destroyed. Equations must therefore be balanced."]
                    ],
                    key: "Reactants → Products. A balanced chemical equation has equal numbers of each type of atom on both sides.",
                    question: "Which law explains why chemical equations must be balanced?",
                    options: ["Law of gravity", "Law of conservation of mass", "Law of reflection", "Boyle's law"],
                    answer: 1
                },
                {
                    title: "Chemical Bonding",
                    notes: [
                        ["Ionic Bonding", "Ionic bonding involves the transfer of electrons from one atom to another, producing oppositely charged ions held together by electrostatic attraction."],
                        ["Covalent Bonding", "Covalent bonding involves the sharing of electron pairs between atoms."],
                        ["Metallic Bonding", "Metallic bonding involves positive metal ions held together by attraction to delocalised electrons."],
                        ["Properties", "Ionic compounds often have high melting points and conduct electricity when molten or dissolved in water. Many simple covalent substances have relatively low melting and boiling points."]
                    ],
                    key: "Ionic = electron transfer. Covalent = electron sharing. Metallic = attraction between metal ions and delocalised electrons.",
                    question: "Which type of bonding involves sharing electrons?",
                    options: ["Ionic", "Covalent", "Metallic", "Hydrogen bonding"],
                    answer: 1
                },
                {
                    title: "Metals and Non-metals",
                    notes: [
                        ["Metals", "Metals are generally good conductors of heat and electricity, malleable, ductile and often shiny."],
                        ["Non-metals", "Non-metals generally have poor electrical conductivity, although graphite is an important exception. Solid non-metals are often brittle."],
                        ["Uses", "Copper is used in electrical wiring because it conducts electricity. Aluminium is used in aircraft structures because it has a relatively low density."],
                        ["Reactivity", "Different metals react differently with water, oxygen and acids. More reactive metals generally lose electrons more readily."]
                    ],
                    key: "Metals generally conduct heat and electricity; non-metals generally do not.",
                    question: "Which metal is commonly used in electrical wiring?",
                    options: ["Sulfur", "Copper", "Carbon", "Phosphorus"],
                    answer: 1
                }
            ]
        }
    },

    physics: {
        name: "Physics",
        icon: "⚡",
        description: "Discover forces, energy, light, electricity and motion.",
        grades: {
            "Foundation Topics – Grade 7": [
                {
                    title: "Introduction to Forces",
                    notes: [
                        ["Meaning of Force", "A force is a push or pull that can change the state of motion, direction, speed or shape of an object."],
                        ["Types of Forces", "Contact forces require physical contact, such as friction and tension. Non-contact forces act without physical contact, such as gravitational, magnetic and electrostatic forces."],
                        ["Effects of Forces", "Forces can start or stop motion, accelerate objects, change direction or deform materials."]
                    ],
                    key: "A force is measured in newtons (N). Forces can change an object's motion or shape.",
                    question: "What is the SI unit of force?",
                    options: ["Joule", "Watt", "Newton", "Metre"],
                    answer: 2
                },
                {
                    title: "Energy and Its Forms",
                    notes: [
                        ["Meaning of Energy", "Energy is the capacity to do work or cause change."],
                        ["Forms of Energy", "Forms include kinetic, potential, thermal, chemical, electrical, sound and light energy."],
                        ["Energy Transformations", "Energy can change from one form to another. For example, a bulb transforms electrical energy into light and thermal energy."],
                        ["Conservation of Energy", "Energy cannot be created or destroyed. It can only be transferred or transformed from one form to another."]
                    ],
                    key: "The total energy of an isolated system remains constant.",
                    question: "What energy conversion occurs in an electric bulb?",
                    options: ["Light to chemical", "Electrical to light and heat", "Heat to sound", "Kinetic to nuclear"],
                    answer: 1
                },
                {
                    title: "Measurement and SI Units",
                    notes: [
                        ["Physical Quantities", "A physical quantity is a property that can be measured and expressed using a number and a unit."],
                        ["SI Units", "Length is measured in metres (m), mass in kilograms (kg), time in seconds (s), and temperature in kelvin (K)."],
                        ["Measuring Instruments", "A ruler measures length, a balance measures mass, a stopwatch measures time and a thermometer measures temperature."],
                        ["Accuracy", "Accurate measurements are close to the true value. Repeated measurements can help reduce random errors."]
                    ],
                    key: "Always record measurements with appropriate units.",
                    question: "Which instrument measures mass?",
                    options: ["Thermometer", "Balance", "Ruler", "Stopwatch"],
                    answer: 1
                }
            ],

            "Foundation Topics – Grade 8": [
                {
                    title: "Light and Reflection",
                    notes: [
                        ["Nature of Light", "Light is a form of energy that enables us to see objects. It travels in straight lines through a uniform transparent medium."],
                        ["Reflection", "Reflection occurs when light strikes a surface and bounces back."],
                        ["Laws of Reflection", "The angle of incidence is equal to the angle of reflection. The incident ray, reflected ray and normal lie in the same plane."],
                        ["Mirrors", "Plane mirrors form virtual, upright images that are the same size as the object."]
                    ],
                    key: "Angle of incidence = angle of reflection.",
                    question: "What happens when light reflects from a plane mirror?",
                    options: ["It disappears", "It bends permanently", "It bounces back", "It becomes sound"],
                    answer: 2
                },
                {
                    title: "Electricity and Electric Circuits",
                    notes: [
                        ["Electric Current", "Electric current is the rate of flow of electric charge. Its SI unit is the ampere (A)."],
                        ["Circuit Components", "A simple circuit may contain a cell, connecting wires, a switch and a bulb."],
                        ["Conductors and Insulators", "Conductors allow electric charge to flow easily. Insulators resist the flow of electric charge."],
                        ["Series Circuits", "In a series circuit, components are connected along a single path. The same current flows through each component."]
                    ],
                    key: "Current is measured in amperes. A complete conducting path is needed for current to flow.",
                    question: "Which component opens or closes an electric circuit?",
                    options: ["Bulb", "Switch", "Wire", "Resistor"],
                    answer: 1
                },
                {
                    title: "Heat Transfer",
                    notes: [
                        ["Conduction", "Conduction is the transfer of thermal energy through a substance without bulk movement of the substance. It is particularly effective in solids."],
                        ["Convection", "Convection is heat transfer through the bulk movement of fluids such as liquids and gases."],
                        ["Radiation", "Radiation transfers energy through electromagnetic waves and does not require a material medium."],
                        ["Insulators", "Materials such as wood and plastic are generally poor conductors of heat and can be used for insulation."]
                    ],
                    key: "Conduction: particle interactions. Convection: fluid movement. Radiation: electromagnetic waves.",
                    question: "Which method of heat transfer does not require a medium?",
                    options: ["Conduction", "Convection", "Radiation", "Evaporation"],
                    answer: 2
                }
            ],

            "Grade 9 Topics": [
                {
                    title: "Motion and Speed",
                    notes: [
                        ["Motion", "Motion is a change in the position of an object with time relative to a reference point."],
                        ["Speed", "Speed is the distance travelled per unit time. Speed = distance ÷ time."],
                        ["Velocity", "Velocity is displacement per unit time in a specified direction. It is a vector quantity."],
                        ["Acceleration", "Acceleration is the rate of change of velocity with time. Its SI unit is metres per second squared (m/s²)."]
                    ],
                    key: "Speed = distance / time. Acceleration = change in velocity / time.",
                    question: "A learner travels 100 m in 20 seconds. What is their average speed?",
                    options: ["2 m/s", "5 m/s", "10 m/s", "20 m/s"],
                    answer: 1
                },
                {
                    title: "Work, Power and Machines",
                    notes: [
                        ["Work", "In physics, work is done when a force causes displacement in the direction of the force. Work = force × distance in the direction of the force."],
                        ["Power", "Power is the rate at which work is done or energy is transferred. Power = work ÷ time."],
                        ["Simple Machines", "Simple machines such as levers, pulleys and inclined planes make tasks easier by changing the magnitude or direction of an applied force."],
                        ["Mechanical Advantage", "Mechanical advantage is the ratio of output force to input force."]
                    ],
                    key: "Work is measured in joules (J). Power is measured in watts (W).",
                    question: "What is the SI unit of power?",
                    options: ["Newton", "Joule", "Watt", "Pascal"],
                    answer: 2
                },
                {
                    title: "Pressure",
                    notes: [
                        ["Meaning", "Pressure is the force acting normally per unit area of a surface."],
                        ["Formula", "Pressure = Force ÷ Area."],
                        ["SI Unit", "The SI unit of pressure is the pascal (Pa), equivalent to one newton per square metre."],
                        ["Applications", "A sharp knife has a small contact area, producing greater pressure for the same applied force. Wide tyres reduce pressure on soft ground."]
                    ],
                    key: "P = F/A. For the same force, decreasing area increases pressure.",
                    question: "If the same force acts on a smaller area, pressure:",
                    options: ["Decreases", "Increases", "Remains zero", "Disappears"],
                    answer: 1
                }
            ]
        }
    },

    biology: {
        name: "Biology",
        icon: "🌱",
        description: "Understand living organisms, cells, health and ecosystems.",
        grades: {
            "Foundation Topics – Grade 7": [
                {
                    title: "Introduction to Living Things",
                    notes: [
                        ["Characteristics of Living Things", "Living organisms carry out life processes commonly remembered as MRS GREN: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition."],
                        ["Nutrition", "Nutrition is the process by which organisms obtain or make food for energy, growth and repair."],
                        ["Respiration", "Respiration is the chemical process by which energy is released from food substances in cells."],
                        ["Classification", "Living organisms can be grouped according to shared characteristics to make identification and study easier."]
                    ],
                    key: "MRS GREN represents seven commonly taught characteristics of living organisms.",
                    question: "Which process involves the release of energy from food in cells?",
                    options: ["Excretion", "Respiration", "Reproduction", "Sensitivity"],
                    answer: 1
                },
                {
                    title: "Habitats and Adaptations",
                    notes: [
                        ["Habitat", "A habitat is the natural environment in which an organism lives."],
                        ["Adaptations", "An adaptation is a structural, physiological or behavioural feature that helps an organism survive and reproduce in its environment."],
                        ["Examples", "Cactus plants have reduced leaves and thick stems that help reduce water loss and store water. Fish have gills for extracting dissolved oxygen from water."],
                        ["Ecosystems", "An ecosystem consists of living organisms interacting with each other and with the non-living components of their environment."]
                    ],
                    key: "Adaptations improve an organism's chances of survival and reproduction in a particular environment.",
                    question: "Which structure helps fish obtain oxygen from water?",
                    options: ["Lungs", "Gills", "Roots", "Wings"],
                    answer: 1
                },
                {
                    title: "Nutrition in Plants",
                    notes: [
                        ["Photosynthesis", "Photosynthesis is the process by which green plants use light energy to manufacture glucose from carbon dioxide and water, releasing oxygen."],
                        ["Requirements", "Photosynthesis requires light, chlorophyll, carbon dioxide and water."],
                        ["Importance", "Photosynthesis provides organic food for plants and releases oxygen into the atmosphere."],
                        ["Leaf Adaptations", "Broad, thin leaves provide a large surface area for absorbing light and allow efficient gas exchange."]
                    ],
                    key: "Carbon dioxide + water → glucose + oxygen, in the presence of light and chlorophyll.",
                    question: "Which pigment absorbs light energy during photosynthesis?",
                    options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"],
                    answer: 1
                }
            ],

            "Foundation Topics – Grade 8": [
                {
                    title: "Cell Structure and Organisation",
                    notes: [
                        ["The Cell", "The cell is the basic structural and functional unit of life."],
                        ["Cell Membrane", "The cell membrane controls the movement of substances into and out of the cell."],
                        ["Nucleus", "The nucleus contains genetic material and helps control cellular activities."],
                        ["Cytoplasm", "The cytoplasm is the region inside the cell membrane where many metabolic reactions occur."],
                        ["Plant Cells", "Plant cells typically contain a cellulose cell wall, chloroplasts and a large permanent vacuole, in addition to structures found in animal cells."]
                    ],
                    key: "The cell is the basic unit of life. Plant cells have a cell wall and usually chloroplasts; animal cells do not.",
                    question: "Which organelle contains most of the genetic material in a typical eukaryotic cell?",
                    options: ["Ribosome", "Nucleus", "Cell wall", "Vacuole"],
                    answer: 1
                },
                {
                    title: "Human Digestive System",
                    notes: [
                        ["Digestion", "Digestion is the breakdown of large, insoluble food molecules into smaller, soluble molecules that can be absorbed."],
                        ["Mouth", "Mechanical digestion begins through chewing. Salivary amylase begins the chemical digestion of starch."],
                        ["Stomach", "The stomach churns food and secretes gastric juice. Hydrochloric acid provides an acidic environment, while pepsin digests proteins."],
                        ["Small Intestine", "Most chemical digestion and nutrient absorption occur in the small intestine. Villi increase its absorptive surface area."]
                    ],
                    key: "The small intestine is the main site of nutrient absorption.",
                    question: "Which enzyme begins starch digestion in the mouth?",
                    options: ["Pepsin", "Amylase", "Lipase", "Trypsin"],
                    answer: 1
                },
                {
                    title: "Reproduction in Plants",
                    notes: [
                        ["Reproduction", "Reproduction is the biological process through which organisms produce offspring."],
                        ["Flower Parts", "The stamen is the male reproductive structure and consists of anther and filament. The carpel is the female reproductive structure and includes stigma, style and ovary."],
                        ["Pollination", "Pollination is the transfer of pollen grains from the anther to the stigma."],
                        ["Fertilisation", "Fertilisation occurs when the male gamete fuses with the female gamete. In flowering plants, this occurs inside the ovule."]
                    ],
                    key: "Pollination is pollen transfer; fertilisation is the fusion of gametes.",
                    question: "Which part of the flower receives pollen grains?",
                    options: ["Anther", "Stigma", "Filament", "Petal"],
                    answer: 1
                }
            ],

            "Grade 9 Topics": [
                {
                    title: "Transport in Plants",
                    notes: [
                        ["Xylem", "Xylem transports water and mineral salts from the roots to other parts of the plant. It also provides structural support."],
                        ["Phloem", "Phloem transports organic nutrients, particularly sugars, between sources and sinks. This process is called translocation."],
                        ["Transpiration", "Transpiration is the loss of water vapour from the aerial parts of plants, mainly through stomata."],
                        ["Transpiration Stream", "Evaporation from leaves helps generate tension that pulls water upwards through xylem vessels."]
                    ],
                    key: "Xylem transports water and mineral ions; phloem transports organic substances.",
                    question: "Which plant tissue transports water from roots to leaves?",
                    options: ["Phloem", "Xylem", "Epidermis", "Cortex"],
                    answer: 1
                },
                {
                    title: "Human Circulatory System",
                    notes: [
                        ["Circulation", "The circulatory system transports oxygen, nutrients, hormones and other substances around the body and helps remove metabolic waste products."],
                        ["The Heart", "The human heart has four chambers: right atrium, right ventricle, left atrium and left ventricle."],
                        ["Blood Vessels", "Arteries carry blood away from the heart. Veins carry blood towards the heart. Capillaries are microscopic vessels where exchange occurs."],
                        ["Blood Components", "Red blood cells transport oxygen using haemoglobin. White blood cells help defend against infection. Platelets help blood clot. Plasma transports dissolved substances."]
                    ],
                    key: "Arteries carry blood away from the heart; veins carry blood towards it.",
                    question: "Which blood component is primarily responsible for oxygen transport?",
                    options: ["Platelets", "Red blood cells", "White blood cells", "Plasma"],
                    answer: 1
                },
                {
                    title: "Ecology and Food Chains",
                    notes: [
                        ["Ecology", "Ecology is the study of interactions between organisms and their environment."],
                        ["Food Chains", "A food chain shows the transfer of energy from one organism to another through feeding."],
                        ["Producers", "Producers, such as green plants, manufacture organic food using energy from sunlight."],
                        ["Consumers and Decomposers", "Consumers obtain energy by feeding on other organisms. Decomposers break down dead organic matter and recycle nutrients."],
                        ["Food Webs", "A food web consists of interconnected food chains within an ecosystem."]
                    ],
                    key: "Energy flows through food chains, while nutrients are recycled in ecosystems.",
                    question: "Which organisms are usually producers in a terrestrial ecosystem?",
                    options: ["Fungi", "Green plants", "Carnivores", "Herbivores"],
                    answer: 1
                }
            ]
        }
    }
};


/* ==========================================
   LOCAL STORAGE
========================================== */

const STORAGE_KEYS = {
    applications: "studySiblingsApplications",
    progress: "studySiblingsProgress",
    assessments: "studySiblingsAssessments",
    quizzes: "studySiblingsQuizzes"
};

function getData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

let currentSubject = "chemistry";


/* ==========================================
   NAVIGATION
========================================== */

function showPage(pageId) {
    const page = document.getElementById(pageId);
    if (!page) return;

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    page.classList.add("active");

    document.getElementById("mainNav").classList.remove("open");

    if (pageId === "student") renderStudentDashboard();
    if (pageId === "parent") renderParentPage();
    if (pageId === "mentor") renderMentorDashboard();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", function(event) {
    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
        event.preventDefault();
        showPage(pageButton.dataset.page);
    }

    const roleButton = event.target.closest("[data-role]");

    if (roleButton) {
        const role = roleButton.dataset.role;
        document.getElementById("roleSwitcher").value = role;
        showPage(role);
    }

    const subjectButton = event.target.closest("[data-subject]");

    if (subjectButton) {
        showPage("learning");
        renderSubject(subjectButton.dataset.subject);
    }
});

document.getElementById("roleSwitcher").addEventListener("change", function() {
    showPage(this.value);
});

document.getElementById("menuToggle").addEventListener("click", function() {
    document.getElementById("mainNav").classList.toggle("open");
});


/* ==========================================
   TUTOR DISPLAY
========================================== */

function createTutorCard(name) {
    const colors = ["#eee8ff", "#fff1d5", "#e1f5e8", "#ffe9ef"];

    const index = tutors.indexOf(name);

    return `
        <article class="tutor-card">
            <div class="tutor-avatar" style="background:${colors[index % colors.length]}">
                👩‍🏫
            </div>
            <h3>${name}</h3>
            <p>Study Siblings Mentor</p>
            <p>Learning • Guidance • Support</p>
        </article>
    `;
}

function renderTutors() {
    document.getElementById("homeTutors").innerHTML =
        tutors.slice(0, 4).map(createTutorCard).join("");

    document.getElementById("allTutors").innerHTML =
        tutors.map(createTutorCard).join("");

    const options = tutors.map(name =>
        `<option value="${name}">${name}</option>`
    ).join("");

    document.getElementById("applicationMentor").innerHTML =
        `<option value="">No preference</option>${options}`;

    document.querySelector('[name="mentor"]').innerHTML =
        `<option value="">Select your name</option>${options}`;
}


/* ==========================================
   LEARNING CENTRE
========================================== */

function renderSubject(subjectKey) {
    if (!subjects[subjectKey]) return;

    currentSubject = subjectKey;

    document.querySelectorAll(".subject-tab").forEach(tab => {
        tab.classList.toggle(
            "active",
            tab.dataset.subject === subjectKey
        );
    });

    const subject = subjects[subjectKey];

    let html = `
        <span class="eyebrow">INTEGRATED SCIENCE</span>
        <h2>${subject.icon} ${subject.name}</h2>
        <p>${subject.description}</p>
    `;

    Object.entries(subject.grades).forEach(([grade, topics]) => {
        html += `
            <div class="grade-section">
                <div class="grade-heading">${grade}</div>
        `;

        topics.forEach((topic, index) => {
            const completed = isCompleted(subjectKey, grade, topic.title);

            html += `
                <div class="topic-item">
                    <div>
                        <strong>${topic.title}</strong>
                        <small>${completed ? "✓ Completed" : "Study notes and revision quiz"}</small>
                    </div>
                    <button class="btn small"
                        data-lesson="${encodeURIComponent(topic.title)}"
                        data-grade="${encodeURIComponent(grade)}"
                        data-subject="${subjectKey}">
                        ${completed ? "Review" : "Study topic"}
                    </button>
                </div>
            `;
        });

        html += `</div>`;
    });

    document.getElementById("subjectContent").innerHTML = html;

    document.getElementById("lessonContent").classList.add("hidden");
}

document.querySelectorAll(".subject-tab").forEach(button => {
    button.addEventListener("click", function() {
        renderSubject(this.dataset.subject);
    });
});

function isCompleted(subject, grade, topic) {
    const progress = getData(STORAGE_KEYS.progress);

    return progress.some(item =>
        item.subject === subject &&
        item.grade === grade &&
        item.topic === topic
    );
}

function openLesson(subjectKey, grade, title) {
    const subject = subjects[subjectKey];
    if (!subject || !subject.grades[grade]) return;

    const lesson = subject.grades[grade].find(item =>
        item.title === title
    );

    if (!lesson) return;

    const panel = document.getElementById("lessonContent");

    const notes = lesson.notes.map(([heading, content]) => `
        <h3>${heading}</h3>
        <p>${content}</p>
    `).join("");

    const options = lesson.options.map((option, index) => `
        <label class="quiz-option">
            <input type="radio" name="lessonAnswer" value="${index}">
            ${option}
        </label>
    `).join("");

    panel.innerHTML = `
        <span class="eyebrow">${subject.name} • ${grade}</span>
        <h2>${lesson.title}</h2>

        <div class="lesson-notes">${notes}</div>

        <div class="note-box">
            <strong>⭐ Key points to remember</strong>
            <p>${lesson.key}</p>
        </div>

        <div class="quiz-box">
            <h3>📝 Test Your Understanding</h3>
            <p><strong>${lesson.question}</strong></p>

            <form id="lessonQuiz">
                ${options}
                <button type="submit" class="btn primary">Submit Answer</button>
            </form>

            <div id="quizResult" class="message"></div>
        </div>

        <button class="btn primary" id="completeLesson">
            Mark Topic as Completed ✓
        </button>
        <div id="completionMessage" class="message"></div>
    `;

    panel.classList.remove("hidden");

    document.getElementById("lessonQuiz").addEventListener("submit", function(event) {
        event.preventDefault();

        const selected = this.querySelector('input[name="lessonAnswer"]:checked');
        const result = document.getElementById("quizResult");

        if (!selected) {
            result.textContent = "Please select an answer first.";
            result.className = "message error-message";
            return;
        }

        const correct = Number(selected.value) === lesson.answer;
        const quizzes = getData(STORAGE_KEYS.quizzes);

        quizzes.push({
            subject: subjectKey,
            topic: title,
            grade,
            correct,
            mark: correct ? 100 : 0,
            date: new Date().toISOString()
        });

        saveData(STORAGE_KEYS.quizzes, quizzes);

        result.textContent = correct
            ? "🎉 Correct! Excellent work!"
            : "Not quite. Review the notes and try another topic.";

        result.className = correct
            ? "message success-message"
            : "message error-message";

        renderStudentDashboard();
    });

    document.getElementById("completeLesson").addEventListener("click", function() {
        const progress = getData(STORAGE_KEYS.progress);

        if (!progress.some(item =>
            item.subject === subjectKey &&
            item.grade === grade &&
            item.topic === title
        )) {
            progress.push({
                subject: subjectKey,
                grade,
                topic: title,
                date: new Date().toISOString()
            });

            saveData(STORAGE_KEYS.progress, progress);
        }

        document.getElementById("completionMessage").textContent =
            "✓ Topic saved as completed! Keep up the good work.";

        document.getElementById("completionMessage").className =
            "message success-message";

        renderSubject(subjectKey);
        renderStudentDashboard();
    });

    panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.addEventListener("click", function(event) {
    const lessonButton = event.target.closest("[data-lesson]");

    if (lessonButton) {
        openLesson(
            lessonButton.dataset.subject,
            decodeURIComponent(lessonButton.dataset.grade),
            decodeURIComponent(lessonButton.dataset.lesson)
        );
    }
});


/* ==========================================
   APPLICATION FORM
========================================== */

document.getElementById("applicationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(this);

    const selectedSubjects = formData.getAll("subjects");

    if (selectedSubjects.length === 0) {
        showMessage("applicationMessage", "Please select at least one subject.", false);
        return;
    }

    const applications = getData(STORAGE_KEYS.applications);

    const application = {
        id: Date.now(),
        studentName: formData.get("studentName").trim(),
        grade: formData.get("grade"),
        school: formData.get("school").trim(),
        studentPhone: formData.get("studentPhone"),
        parentName: formData.get("parentName").trim(),
        parentPhone: formData.get("parentPhone"),
        parentEmail: formData.get("parentEmail"),
        subjects: selectedSubjects,
        mentor: formData.get("mentor") || "No preference",
        goals: formData.get("goals"),
        date: new Date().toISOString(),
        status: "Pending"
    };

    applications.push(application);
    saveData(STORAGE_KEYS.applications, applications);

    this.reset();

    showMessage(
        "applicationMessage",
        "🎉 Application received! Thank you for choosing The Study Siblings. Your application has been saved in this browser.",
        true
    );

    renderMentorDashboard();
});


/* ==========================================
   MESSAGE HELPER
========================================== */

function showMessage(elementId, message, success) {
    const element = document.getElementById(elementId);

    element.textContent = message;
    element.className = success
        ? "message success-message"
        : "message error-message";
}


/* ==========================================
   STUDENT DASHBOARD
========================================== */

function renderStudentDashboard() {
    const progress = getData(STORAGE_KEYS.progress);
    const quizzes = getData(STORAGE_KEYS.quizzes);
    const assessments = getData(STORAGE_KEYS.assessments);

    const average = quizzes.length
        ? Math.round(
            quizzes.reduce((total, quiz) => total + quiz.mark, 0) / quizzes.length
        )
        : 0;

    document.getElementById("studentCompleted").textContent = progress.length;
    document.getElementById("studentQuizzes").textContent = quizzes.length;
    document.getElementById("studentAverage").textContent = average + "%";

    const subjectProgress = Object.keys(subjects).map(key => {
        const totalTopics = Object.values(subjects[key].grades)
            .reduce((sum, gradeTopics) => sum + gradeTopics.length, 0);

        const completed = progress.filter(item => item.subject === key).length;
        const percentage = Math.round((completed / totalTopics) * 100);

        return `
            <div class="progress-row">
                <div class="progress-label">
                    <strong>${subjects[key].icon} ${subjects[key].name}</strong>
                    <span>${completed}/${totalTopics} topics • ${percentage}%</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" style="width:${percentage}%"></div>
                </div>
            </div>
        `;
    }).join("");

    document.getElementById("studentProgress").innerHTML =
        subjectProgress + `
            <p class="muted">Your progress is saved on this browser.</p>
        `;

    const feedbackHTML = assessments.length
        ? assessments.slice().reverse().map(item => `
            <div class="assessment-card">
                <h3>${item.subject} – ${item.topic}</h3>
                <p><strong>Mark:</strong> ${item.marks}%</p>
                <p><strong>Mentor:</strong> ${item.mentor}</p>
                <p><strong>Strengths:</strong> ${item.strengths}</p>
                <p><strong>Areas to improve:</strong> ${item.improvements}</p>
                <p><strong>Recommendations:</strong> ${item.recommendations || "Keep practising."}</p>
            </div>
        `).join("")
        : `<p class="muted">No mentor feedback has been recorded yet.</p>`;

    document.getElementById("studentFeedback").innerHTML = feedbackHTML;
}


/* ==========================================
   PARENT DASHBOARD
========================================== */

function renderParentPage() {
    document.getElementById("parentResults").innerHTML =
        `<p class="muted">Search for your child's full name to view their learning report.</p>`;

    document.getElementById("parentSearch").value = "";
}

document.getElementById("parentSearchBtn").addEventListener("click", function() {
    const name = document.getElementById("parentSearch").value.trim().toLowerCase();

    if (!name) {
        document.getElementById("parentResults").innerHTML =
            `<p class="message error-message">Please enter your child's name.</p>`;
        return;
    }

    const applications = getData(STORAGE_KEYS.applications);

    const learners = applications.filter(item =>
        item.studentName.toLowerCase() === name
    );

    if (!learners.length) {
        document.getElementById("parentResults").innerHTML =
            `<p class="message error-message">No learner found with that name. Check the spelling.</p>`;
        return;
    }

    const progress = getData(STORAGE_KEYS.progress);
    const assessments = getData(STORAGE_KEYS.assessments);
    const quizzes = getData(STORAGE_KEYS.quizzes);

    document.getElementById("parentResults").innerHTML = learners.map(learner => {
        const learnerProgress = progress;
        const learnerAssessments = assessments;
        const learnerQuizzes = quizzes;

        return `
            <div class="result-card">
                <h3>👩‍🎓 ${learner.studentName}</h3>
                <p><strong>Grade:</strong> ${learner.grade}</p>
                <p><strong>School:</strong> ${learner.school}</p>
                <p><strong>Subjects:</strong> ${learner.subjects.join(", ")}</p>
                <p><strong>Preferred mentor:</strong> ${learner.mentor}</p>
                <p><strong>Application status:</strong> ${learner.status}</p>

                <hr style="margin:15px 0;border:0;border-top:1px solid #eee">

                <h3>Learning activity</h3>
                <p>Completed topics: ${learnerProgress.length}</p>
                <p>Quizzes attempted: ${learnerQuizzes.length}</p>

                <h3 style="margin-top:20px">Mentor feedback</h3>

                ${learnerAssessments.length
                    ? learnerAssessments.map(item => `
                        <div class="assessment-card">
                            <strong>${item.subject}: ${item.topic}</strong>
                            <p>Score: ${item.marks}%</p>
                            <p>Strengths: ${item.strengths}</p>
                            <p>Improvement: ${item.improvements}</p>
                            <p>Recommendations: ${item.recommendations}</p>
                            <p>Mentor: ${item.mentor}</p>
                        </div>
                    `).join("")
                    : `<p class="muted">No mentor assessments recorded yet.</p>`
                }
            </div>
        `;
    }).join("");
});


/* ==========================================
   MENTOR DASHBOARD
========================================== */

function renderMentorDashboard() {
    const applications = getData(STORAGE_KEYS.applications);
    const assessments = getData(STORAGE_KEYS.assessments);

    document.getElementById("applicationCount").textContent = applications.length;
    document.getElementById("learnerCount").textContent = applications.length;
    document.getElementById("assessmentCount").textContent = assessments.length;

    const learnerSelect = document.getElementById("assessmentLearner");

    learnerSelect.innerHTML =
        `<option value="">Select learner</option>` +
        applications.map(learner => `
            <option value="${learner.id}">${learner.studentName} – ${learner.grade}</option>
        `).join("");

    if (!applications.length) {
        document.getElementById("applicationsList").innerHTML =
            `<p class="muted">No applications received yet.</p>`;
    } else {
        document.getElementById("applicationsList").innerHTML =
            applications.slice().reverse().map(learner => `
                <div class="application-card">
                    <h3>${learner.studentName}</h3>
                    <p><strong>Grade:</strong> ${learner.grade}</p>
                    <p><strong>School:</strong> ${learner.school}</p>
                    <p><strong>Parent:</strong> ${learner.parentName}</p>
                    <p><strong>Phone:</strong> ${learner.parentPhone}</p>
                    <p><strong>Email:</strong> ${learner.parentEmail || "Not provided"}</p>
                    <p><strong>Subjects:</strong> ${learner.subjects.join(", ")}</p>
                    <p><strong>Preferred mentor:</strong> ${learner.mentor}</p>
                    <p><strong>Learning goals:</strong> ${learner.goals || "Not provided"}</p>
                    <p><strong>Status:</strong> ${learner.status}</p>
                    <button class="btn small"
                        data-application-status="${learner.id}">
                        Mark as Accepted
                    </button>
                </div>
            `).join("");
    }

    document.getElementById("assessmentList").innerHTML =
        assessments.length
            ? assessments.slice().reverse().map(item => `
                <div class="assessment-card">
                    <h3>${item.studentName} – ${item.subject}</h3>
                    <p>Topic: ${item.topic}</p>
                    <p>Score: ${item.marks}%</p>
                    <p>Mentor: ${item.mentor}</p>
                </div>
            `).join("")
            : `<p class="muted">No assessments recorded yet.</p>`;
}


/* ==========================================
   APPLICATION STATUS
========================================== */

document.addEventListener("click", function(event) {
    const button = event.target.closest("[data-application-status]");

    if (!button) return;

    const id = Number(button.dataset.applicationStatus);
    const applications = getData(STORAGE_KEYS.applications);

    const learner = applications.find(item => item.id === id);

    if (!learner) return;

    learner.status = "Accepted";
    saveData(STORAGE_KEYS.applications, applications);

    renderMentorDashboard();
});


/* ==========================================
   MENTOR ASSESSMENT FORM
========================================== */

document.getElementById("assessmentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(this);
    const applications = getData(STORAGE_KEYS.applications);

    const learner = applications.find(item =>
        item.id === Number(formData.get("learner"))
    );

    if (!learner) {
        showMessage("assessmentMessage", "Please select a valid learner.", false);
        return;
    }

    const subject = formData.get("subject");

    if (!learner.subjects.includes(subject)) {
        showMessage(
            "assessmentMessage",
            "This learner did not select this subject in their application. Please confirm the subject before recording the assessment.",
            false
        );
        return;
    }

    const assessment = {
        id: Date.now(),
        learnerId: learner.id,
        studentName: learner.studentName,
        subject,
        topic: formData.get("topic"),
        marks: Number(formData.get("marks")),
        strengths: formData.get("strengths"),
        improvements: formData.get("improvements"),
        recommendations: formData.get("recommendations"),
        mentor: formData.get("mentor"),
        date: new Date().toISOString()
    };

    const assessments = getData(STORAGE_KEYS.assessments);
    assessments.push(assessment);

    saveData(STORAGE_KEYS.assessments, assessments);

    this.reset();

    showMessage(
        "assessmentMessage",
        "✓ Assessment and feedback saved successfully!",
        true
    );

    renderMentorDashboard();
    renderStudentDashboard();
});


/* ==========================================
   INITIALISE WEBSITE
========================================== */

function initialiseWebsite() {
    renderTutors();
    renderSubject("chemistry");
    renderStudentDashboard();
    renderMentorDashboard();
}

initialiseWebsite();

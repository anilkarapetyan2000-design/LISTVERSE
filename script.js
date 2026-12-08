// ==========================================
// LISTVERSE — THE WORLD OF PYTHON LISTS
// ==========================================

let currentMission = 0;
let score = 0;
let solvedMissions = new Set();
let pyodideInstance = null;

// PYTHON MISSIONS

const missions = [
    {
        title: "SMART SUPERMARKET",
        category: "WORLD 01 — SHOPPING",
        story: "Բարի գալուստ ապագայի սուպերմարկետ։ Խանութի համակարգը կորցրել է բոլոր ապրանքների ընդհանուր արժեքը։ Դու պետք է օգնեք վերականգնել այն՝ օգտագործելով Python-ի ցուցակները։",
        task: "Հաշվիր բոլոր ապրանքների գների ընդհանուր գումարը և տպիր արդյունքը։",
        data: "prices = [450, 1200, 800, 650, 300]",
        hint: "Օգտագործիր sum() ֆունկցիան։",
        expected: "3400",
        background: "radial-gradient(circle at 75% 25%, #a34dff88, transparent 35%), linear-gradient(135deg,#24103c,#10182e)"
    },
    {
        title: "AIRPORT CONTROL",
        category: "WORLD 02 — AVIATION",
        story: "Ապագայի օդանավակայանում նոր չվերթ է ավելացվել։ Համակարգը սպասում է, որ դու թարմացնես չվերթների ցուցակը։",
        task: "Ավելացրու 625 չվերթը ցուցակի վերջում և տպիր ամբողջ ցուցակը։",
        data: "flights = [102, 205, 310, 415, 520]",
        hint: "Օգտագործիր append() մեթոդը։",
        expected: "[102, 205, 310, 415, 520, 625]",
        background: "radial-gradient(circle at 75% 25%, #348bff88, transparent 35%), linear-gradient(135deg,#102d4a,#10182e)"
    },
    {
        title: "SCHOOL ANALYTICS",
        category: "WORLD 03 — EDUCATION",
        story: "Դու հայտնվել ես ապագայի ակադեմիայում։ Պետք է վերլուծես աշակերտների գնահատականները և գտնես ամենաբարձր արդյունքը։",
        task: "Գտիր և տպիր ցուցակի ամենաբարձր գնահատականը։",
        data: "grades = [18, 15, 20, 17, 19, 14]",
        hint: "Օգտագործիր max() ֆունկցիան։",
        expected: "20",
        background: "radial-gradient(circle at 75% 25%, #b05bff88, transparent 35%), linear-gradient(135deg,#281644,#11132b)"
    },
    {
        title: "FOOTBALL UNIVERSE",
        category: "WORLD 04 — SPORTS",
        story: "Ֆուտբոլային թիմի մարզիչը ցանկանում է իմանալ, թե քանի անգամ է ֆուտբոլիստը մեկ խաղում խփել ճիշտ 2 գոլ։ Օգնիր նրան վերլուծել վիճակագրությունը։",
        task: "Հաշվիր, թե ցուցակում քանի անգամ է հանդիպում 2 թիվը և տպիր արդյունքը։",
        data: "goals = [2, 0, 1, 3, 2, 1]",
        hint: "Օգտագործիր count() մեթոդը։",
        expected: "2",
        background: "radial-gradient(circle at 75% 25%, #36b98588, transparent 35%), linear-gradient(135deg,#103b36,#10182e)"
    },
    {
        title: "RESTAURANT MANAGER",
        category: "WORLD 05 — RESTAURANT",
        story: "Քաղաքի ամենահայտնի ռեստորանում պատվերների համակարգը սխալ է աշխատում։ Burger պատվերը պետք է հեռացվի ցուցակից։",
        task: "Հեռացրու Burger-ը ցուցակից և տպիր թարմացված ցուցակը։",
        data: "orders = ['Pizza', 'Burger', 'Pasta', 'Soup']",
        hint: "Օգտագործիր remove() մեթոդը։",
        expected: "['Pizza', 'Pasta', 'Soup']",
        background: "radial-gradient(circle at 75% 25%, #ff925088, transparent 35%), linear-gradient(135deg,#49251d,#171326)"
    },
    {
        title: "ELECTRIC CITY",
        category: "WORLD 06 — TECHNOLOGY",
        story: "Էլեկտրական մեքենաների քաղաքում համակարգը պետք է հայտնաբերի ամենաքիչ լիցքավորված մեքենան։",
        task: "Գտիր և տպիր մարտկոցի նվազագույն տոկոսը։",
        data: "battery = [45, 80, 25, 90, 60]",
        hint: "Օգտագործիր min() ֆունկցիան։",
        expected: "25",
        background: "radial-gradient(circle at 75% 25%, #4ad5e888, transparent 35%), linear-gradient(135deg,#103b40,#11152d)"
    },
    {
        title: "LOST IN SPACE",
        category: "WORLD 07 — SPACE",
        story: "Տիեզերանավը երկար ճանապարհորդության է մեկնում։ Անհրաժեշտ է համակարգչին փոխանցել պաշարների ցուցակի առաջին երեք տարրերը։",
        task: "Տպիր ցուցակի միայն առաջին երեք տարրերը՝ օգտագործելով slicing։",
        data: "supplies = ['Food', 'Water', 'Fuel', 'Oxygen']",
        hint: "Փորձիր supplies[:3] արտահայտությունը։",
        expected: "['Food', 'Water', 'Fuel']",
        background: "radial-gradient(circle at 75% 25%, #8754ff99, transparent 35%), linear-gradient(135deg,#1d174b,#080d24)"
    },
    {
        title: "THE MARKET",
        category: "WORLD 08 — FINANCE",
        story: "Դու աշխատում ես ապագայի ֆինանսական կենտրոնում։ Բաժնետոմսերի գները խառնվել են, և անհրաժեշտ է դրանք դասավորել աճման կարգով։",
        task: "Դասավորիր գները աճման կարգով և տպիր ցուցակը։",
        data: "stocks = [120, 95, 180, 150, 110]",
        hint: "Օգտագործիր sort() մեթոդը։",
        expected: "[95, 110, 120, 150, 180]",
        background: "radial-gradient(circle at 75% 25%, #45c48d88, transparent 35%), linear-gradient(135deg,#123d32,#10182e)"
    },
    {
        title: "CLIMATE CONTROL",
        category: "WORLD 09 — WEATHER",
        story: "Եղանակի վերահսկման կենտրոնում պետք է առանձնացնել այն օրերը, որոնց ջերմաստիճանը 18 աստիճանից բարձր է։",
        task: "Ստեղծիր նոր ցուցակ միայն 18-ից բարձր ջերմաստիճաններով և տպիր այն։",
        data: "temperatures = [12, 18, 21, 15, 25, 19]",
        hint: "Կարող ես օգտագործել for ցիկլ, if պայման և append() մեթոդ։",
        expected: "[21, 25, 19]",
        background: "radial-gradient(circle at 75% 25%, #4b9fff88, transparent 35%), linear-gradient(135deg,#15334b,#11152b)"
    },
    {
        title: "THE FINAL AI LAB",
        category: "WORLD 10 — ARTIFICIAL INTELLIGENCE",
        story: "Դու հասել ես վերջին լաբորատորիա։ AI համակարգին անհրաժեշտ են միայն 10-ից մեծ թվերը։ Ստեղծիր նոր ցուցակ և ավարտիր քո առաքելությունը։",
        task: "Ստեղծիր նոր ցուցակ, որտեղ կլինեն միայն 10-ից մեծ թվերը, ապա տպիր այն։",
        data: "data = [5, 12, 8, 20, 3, 15]",
        hint: "Ստեղծիր դատարկ ցուցակ, անցիր թվերի միջով for ցիկլով և օգտագործիր if ու append()։",
        expected: "[12, 20, 15]",
        background: "radial-gradient(circle at 75% 25%, #a64dff99, transparent 35%), linear-gradient(135deg,#29144a,#0a1028)"
    }
];

// PAGE NAVIGATION

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

function startMissions() {
    currentMission = 0;
    score = 0;
    solvedMissions.clear();
    showPage("missionPage");
    showMission();
}

// DISPLAY MISSION

function showMission() {
    const mission = missions[currentMission];

    document.getElementById("missionNumber").textContent =
        `MISSION ${String(currentMission + 1).padStart(2, "0")} / 10`;

    document.getElementById("progressPercent").textContent =
        `${Math.round(currentMission / 10 * 100)}% COMPLETED`;

    document.getElementById("progressFill").style.width =
        `${currentMission / 10 * 100}%`;

    document.getElementById("score").textContent = score;

    document.getElementById("missionTitle").textContent = mission.title;
    document.getElementById("missionCategory").textContent = mission.category;
    document.getElementById("missionStory").textContent = mission.story;
    document.getElementById("missionTask").textContent = mission.task;
    document.getElementById("missionData").textContent = mission.data;

    document.getElementById("missionVisual").style.background =
        `linear-gradient(0deg, #090711 0%, transparent 100%), ${mission.background}`;

    document.getElementById("codeEditor").value = "";
    document.getElementById("output").textContent = "Waiting for your code...";
    document.getElementById("feedback").textContent = "";

    document.getElementById("hintBox").classList.add("hidden");
    document.getElementById("hintBox").textContent = "";

    document.getElementById("nextButton").classList.add("hidden");
    document.getElementById("runButton").disabled = false;

    if (solvedMissions.has(currentMission)) {
        document.getElementById("feedback").textContent =
            "✓ Այս առաքելությունն արդեն ավարտված է։";
        document.getElementById("nextButton").classList.remove("hidden");
    }
}

// PYODIDE INITIALIZATION

async function loadPython() {
    if (pyodideInstance) return pyodideInstance;

    document.getElementById("output").textContent =
        "Loading Python engine... Please wait.";

    pyodideInstance = await loadPyodide();

    return pyodideInstance;
}

// OUTPUT NORMALIZATION

function normalizeOutput(value) {
    return value.trim().replace(/\s+/g, "");
}

// RUN PYTHON CODE

async function runCode() {
    const code = document.getElementById("codeEditor").value;
    const mission = missions[currentMission];

    const outputElement = document.getElementById("output");
    const feedback = document.getElementById("feedback");
    const runButton = document.getElementById("runButton");

    if (!code.trim()) {
        feedback.textContent = "⚠ Նախ գրիր Python կոդը։";
        feedback.style.color = "#ffbd69";
        return;
    }

    runButton.disabled = true;
    feedback.textContent = "";
    outputElement.textContent = "Running Python code...";

    let capturedOutput = "";

    try {
        const pyodide = await loadPython();

        pyodide.setStdout({
            batched: (text) => {
                capturedOutput += text + "\n";
            }
        });

        pyodide.setStderr({
            batched: (text) => {
                capturedOutput += text + "\n";
            }
        });

        await pyodide.runPythonAsync(code);

        const actual = normalizeOutput(capturedOutput);
        const expected = normalizeOutput(mission.expected);

        outputElement.textContent =
            capturedOutput.trim() || "No output. Use print() to display your result.";

        if (actual === expected) {
            if (!solvedMissions.has(currentMission)) {
                solvedMissions.add(currentMission);
                score++;
            }

            document.getElementById("score").textContent = score;

            feedback.textContent =
                "✓ CORRECT! Շատ լավ։ Դու հաջողությամբ ավարտեցիր առաքելությունը։ +1 POINT";
            feedback.style.color = "#65e6a1";

            document.getElementById("nextButton").classList.remove("hidden");

        } else {
            feedback.textContent =
                "✦ Արդյունքը դեռ ճիշտ չէ։ Փորձիր կրկին։ Ստուգիր քո կոդը։";
            feedback.style.color = "#ffbd69";
        }

    } catch (error) {
        outputElement.textContent = String(error);
        feedback.textContent = "⚠ Կոդում սխալ կա։ Ստուգիր և փորձիր նորից։";
        feedback.style.color = "#ff7777";
    }

    runButton.disabled = false;
}

// HINT

function showHint() {
    const hintBox = document.getElementById("hintBox");

    hintBox.textContent = "💡 HINT: " + missions[currentMission].hint;
    hintBox.classList.remove("hidden");
}

// NEXT MISSION

function nextMission() {
    if (!solvedMissions.has(currentMission)) return;

    if (currentMission < missions.length - 1) {
        currentMission++;
        showMission();
    } else {
        showResults();
    }
}

// FINAL RESULTS

function showResults() {
    showPage("resultsPage");

    document.getElementById("finalScore").textContent = score;

    document.getElementById("resultMessage").textContent =
        score === 10
            ? "Incredible! Դու հաջողությամբ ավարտեցիր բոլոր 10 առաքելությունները։"
            : `Դու հավաքեցիր ${score} միավոր 10-ից։ Շնորհավորում ենք քո աշխատանքի համար։`;
}

// INITIALIZATION

showPage("homePage");
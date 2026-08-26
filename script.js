// **നിങ്ങളുടെ ടൈംടേബിൾ ഡാറ്റ** (ചിത്രത്തിൽ നിന്നുള്ളത്)
// ഒരു ലിസ്റ്റ് ഓഫ് ലിസ്റ്റായി (List of Lists) സൂക്ഷിക്കുന്നു
const timetableData = [
    // പീരിയഡ് 1
    ["---", "10D", "---", "---", "---"],
    // പീരിയഡ് 2
    ["9C", "10D", "8A", "9A", "10C"],
    // പീരിയഡ് 3
    ["9A", "---", "9C", "---", "---"],
    // പീരിയഡ് 4
    ["---", "10C", "---", "10A", "10A"],
    // പീരിയഡ് 5
    ["8A", "9A", "10D", "10C", "8A"],
    // പീരിയഡ് 6
    ["10A", "8A", "9A", "9C", "---"],
    // പീരിയഡ് 7
    ["10C", "9C", "10A", "---", "---"]
];

// **പീരിയഡുകളുടെ സമയം** (ഇത് നിങ്ങളുടെ യഥാർത്ഥ സമയം അനുസരിച്ച് മാറ്റുക)
const periodTimes = [
    { start: "09:30", end: "10:20" }, // പീരിയഡ് 1
    { start: "10:20", end: "11:10" }, // പീരിയഡ് 2
    { start: "11:10", end: "12:00" }, // പീരിയഡ് 3
    { start: "12:00", end: "12:50" }, // പീരിയഡ് 4
    { start: "13:40", end: "14:30" }, // പീരിയഡ് 5 (ഉച്ചഭക്ഷണത്തിന് ശേഷം)
    { start: "14:30", end: "15:20" }, // പീരിയഡ് 6
    { start: "15:20", end: "16:10" }  // പീരിയഡ് 7
];

// ടൈംടേബിൾ HTML-ൽ ജനറേറ്റ് ചെയ്യുക
function generateTimetable() {
    const tableBody = document.getElementById('timetable-body');
    tableBody.innerHTML = ''; // മുൻപ് ഉള്ളത് ഒഴിവാക്കുക

    timetableData.forEach((periodData, index) => {
        const periodNumber = index + 1;
        const row = document.createElement('tr');

        // ആദ്യ കോളം (പീരിയഡ് നമ്പർ)
        const numCell = document.createElement('th');
        numCell.textContent = periodNumber;
        row.appendChild(numCell);

        // ദിവസങ്ങൾക്കുള്ള സെല്ലുകൾ
        periodData.forEach(cellData => {
            const cell = document.createElement('td');
            cell.textContent = cellData;
            if (cellData === "---") {
                cell.classList.add('empty');
            }
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });
}

// ലൈവ് പീരിയഡ് കണ്ടെത്തി ഹൈലൈറ്റ് ചെയ്യുക
function updateLivePeriod() {
    const now = new Date();
    // ശനി, ഞായർ ദിവസങ്ങളിൽ ഹൈലൈറ്റ് ചെയ്യേണ്ടതില്ല
    const dayOfWeek = now.getDay(); // 0-Sunday, 1-Monday... 5-Friday, 6-Saturday
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        return; 
    }

    const currentDayColumn = dayOfWeek; // Monday=1, Tuesday=2... Friday=5
    const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

    // മുൻപ് ഉണ്ടായിരുന്ന എല്ലാ ഹൈലൈറ്റുകളും ഒഴിവാക്കുക
    const allCells = document.querySelectorAll('#timetable td');
    allCells.forEach(cell => cell.classList.remove('active-period'));

    // നിലവിലെ സമയത്തിന് അനുയോജ്യമായ പീരിയഡ് കണ്ടെത്തുക
    let currentPeriodIndex = -1;
    for (let i = 0; i < periodTimes.length; i++) {
        if (currentTime >= periodTimes[i].start && currentTime < periodTimes[i].end) {
            currentPeriodIndex = i;
            break;
        }
    }

    // പീരിയഡ് കണ്ടെത്തിയാൽ ഹൈലൈറ്റ് ചെയ്യുക
    if (currentPeriodIndex !== -1) {
        const table = document.getElementById('timetable');
        // പീരിയഡ് ഇൻഡക്സ് 0-ൽ നിന്നാണ് തുടങ്ങുന്നത്, HTML-ൽ വരികൾ 1-ൽ നിന്നും (0-th head).
        const row = table.rows[currentPeriodIndex + 1]; 
        if (row) {
            const cellToHighlight = row.cells[currentDayColumn];
            if (cellToHighlight) {
                cellToHighlight.classList.add('active-period');
            }
        }
    }
}

// തുടക്കത്തിൽ ടൈംടേബിൾ ഉണ്ടാക്കുക
generateTimetable();

// ഓരോ മിനിറ്റിലും 'ലൈവ്' പീരിയഡ് അപ്ഡേറ്റ് ചെയ്യുക
updateLivePeriod(); // ആദ്യം ഒന്നു റൺ ചെയ്യുക
setInterval(updateLivePeriod, 60000); // 60000ms = 1 മിനിറ്റ്

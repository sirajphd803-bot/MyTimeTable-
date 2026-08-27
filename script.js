function updateHighlight() {
    const now = new Date();
    const day = now.getDay(); // 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours * 60 + minutes;

    document.querySelectorAll('.highlight').forEach(el => el.classList.remove('highlight'));

    // തിങ്കൾ മുതൽ വെള്ളി വരെ
    if (day >= 1 && day <= 5) {
        let periodIndex = 0;
        let isBreak = false;
        let breakClass = "";

        // സമയക്രമം (നിങ്ങളുടെ ആവശ്യാനുസരണം സമയം ഇവിടെ മാറ്റാം)
        if (currentTime >= 570 && currentTime < 615) {        // 09:30 AM - 10:15 AM
            periodIndex = 1;
        } else if (currentTime >= 615 && currentTime < 655) { // 10:15 AM - 10:55 AM
            periodIndex = 2;
        } else if (currentTime >= 655 && currentTime < 665) { // 10:55 AM - 11:05 AM (INTERVAL 1)
            isBreak = true; breakClass = "interval-1-row";
        } else if (currentTime >= 665 && currentTime < 705) { // 11:05 AM - 11:45 AM
            periodIndex = 3;
        } else if (currentTime >= 705 && currentTime < 745) { // 11:45 AM - 12:25 PM
            periodIndex = 4;
        } else if (currentTime >= 745 && currentTime < 785) { // 12:25 PM - 01:05 PM (LUNCH BREAK)
            isBreak = true; breakClass = "lunch-row";
        } else if (currentTime >= 785 && currentTime < 825) { // 01:05 PM - 01:45 PM
            periodIndex = 5;
        } else if (currentTime >= 825 && currentTime < 865) { // 01:45 PM - 02:25 PM
            periodIndex = 6;
        } else if (currentTime >= 865 && currentTime < 875) { // 02:25 PM - 02:35 PM (INTERVAL 2)
            isBreak = true; breakClass = "interval-2-row";
        } else if (currentTime >= 875 && currentTime < 915) { // 02:35 PM - 03:15 PM
            periodIndex = 7;
        } else {
            // ടെസ്റ്റിംഗിനായി: സമയത്തിന് പുറത്താണെങ്കിൽ 2-ാം പിരീഡിലെ വ്യാഴാഴ്ച (THU) നിർബന്ധമായി മഞ്ഞയാക്കും
            periodIndex = 2; 
        }

        if (isBreak) {
            const breakRow = document.querySelector('.' + breakClass);
            if (breakRow) breakRow.classList.add('highlight');
        } else if (periodIndex > 0) {
            const row = document.querySelector(`.period-${periodIndex}`);
            if (row) {
                const targetCell = row.querySelectorAll('.cell')[day - 1];
                if (targetCell) targetCell.classList.add('highlight');
            }
        }
    }
}

setInterval(updateHighlight, 1000);
updateHighlight();

const table = document.getElementById("0");
function calc() {
    let a = 0;
    table.innerHTML = "<th>题号</th><th>得分</th>";
    for (let i = 0; i < answers.length; i++) {
        const score = answers[i][document.getElementById(`${i+1}`).value.toUpperCase().replace(/[^A-Z,0-9,.,-,\u4e00-\u9fa5]/g,"")]||0;
        a += score;
        const tr = document.createElement("tr");
        const td1 = document.createElement("td");
        const td2 = document.createElement("td");
        td1.textContent = questions[i];
        td2.textContent = score;
        tr.appendChild(td1);
        tr.appendChild(td2);
        table.appendChild(tr);
    }
    let grade;
    for (let i = 0; i < aList.length; i++) {
        if (a >= aList[i]) {
            grade = gradeList[i];
            break;
        }
    }
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    const td2 = document.createElement("td");
    td1.textContent = `总分`;
    td2.textContent = a;
    tr.appendChild(td1);
    tr.appendChild(td2);
    table.appendChild(tr);
    const trG = document.createElement("tr");
    const td1G = document.createElement("td");
    const td2G = document.createElement("td");
    td1G.textContent = `等级`;
    td2G.textContent = grade;
    trG.appendChild(td1G);
    trG.appendChild(td2G);
    table.appendChild(trG);
    //document.getElementById("x").textContent = `成绩: ${a}`;
    alert(`成绩: ${a}\n等级: ${grade}`);
}

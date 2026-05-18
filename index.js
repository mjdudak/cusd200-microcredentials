const stackTemplate = document.getElementById("stack-template");
const badgeTemplate = document.getElementById("badge-template");

const dpList = document.getElementById("dp-list-container");
const neaList = document.getElementById("nea-list-container");

const reqStudentWork = [];

let cl = '';

async function loadData() {
    try {
        const response = await fetch('./data.json');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        data["dp-stacks"].forEach((val) => {
            const clone = stackTemplate.content.firstElementChild.cloneNode(true);
            const titleSpan = clone.querySelector("h2");
            titleSpan.innerText = `Digital Promise: ${val.stack}`;
            clone.id = val["stack-id"];
            dpList.appendChild(clone);
        });
        data["dp-badges"].forEach((val) => {
            const parent = document.getElementById(val["stack-id"]).getElementsByClassName("stack-container")[0];
            const clone = badgeTemplate.content.firstElementChild.cloneNode(true);
            const link = clone.querySelector("a");
            link.href = val.url;
            link.innerText = val.badge;
            clone.id = val.uid;
            parent.appendChild(clone);
            if (val["student-work"] == "No") {
                clone.classList.add("no-student-work");
                parent.parentNode.classList.add("no-student-work")
                link.innerText = `\uD83C\uDF1E ${link.innerText}`;
            }
            else {
                reqStudentWork.push(clone);
            }
        });
        data["nea-stacks"].forEach((val) => {
            const clone = stackTemplate.content.firstElementChild.cloneNode(true);
            const titleSpan = clone.querySelector("h2");
            titleSpan.innerText = `NEA : ${val.stack}`;
            clone.id = val["stack-id"];
            neaList.appendChild(clone);
        });
        data["nea-badges"].forEach((val) => {
            const parent = document.getElementById(val["stack-id"]).getElementsByClassName("stack-container")[0];
            const clone = badgeTemplate.content.firstElementChild.cloneNode(true);
            const link = clone.querySelector("a");
            link.href = val.url;
            link.innerText = val.badge;
            clone.id = val.uid;
            parent.appendChild(clone);
            if (val["student-work"] == "No") {
                clone.classList.add("no-student-work");
                parent.parentNode.classList.add("no-student-work")
                link.innerText = `\uD83C\uDF1E ${link.innerText}`;
            }
            else {
                reqStudentWork.push(clone);
            }
        })
    } catch (error) {
        console.error('Error fetching JSON:', error);
    }
}
loadData();

const stacks = document.getElementsByClassName("stack");

const checkboxDP = document.getElementById("id_show-dp");

function toggleDP(e) {
    dpList.hidden = !dpList.hidden;
}

checkboxDP.addEventListener("input", toggleDP);

const checkboxNEA = document.getElementById("id_show-nea");

function toggleNEA(e) {
    neaList.hidden = !neaList.hidden;
}

checkboxNEA.addEventListener("input", toggleNEA);

const checkboxStudentWork = document.getElementById("id_show-no-student-work");

function toggleStudentWork(e) {
    reqStudentWork.forEach((d) => d.hidden = e.target.checked);
    [...stacks].forEach((s) => {
        if (!(s.classList.contains("no-student-work"))) {
            s.hidden = e.target.checked;
        }
    });
}

checkboxStudentWork.addEventListener("input", toggleStudentWork);







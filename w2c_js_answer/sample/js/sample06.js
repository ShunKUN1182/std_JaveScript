for (let i = 0; i < 50; i++) {
    console.log(i);
}

const wrap = document.querySelector("#wrap");
const teachers = ["瀧本", "桃井", "田中", "坂倉", "宮崎", "武田"];

console.log(teachers[1]);

for (let i = 0; i < teachers.length; i++) {
    wrap.innerHTML += `<li>${teachers[i]}</li>`;
}

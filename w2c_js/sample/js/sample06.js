for (let i = 0; i < 50; i++) {
    console.log(i);
}

const teachers = ["瀧本", "桃井", "田中", "坂倉", "宮崎", "武田"];
const wrap = document.querySelector("#wrap");

console.log(teachers[4]);

for (let i = 0; i < teachers.length; i++) {
    wrap.innerHTML += `<li>${teachers[i]}</li>`;
}

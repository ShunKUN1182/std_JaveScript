const sushiNames = ["まぐろ", "サーモン", "えび", "たまご", "いくら", "あなご"];

const sushiList = document.querySelector("#sushiList");

for (let i = 0; i < sushiNames.length; i++) {
    sushiList.innerHTML += `<li>${sushiNames[i]}</li>`;
}

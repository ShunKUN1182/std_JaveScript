const btns = document.querySelectorAll(".btn");
const body = document.querySelector("body");

btns.forEach((e) => {
    e.addEventListener("click", () => {
        console.log(e.textContent);
        if (e.textContent == "赤") {
            body.style.backgroundColor = "#f00";
        }
        if (e.textContent == "緑") {
            body.style.backgroundColor = "#0f0";
        }
        if (e.textContent == "青") {
            body.style.backgroundColor = "#00f";
        }
    });
});

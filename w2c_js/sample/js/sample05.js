const btns = document.querySelectorAll(".btn");
const body = document.querySelector("body");

console.log(btns);

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        console.log(btn.textContent);
        if (btn.textContent == "赤") {
            body.style.backgroundColor = "#f00";
        }
    });
});

document.querySelector("body").style.backgroundColor = "tomato";

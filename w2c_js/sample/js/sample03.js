const btn = document.querySelector("#btn");
const msg = "Hello World";
let count = 0;

btn.addEventListener("click", () => {
    console.log(msg);
    count++;
    console.log(count);
});

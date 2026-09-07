let score = prompt("テストの点数は？");
console.log(score);

if (score == 100) {
    console.log("天才！");
} else if (score >= 90) {
    console.log("よくやった");
} else if (score >= 70) {
    console.log("いいかんじ");
} else if (score <= 30) {
    console.log("補修確定");
} else {
    console.log("頑張ろう");
}

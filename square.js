function square(a, b, c) {
    let D = b * b - 4 * a * c;

    if (D < 0) {
        return "Корней нет";
    }

    if (D == 0) {
        return "Один корень: " + (-b / (2 * a));
    }

    let x1 = (-b + Math.sqrt(D)) / (2 * a);
    let x2 = (-b - Math.sqrt(D)) / (2 * a);

    return "Два корня: " + x1 + " и " + x2;
}

document.getElementById("equationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    let c = Number(document.getElementById("c").value);

    document.getElementById("result").innerHTML = square(a, b, c);
});
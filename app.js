let setCounter = 0;

let counter = document.querySelector("h1");
let add = document.querySelector("#add");
let sub = document.querySelector("#sub");
let res = document.querySelector("#res");

function UpdateCounter() {
    if (setCounter > 0) {
        counter.style.color = "green";
    }
    else if (setCounter < 0) {
        counter.style.color = "red";
    } else {
        counter.style.color = "black";
    }
}

add.addEventListener("click", function () {
    counter.innerHTML = setCounter++;
    UpdateCounter();
});

sub.addEventListener("click", function () {
    counter.innerHTML = setCounter--;
    UpdateCounter();
});

res.addEventListener("click", function () {
    counter.innerHTML = setCounter = 0;
    UpdateCounter();
});

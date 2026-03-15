const flags = document.getElementById("conts");
const leftArrow = document.querySelector(".leftarrow");
const rightArrow = document.querySelector(".rightarrow");
let scroll = 500;

leftArrow.addEventListener("click", () => {
    flags.scrollLeft -= scroll;
});

rightArrow.addEventListener("click", () => {
    flags.scrollLeft += scroll;
});


const search = () => {
    const input = document.getElementById("input").value.toUpperCase();
    const cont = document.querySelectorAll(".cont");

    cont.forEach((cont) => {
        const text = cont.querySelector(".text3").textContent.toUpperCase();
        if(text.indexOf(input) > -1) {
            cont.style.display = "";
        } else {
            cont.style.display = "none";
        }
    });
}

const mode = document.querySelector(".img2");
mode.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")) {
        mode.src = "./moon.png";
    } else {
        mode.src = "./sun.png";
    }
});








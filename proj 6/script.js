const glasses = document.querySelectorAll(".glass");
const water = document.getElementById("water");
const percentage = document.getElementById("percentage");
const remaining = document.getElementById("remaining");

const totalGlasses = 8; // 8 × 250ml = 2 liters

glasses.forEach((glass, index) => {
    glass.addEventListener("click", () => highlightGlasses(index));
});

function highlightGlasses(index) {
    if (
        glasses[index].classList.contains("active") &&
        !glasses[index].nextElementSibling?.classList.contains("active")
    ) {
        index--;
    }

    glasses.forEach((glass, i) => {
        if (i <= index) {
            glass.classList.add("active");
        } else {
            glass.classList.remove("active");
        }
    });

    updateBottle();
}

function updateBottle() {
    const filled = document.querySelectorAll(".glass.active").length;
    const percent = (filled / totalGlasses) * 100;

    water.style.height = percent + "%";
    percentage.textContent = percent + "%";

    if (filled === totalGlasses) {
        remaining.style.display = "none";
    } else {
        remaining.style.display = "block";
        remaining.textContent = `${2 - (filled * 0.25)}L Remaining`;
    }
}

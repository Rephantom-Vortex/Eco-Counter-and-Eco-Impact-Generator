let counter_txt = document.getElementById("counter");
let minus_btn = document.getElementById("decrease");
let plus_btn = document.getElementById("increase");
let reset_btn = document.getElementById("reset");

let goalInput = document.getElementById("goalInput");
let form = document.querySelector('form');
let submitBtn = document.getElementById('submitBtn');
let progressBar = document.getElementById('progress-bar');

let counter = 0;
let goal = 0;

function updateCounter() {
    counter_txt.textContent = counter;
    if (counter < 0) {
        counter_txt.style.color = "#e57f7f";
    } else if (counter > 0) {
        counter_txt.style.color = "#7cd286";
    } else {
        counter_txt.style.color = "white";
    }
    updateProgressBar();
}

function updateProgressBar() {
    if (goal <= 0) {
        progressBar.style.width = "0%";
        return;
    }
    let percentage = (counter / goal) * 100;
    percentage = Math.max(0, Math.min(percentage, 100));
    progressBar.style.width = percentage + "%";
}

minus_btn.addEventListener("click", () => {
    counter--;
    updateCounter();
});

plus_btn.addEventListener("click", () => {
    counter++;
    updateCounter();
});

reset_btn.addEventListener("click", () => {
    counter = 0;
    updateCounter();
})

submitBtn.addEventListener('click', () => {
    const goalValue = goalInput.value;
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const goalValue = Number(goalInput.value);
    if (goalValue <= 0) {
        alert("Please enter a goal greater than 0.");
        return;
    }
    goal = goalValue;
    updateProgressBar();
});






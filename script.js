const jokeEl = document.getElementById("joke");
const btn = document.getElementById("next-btn");
const counterEl = document.getElementById("counter");

let lastIndex = -1;
let count = 0;

function nextJoke() {
  let index;
  do {
    index = Math.floor(Math.random() * JOKES.length);
  } while (index === lastIndex && JOKES.length > 1);
  lastIndex = index;

  jokeEl.classList.remove("pop");
  void jokeEl.offsetWidth;
  jokeEl.textContent = JOKES[index];
  jokeEl.classList.add("pop");

  count++;
  counterEl.textContent = `${count} joke${count === 1 ? "" : "s"} dropped`;
}

btn.addEventListener("click", nextJoke);

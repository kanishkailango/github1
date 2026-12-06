let count = 0;

const countDisplay = document.querySelector("#count");

document.querySelector("#increase").addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
});
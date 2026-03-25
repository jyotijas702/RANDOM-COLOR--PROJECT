const h1 = document.querySelector("#h1");
const button = document.querySelector("#btn");
button.addEventListener("click", () => {
  const newColor = randomColors();
  h1.innerText = newColor;
  document.body.style.backgroundColor = newColor;
});

const randomColors = () => {
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);

  return `rgb(${red}, ${green}, ${blue})`;
};

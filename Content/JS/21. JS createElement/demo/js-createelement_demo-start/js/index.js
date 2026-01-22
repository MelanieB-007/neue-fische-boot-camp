console.clear();

const form = document.querySelector('[data-js="card-form"]');
const textInput = document.querySelector('[data-js="text-input"]');
const cardContainer = document.querySelector('[data-js="card-container"]');

console.dir(document);
// const li = document.createElement("li");
// li.textContent = "Hallo Frank";
// li.classList.add("card");
// cardContainer.append(li);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = textInput.value;
  const li = document.createElement("li");
  li.textContent = text;
  li.classList.add("card");
  //   li.innerHTML = `
  // <h2>Card</h2>
  // <p>${text}</p>
  // `;
  cardContainer.append(li);
  //   document.body.innerHTML="";
});

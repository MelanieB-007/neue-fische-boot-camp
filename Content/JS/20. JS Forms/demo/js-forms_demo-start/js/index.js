console.clear();

const form = document.querySelector('[data-js="form"]');
const messageInput = document.querySelector('[data-js="personal-message"]');
const charactersElement = document.querySelector(
  '[data-js="remaining-characters"]'
);
charactersElement.textContent=messageInput.maxLength;
console.log(messageInput.maxLength);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(event);
  console.log(event.target);
  console.log(form);
  console.log(event.target.elements);
  console.log(event.target.elements.firstName);
  console.log(event.target.elements.firstName.value);
  console.log(event.target.elements.lastName.value);
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  console.log("data: ", data);
  event.target.reset();
  event.target.elements.firstName.focus();
});

messageInput.addEventListener("input", (event) => {
  console.log(event.target.value);
  const max = 150;
  charactersElement.textContent = max - event.target.value.length;
});

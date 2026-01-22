console.clear();

function handleLikeButtonClick(event) {
  const buttonElement = event.target;
  buttonElement.classList.toggle("post__button--liked");
}

const likeButton = document.querySelector('[data-js="like-button"]');
likeButton.addEventListener("click", handleLikeButtonClick);

// Exercise:
// Use document.createElement() and append another social media post to the body.

const article = document.createElement("article");
document.body.append(article);

const paragraph = document.createElement("p");
paragraph.textContent = "Test";
article.append(paragraph);

const footer = document.createElement("footer");
const span = document.createElement("span");
span.textContent = "username2";
footer.append(span);
const button = document.createElement("button");

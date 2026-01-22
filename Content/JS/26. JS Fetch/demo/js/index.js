// Import Functions & Modules
import { JokeSection } from "../components/JokeSection/JokeSection.js";
import { Joke } from "../components/Joke/Joke.js";
// Declare root Element
const root = document.body;

// Assemble DOM for joke section
const jokeSection = JokeSection();
root.append(jokeSection);

function renderJoke(joke) {
  // Clear the joke section
  jokeSection.innerHTML = "";

  // Create a new joke DOM element and append it to joke section
  const newJoke = Joke(joke);

  jokeSection.append(newJoke);
}

// Aufgabe: Frage einen bad joke von der API an und packe ihn in renderJoke.

async function getJokeData() {
  console.clear();

  const response = await fetch("https://example-apis.vercel.app");
  const data = await response.text();

  console.log(data);

  renderJoke(data.joke);
}

getJokeData();

import { authors } from "./utils/authors.js";
import Header from "./components/Header/Header.js";
import { Card } from "./components/Card/Card.js";
/** Get root element */

const root = document.querySelector("#root");

const header = Header();
root.append(header);
// const header2 = Header();
// root.append(header2);

/** Main: Author Cards */

authors.forEach((author) => {
  const card = Card(author);
  root.append(card);
});

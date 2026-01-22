import {Element} from "./components/Element.js"


const root = document.getElementById("root");

const circle = Element("circle");

const square = Element("square");

const pentagon = Element("pentagon");


root.append(circle, square, pentagon);


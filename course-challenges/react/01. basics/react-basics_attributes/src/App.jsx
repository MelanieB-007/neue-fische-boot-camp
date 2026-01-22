import "./styles.css";

export default function App() {
  return createArticle();
}

function createArticle(){
  return <article className="article">
    <h2 className="article__titel">new Article</h2>
    <label htmlFor="1">First label</label>
    <input id="1" type="text"/>
    <a className="article__link" href="https://reactjs.de/">wiki</a>
  </article>
}

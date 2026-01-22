import React from "react";
import "./styles.css";

export default function App() {
  return (
    <main>
      <Button className="button" type="button">
          Button 1
      </Button>
      <Button className="button" type="button">
          Button 2
      </Button>
      <Button className="button" type="button">
          Button 3
      </Button>
      <Button className="button" type="button">
          Button 4
      </Button>
    </main>
  );
}

function Button({className, type, children}) {
  return (
    <button className={className} type={type}>
        {children}
    </button>
  );
}

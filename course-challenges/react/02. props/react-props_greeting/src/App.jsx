export default function App() {
  return (
  <div>
    <Greeting name="Klaus"/>
    <Greeting name="Frank"/>
  </div>);

}

function Greeting({name}){
  return <h1>Hello, {isCoach(name) ? "Coach" : name}</h1>
}


const coaches = ["Klaus", "Felix", "Roland"];

function isCoach(name) {
  return coaches.includes(name);
}

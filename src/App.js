
import "./App.css";
import Counter from "./components/Counter";
import UserProfile from "./components/UserProfile";

function App() {
  const user = { name: "A" }; // age missing (bug)

  return (
    <div className="app">
      <h1>Debug Demo</h1>
      <Counter start={0} />
      <UserProfile user={user} />
    </div>
  );
}

export default App;

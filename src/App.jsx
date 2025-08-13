import "./App.css";
import { useState } from "react";

function App() {
  const [state, setState] = useState("Greeting Message");
  const [newGreeting,setNewGreeting] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if(newGreeting.trim() !== ""){
      setState(newGreeting);
      setNewGreeting("");
    }
  }
  return (
    <div className="App">
      <div className="greeting-container">{state}</div>
      <form>
        <div className="input-container">
          <label htmlFor="greeting-message">New Greeting Message</label>
          <input
            id="greeting-message"
            type="text"
            value={newGreeting}
            onChange={(event) => {
              setNewGreeting(event.target.value);
            }} />
        </div>

        <div className="buttons">
          <button onClick={handleSubmit}>Update text</button>
        </div>
      </form>
    </div>
  );
}

export default App;

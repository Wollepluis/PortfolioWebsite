import Button from "./components/Button";

function App() {
    return (
        <div>
            <h1>My Portfolio</h1>
            <Button text="Click me!" onClick={() => alert("Hello!")} />
        </div>
    );
}

export default App;

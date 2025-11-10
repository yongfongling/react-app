import Button from "./components/Button";

function App() {
  return (
    <div>
      <Button color="danger" onClick={() => console.log("Clicked")}>
        Press ME!!!
      </Button>
    </div>
  );
}

export default App;

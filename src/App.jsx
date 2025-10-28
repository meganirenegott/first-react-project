import './App.css'

function App() {
  const userName = "Megan";
  function greet() {
    return 'Greetings, today was fun!'
  }
  return (
    <>
      <h1>My first React App</h1>
      <div>
        <h3>Hello, {userName}</h3>
        <p>The sum of 2 and 2 is: {2 + 2} </p>
        <p>Message from me: {greet()}</p>
        <p> I can even combine {userName} and my lucky number is {2 +2}</p>
      </div>
    </>
  )
}

export default App

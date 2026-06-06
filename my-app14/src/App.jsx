import "./App.css";

function App() {
  return (
    <>
      <div className="form-container">
        <h2>Login</h2>
        <form id="loginForm">
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input type="text" id="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" required />
          </div>
          <div className="form-group">
            <input
              type="button"
              value="Login"
              onClick={() => console.log("Hello Everyone")}
            />
          </div>
        </form>
        <div className="message" id="message" />
      </div>
    </>
  );
}

export default App;

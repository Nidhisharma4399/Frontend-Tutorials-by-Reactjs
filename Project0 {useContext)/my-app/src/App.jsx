import { useState, createContext } from "react";
import "./App.css";
import App2 from "./App2";

// Create Context
export const UserContext = createContext();
export default function App() {
  const [user, setUser]= useState("Nidhi");
  return (
    <>
    <UserContext.Provider value ={user}>
      <h1>Hello {user}</h1>
      <App2 />
    </UserContext.Provider>
     
    </>
  )
}



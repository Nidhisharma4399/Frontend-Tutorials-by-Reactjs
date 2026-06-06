import React from 'react'
import { useContext } from 'react';
import { UserContext } from './App';


export default function App3() {
    const user = useContext(UserContext);
  return (
    <>
    <h1>App3</h1>
    <h2>Hello {user} again!</h2>
    
    </>
  )
}

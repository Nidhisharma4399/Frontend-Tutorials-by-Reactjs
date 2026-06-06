import React from 'react'
import B from './B'

export default function A(prop) {
  return (
    <>
    <div>
      <h1>Hello B,{prop.myname} </h1>
      <B myname2={prop.myname}/> 
    </div>
    </>
  )
}

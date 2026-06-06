import React from 'react'
import D from './D'


export default function C(prop) {
  return (
    <>
    <div>
      <h1>Hello D ,{prop.myname3} </h1>
      <D myname4={prop.myname3} />
    </div>
    </>
  )
}


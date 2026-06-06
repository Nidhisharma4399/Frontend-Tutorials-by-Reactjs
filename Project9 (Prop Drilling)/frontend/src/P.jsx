import React from 'react'
import Q from './Q'

export default function P(prop) {
  return (
    <>
    <div>
      <h1>Hello Q ,{prop.myname16} </h1>
      <Q myname17={prop.myname16} />
    </div>
    </>
  )
}


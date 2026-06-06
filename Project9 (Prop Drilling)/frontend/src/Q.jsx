import React from 'react'
import R from './R'

export default function Q(prop) {
  return (
    <>
    <div>
      <h1>Hello R ,{prop.myname17} </h1>
      <R myname18={prop.myname17} />
    </div>
    </>
  )
}

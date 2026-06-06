import React from 'react'
import I from './I'

export default function H(prop) {
  return (
    <>
    <div>
      <h1>Hello I ,{prop.myname8} </h1>
      <I myname9={prop.myname8} />
    </div>
    </>
  )
}

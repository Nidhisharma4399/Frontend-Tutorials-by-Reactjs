import React from 'react'
import P from './P'

export default function O(prop) {
  return (
    <>
    <div>
      <h1>Hello P ,{prop.myname15} </h1>
      <P myname16={prop.myname15} />
    </div>
    </>
  )
}

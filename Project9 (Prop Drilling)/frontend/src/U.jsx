import React from 'react'
import V from './V'

export default function U(prop) {
  return (
    <>
    <div>
      <h1>Hello V ,{prop.myname20} </h1>
      <V myname21={prop.myname20} />
    </div>
    </>
  )
}

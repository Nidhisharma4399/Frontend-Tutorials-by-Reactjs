import React from 'react'
import M from './M'

export default function L(prop) {
  return (
    <>
    <div>
      <h1>Hello M ,{prop.myname12} </h1>
      <M myname13={prop.myname12} />
    </div>
    </>
  )
}

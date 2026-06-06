import React from 'react'
import H from './H'

export default function B(prop) {
  return (
    <>
    <div>
      <h1>Hello H ,{prop.myname7} </h1>
      <H myname8={prop.myname7} />
    </div>
    </>
  )
}

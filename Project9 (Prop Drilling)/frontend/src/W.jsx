import React from 'react'
import X from './X'

export default function W(prop) {
  return (
    <>
    <div>
      <h1>Hello X ,{prop.myname22} </h1>
      <X myname23={prop.myname22} />
    </div>
    </>
  )
}

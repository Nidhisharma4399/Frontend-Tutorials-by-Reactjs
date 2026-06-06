import React from 'react'
import E from './E'

export default function D(prop) {
  return (
    <>
    <div>
      <h1>Hello E ,{prop.myname4} </h1>
      <E myname5={prop.myname4} />
    </div>
    </>
  )
}

import React from 'react'
import C from './C'

export default function B(prop) {
  return (
    <>
    <div>
      <h1>Hello C ,{prop.myname2} </h1>
      <C myname3={prop.myname2} />
    </div>
    </>
  )
}

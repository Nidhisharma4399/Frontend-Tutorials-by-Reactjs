import React from 'react'
import W from './W'

export default function V(prop) {
  return (
    <>
    <div>
      <h1>Hello W ,{prop.myname21} </h1>
      <W myname22={prop.myname21} />
    </div>
    </>
  )
}

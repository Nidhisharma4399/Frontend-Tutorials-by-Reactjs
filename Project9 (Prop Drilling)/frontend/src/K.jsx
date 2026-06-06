import React from 'react'
import L from './L'

export default function K(prop) {
  return (
    <>
    <div>
      <h1>Hello L ,{prop.myname11} </h1>
      <L myname12={prop.myname11} />
    </div>
    </>
  )
}


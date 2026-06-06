import React from 'react'
import G from './G'

export default function F(prop) {
  return (
    <>
    <div>
      <h1>Hello G ,{prop.myname6} </h1>
      <G myname7={prop.myname6} />
    </div>
    </>
  )
}


import React from 'react'
import F from './F'

export default function E(prop) {
  return (
    <>
    <div>
      <h1>Hello E ,{prop.myname5} </h1>
      <F myname6={prop.myname5} />
    </div>
    </>
  )
}

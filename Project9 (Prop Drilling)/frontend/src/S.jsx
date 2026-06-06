import React from 'react'
import T from './T'

export default function S(prop) {
  return (
    <>
    <div>
      <h1>Hello T ,{prop.mynamee}</h1>
      <T myname19={prop.mynamee} />
    </div>
    </>
  )
}

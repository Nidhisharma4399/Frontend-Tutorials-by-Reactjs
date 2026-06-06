import React from 'react'
import Y from './Y'

export default function X(prop) {
  return (
    <>
    <div>
      <h1>Hello Y ,{prop.myname23} </h1>
      <Y myname24={prop.myname23} />
    </div>
    </>
  )
}

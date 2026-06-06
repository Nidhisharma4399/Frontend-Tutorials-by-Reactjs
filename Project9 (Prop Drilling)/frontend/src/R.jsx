import React from 'react'
import S from './S'

export default function R(prop) {
  return (
    <>
    <div>
      <h1>Hello S ,{prop.myname18} </h1>
      <S mynamee={prop.myname18} />
    </div>
    </>
  )
}

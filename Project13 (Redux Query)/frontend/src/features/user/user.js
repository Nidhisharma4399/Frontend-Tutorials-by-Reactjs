import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setUserName } from './userSlice'

export function Counter() {
  const userName = useSelector(state => state.user.value)
  const dispatch = useDispatch()

  return (
    <>
      <h1>Current User: {userName}</h1>
      <button onClick={() => dispatch(setUserName("Nidhi"))}>
        Set User to Nidhi
      </button>
    </>
  )
}

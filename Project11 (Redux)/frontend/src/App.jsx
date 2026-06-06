import { useSelector, useDispatch } from 'react-redux'
import { changeName } from './features/userSlice'

export default function User() {
  const name = useSelector(state => state.user.value)
  const dispatch = useDispatch()

  return (
    <div>
      <h2>Hello {name}</h2>
      <button onClick={() => dispatch(changeName("Khushi"))}>
        Change to Khushi
      </button>
      <button onClick={() => dispatch(changeName("Nidhi"))}>
        Change to Nidhi
      </button>
    </div>
  )
}

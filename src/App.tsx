
// b1 xay dung giao dien
// b2 xay dung store
  // b2.1 xay dung state (kdl + gtri khoi tao)
  // b2.2 xay dung slice (state , action, reducer => createSlice)
  // b2.3 Xay dung store (configureStore)
// b3 lay du lieu trong store ( useSelector)

import Counter from './features/counter/Counter'
import Language from './features/Language/Language'
import ListFavorites from './features/ListFavorites/ListFavorites'
import Mode from './features/Mode/Mode'
import Navbar from './features/Navbar/Navbar'
import RandomNumber from './features/RandomNumber/RandomNumber'
import Theme from './features/Theme/Theme'
export default function App() {
  return (
    <div>
      <Counter/>
      <hr />
      <RandomNumber/>
      <hr />
      <Theme/>
      <hr />
      <Mode/>
      <hr />
      <Navbar/>
      <hr />
      <Language/>
      <hr />
      <ListFavorites/>
    </div>
  )
}

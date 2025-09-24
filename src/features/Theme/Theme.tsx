import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../store/store"
import { changeTheme } from "./ThemeSlice"

export default function Theme() {
    const theme= useSelector((state: RootState)=>state.theme.value)
    const backgroundColor= theme? 'white': 'black'
    const color=theme? 'black': 'white'
    //console.log(theme)
    const dispatch= useDispatch()
  return (
    <div style={{width:"100%", height:200,backgroundColor}}>
      <h2 style={{color}}>Bai 3</h2>
      <button style={{color,backgroundColor}} onClick={()=>{

        dispatch(changeTheme())
      }}>Light</button>
    </div>
  )
}

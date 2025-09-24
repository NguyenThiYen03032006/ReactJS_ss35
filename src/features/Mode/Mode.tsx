import { useDispatch, useSelector } from "react-redux"
import { changeMode } from "./ModeSlice"
import type { RootState } from "../../store/store"
export default function Mode() {
    const listMode: number[]=[1,2,3,4]
    const dispatch= useDispatch()
    const flexDirection=useSelector((state:RootState)=>state.mode.value)
  return (
    <div>
      <h2>Bai 4</h2>
      <button onClick={()=>{
        dispatch(changeMode())
      }}>Thay doi</button>
      <div style={{display:'flex', gap:10, flexDirection}}>
        {listMode.map((num,index)=>{
            return(
                <div key={index} style={{backgroundColor:'red', textAlign:'center', padding:'0px 20px'}}>{num}</div>
            )
        })}
      </div>
    </div>
  )
}

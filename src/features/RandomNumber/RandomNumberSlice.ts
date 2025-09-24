import { createSlice } from "@reduxjs/toolkit"


// xay dung state
interface RandomNumberState{
    value: number[]
}
// gia tri khoi tao cua state
const initialState: RandomNumberState={
    value:[]
}

// xay dung slice
const RandomNumberSlice= createSlice({
    name:'randomNumber',
    initialState,
    reducers:{
        addRandomNumer:(state,action:{payload: number})=>{state.value.push(action.payload)}
    }
})

export const {addRandomNumer} =RandomNumberSlice.actions
export default RandomNumberSlice.reducer
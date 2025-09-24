import { createSlice } from "@reduxjs/toolkit"

// xay dung state
interface CounterState{
    value: number
}

const initialState:CounterState={
    value:0
}

// xay dung slice 
const counterSlice=createSlice({
    name:'counter',
    initialState, // vi trung la initialState nen ko can gan ( initialState:initState)
    reducers:{// tao action
        increment:(state)=>{state.value+=1}, // ham tao action
        decrement:(state)=>{state.value-=1},
        incrementByValue:(state,action:{payload:number})=>{state.value+=action.payload},
        reset:(state)=>{state.value=0}
    }
})

export const {increment,decrement,incrementByValue, reset} = counterSlice.actions
export default counterSlice.reducer
import { createSlice } from "@reduxjs/toolkit"

interface ModeState{
    value: 'column' | 'row'
}

const initialState:ModeState={
    value:'column' 
}

const ModeSlice= createSlice({
    name: 'mode',
    initialState,
    reducers:{
        changeMode:(state)=>{state.value= state.value==='column'? 'row': 'column'}
    }
})

export const {changeMode}= ModeSlice.actions
export default ModeSlice.reducer
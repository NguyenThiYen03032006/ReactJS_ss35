import { createSlice } from "@reduxjs/toolkit"

interface NavbarState{
    value: boolean
}
 const initialState:NavbarState={
    value: true
 }

 const NavbarSlice= createSlice({
    name:'navbar',
    initialState,
    reducers:{
        change:(state)=>{state.value= !state.value}
    }
 })
 export const {change}= NavbarSlice.actions
 export default NavbarSlice.reducer
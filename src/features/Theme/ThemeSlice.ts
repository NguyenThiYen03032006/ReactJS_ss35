import { createSlice } from "@reduxjs/toolkit"

// xay dung state
interface ThemeState{
    value: boolean
}
 const initialState: ThemeState={
    value:true
 }

 const ThemeSilce= createSlice({
    name: 'theme',
    initialState,
    reducers:{
        changeTheme:(state)=>{state.value= !state.value}
    }
 })

 export const {changeTheme}= ThemeSilce.actions
 export default ThemeSilce.reducer
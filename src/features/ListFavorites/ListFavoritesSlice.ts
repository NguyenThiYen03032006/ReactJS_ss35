import { createSlice } from "@reduxjs/toolkit";

interface ListItem {
    id:number;
    name: string;
    favor: 'red'|'black';
}

const initialState: ListItem[] = [
    {
        id:1,
        name: 'Nguyen Van A',
        favor: 'red'
    },{
        id:2,
        name:' Nguyen Van B',
        favor:'black'
    },{
        id:3,
        name: 'Nguyen Van C',
        favor: 'red'
    },{
        id:4,
        name:' Nguyen Van D',
        favor:"red"
    }
];

const ListFavoriteSlice= createSlice({
    name: 'favor',
    initialState,
    reducers:{
        updateById:(state, actions: {payload:number})=>{
            const item= state.find((i)=>i.id==actions.payload)
            if(item){
                item.favor=item.favor == 'red'? 'black':'red'
            }
        }
    }
    
})
export const {updateById} = ListFavoriteSlice.actions
export default ListFavoriteSlice.reducer
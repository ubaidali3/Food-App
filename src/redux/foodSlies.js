import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'





const initialState = {
food:[],
loading:false,
error:null,
fullfiller:false
}

export const fetchFood=createAsyncThunk(
    'food/fetchFood',
    
   async ()=>{
        let response=await fetch('https://dummyjson.com/recipes')
        let data=await response.json()
       
        return data.recipes
    }
)
export const foodislice = createSlice({
  name: 'food',
  initialState,
  reducers: {
    showloader:(state)=>{
        state.loading=true
    },
    hideloader:(state)=>{
        state.loading=false

    }
  },
  extraReducers:(addBuilder)=>{
    addBuilder.addCase(fetchFood.fulfilled,(state,action)=>{
        state.food=action.payload,
        state.loading=false,
        state.error=null,
        state.fullfiller=true
    })
    addBuilder.addCase(fetchFood.pending,(state,action)=>{
        state.loading=true;
        state.fullfiller=false
        state.error=null
    })
    addBuilder.addCase(fetchFood.rejected,(state,action)=>{
        state.loading=false;
        state.fullfiller=false
        state.error=true
    })
  }
 
})

// Action creators are generated for each case reducer function
export const {showloader,hideloader} = foodislice.actions

export default foodislice.reducer
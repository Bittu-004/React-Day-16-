import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const FetchData = createAsyncThunk(
    // Action: type: Payload:
    // {type: "Coin/fetch" , payload: data} ---> Ye object as a dispatch jata h
    'Coin/fetch',     

        // 'Coin/fetch', ---> this is type of action

    // async function takes two arguments
    // args ---> jab func call hoga or usme value daloge wo value args me aayegi
    async (args, thunkAPI)=>{

        try{
            const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`)
            const data = await response.json();
            return data;
            // jo data return ho rha h wo payload ke andar jata hh
        }
        catch(error){
            return rejectWithValue(error.message)
        }
    }
)

// We have to blank reducers:{} because we are doing async func thats why we need extraReducers

// Now create Slice
const slicer1 = createSlice({

    name: 'slice1',
    initialState: {data:[], loading: false, error: null},
    reducers:{},
    extraReducers: (builder)=>{
        builder
        .addCase(FetchData.pending, (state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(FetchData.fulfilled, (state, action)=>{
            state.data = action.payload;
            action.loading = false;
        })
        .addCase(FetchData.rejected, (state, action)=>{
            state.error = action.payload;
            action.loading = false;
        })
    }
})

export default slicer1.reducer;
export {FetchData};
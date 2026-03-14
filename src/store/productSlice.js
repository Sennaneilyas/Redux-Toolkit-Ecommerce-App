import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=12");
            if (!response.ok) throw new Error("Failed to fetch");

            const data = await response.json();

            return data.map(item => ({
                id: item.id,
                name: item.title.slice(0, 50),
                price: Number((Math.random() * 90 + 10).toFixed(2)),
                image: item.thumbnailUrl,
                description: "Great product!"
            }));
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const productsSlice = createSlice({
    name: "products",
    initialState: {
        productsList: [],
        loading: false,
        error: null
    },

    reducers: {
        addProduct: (state, action) => {
            state.productsList = [...state.productsList, { ...action.payload, id: state.productsList.length + 1 }]
        },
        removeProduct: (state, action) => {
            state.productsList = state.productsList.filter(
                item => item.id !== action.payload
            );
        }
    },

    extraReducers: builder => {
        builder
            .addCase(fetchProducts.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.productsList = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.productsList = [];
            });
    }
});

export const { addProduct, removeProduct } = productsSlice.actions;
export default productsSlice.reducer;

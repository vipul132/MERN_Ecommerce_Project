import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Get all products
export const getProduct = createAsyncThunk(
    'product/getProduct',
    async ({ keyword, page=1, category }, { rejectWithValue }) => {
        try {
            let link='/api/v1/products?page='+page;
            if(category){
                link = link + `&category=${category}`
            }
            if(keyword){
                link = link + `&keyword=${keyword}`
            }
            // const link = keyword ? `/api/v1/products?keyword=${encodeURIComponent(keyword)}&page=${page}` : `/api/v1/products?page=${page}`;
            const { data } = await axios.get(link);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'An error occurred');
        }
    }
);

// Get product details by ID
export const getProductDetails = createAsyncThunk(
    'product/getProductDetails',
    async (id, { rejectWithValue }) => {
        try {
            const { data } = await axios.get(`/api/v1/product/${id}`);
            return data.product;
        } catch (error) {
            return rejectWithValue(error.response?.data || 'An error occurred');
        }
    }
);

const productSlice = createSlice({
    name: 'product',
    initialState: {
        products: [],
        productCount: 0,
        loading: false,
        error: null,
        product:null,
        resultPerPage:0,
        totalPages:0
    },
    reducers: {
        removeError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Get All Products
            .addCase(getProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload.products;
                state.productCount = action.payload.productCount;
                state.totalPages = action.payload.totalPages;
                state.resultPerPage = action.payload.resultPerPage;
                state.error = null;
            })
            .addCase(getProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Failed to fetch products.';
                state.products=[];
            })

            // Get Product Details
            .addCase(getProductDetails.pending, (state) => {
                state.loading = true;
                state.product = null;
                state.error = null;
            })
            .addCase(getProductDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.product = action.payload;
                state.error = null;
            })
            .addCase(getProductDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Failed to fetch product details.';
            });
    },
});

export const { removeError } = productSlice.actions;
export default productSlice.reducer;

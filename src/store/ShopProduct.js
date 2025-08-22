import {createSlice} from '@reduxjs/toolkit'

const ShopProduct = createSlice({
  name: 'product',
  initialState: {
    ShopData: [],
    CartData: [],
    DiscountData: [],
    productInfo: {},
    userData: null
  },
  reducers: {
    addProduct: (state, action) => {
      const cartItem = state.ShopData?.find((item) => item?.id === action?.payload?.id)

      state.CartData.push(cartItem)

      state.productInfo = {
        ...state.productInfo,
        [action.payload.id]: action?.payload
        // [action.payload.id]: {
        //   Qty: action?.payload?.data?.Qty,
        //   size: action?.payload?.data?.size,
        //   color: action?.payload?.data?.color
        // }
      }
    },

    user: (state, action) => {
      state.userData = action?.payload
    },

    setProduct: (state, action) => {
      state.ShopData = action?.payload?.product || state?.ShopData
      state.DiscountData = action?.payload?.discount || state?.DiscountData
    },

    removeProduct: (state, action) => {
      const id = action.payload

      state.CartData = state.CartData.filter((item) => item?.id !== id)

      const clown = JSON.parse(JSON.stringify(state.productInfo))
      delete clown[id]
      state.productInfo = clown
    },
    incrementQty: (state, action) => {
      state.productInfo = {
        ...state.productInfo,
        [action.payload]: {
          ...state.productInfo[action.payload],

          Qty:
            state.productInfo[action?.payload]?.Qty < 10
              ? state.productInfo[action.payload]?.Qty + 1
              : state.productInfo[action.payload]?.Qty
        }
      }
    },
    decrementQty: (state, action) => {
      state.productInfo = {
        ...state.productInfo,
        [action.payload]: {
          ...state.productInfo[action.payload],
          Qty:
            state.productInfo[action.payload]?.Qty > 1
              ? state.productInfo[action.payload]?.Qty - 1
              : state.productInfo[action.payload]?.Qty
        }
      }
    },
    sizeInfo: (state, action) => {
      state.productInfo = {
        ...state.productInfo,
        [action.payload?.id]: {
          ...state.productInfo[action.payload?.id],
          size: action.payload.size
        }
      }
    },
    colorInfo: (state, action) => {
      state.productInfo = {
        ...state.productInfo,
        [action.payload?.id]: {
          ...state.productInfo[action.payload?.id],
          color: action.payload.color
        }
      }
    }
  }
})

export const {
  addProduct,
  removeProduct,
  incrementQty,
  decrementQty,
  sizeInfo,
  colorInfo,
  setProduct,
  user
} = ShopProduct.actions

export default ShopProduct.reducer

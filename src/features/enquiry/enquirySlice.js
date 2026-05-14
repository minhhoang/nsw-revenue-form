import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  submitted: false,
  details: null,
}

const enquirySlice = createSlice({
  name: 'enquiry',
  initialState,
  reducers: {
    submitEnquiry(state, action) {
      state.submitted = true
      state.details = action.payload
    },
    clearEnquiry() {
      return initialState
    },
  },
})

export const { submitEnquiry, clearEnquiry } = enquirySlice.actions
export default enquirySlice.reducer

import { configureStore } from '@reduxjs/toolkit'
import enquiryReducer from './features/enquiry/enquirySlice'

const storageKey = 'revenueNswEnquiry'

function loadEnquiryState() {
  try {
    const savedState = sessionStorage.getItem(storageKey)
    return savedState ? { enquiry: JSON.parse(savedState) } : undefined
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: {
    enquiry: enquiryReducer,
  },
  preloadedState: loadEnquiryState(),
})

store.subscribe(() => {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(store.getState().enquiry))
  } catch {
    // Session storage can be unavailable in private or restricted browser modes.
  }
})

import React from "react"
import { render } from "@testing-library/react"
import { Provider } from "react-redux"
import { BrowserRouter } from "react-router-dom"
import { configureStore } from "@reduxjs/toolkit"
import { rootReducer } from "@/app/store/rootReducer"

// Create a test store
export const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  })
}

// Custom render function that includes providers
export const renderWithProviders = (
  ui,
  {
    initialState = {},
    store = createTestStore(initialState),
    ...renderOptions
  } = {}
) => {
  const Wrapper = ({ children }) => (
    <Provider store={store}>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </Provider>
  )

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  }
}

// Mock data generators
export const createMockDataset = (overrides = {}) => ({
  id: 1,
  name: "Test Dataset",
  symbol: "TEST",
  type: "csv",
  source: "Test Source",
  status: "active",
  rows: 1000,
  lastUpdated: "2024-01-01",
  ...overrides,
})

export const createMockDatasets = (count = 3) => {
  return Array.from({ length: count }, (_, index) =>
    createMockDataset({
      id: index + 1,
      name: `Dataset ${index + 1}`,
      symbol: `TEST${index + 1}`,
    })
  )
}

// Common test utilities
export const waitForLoadingToFinish = () => 
  new Promise(resolve => setTimeout(resolve, 0))

export const mockApiResponse = (data, delay = 0) => {
  return new Promise(resolve => {
    setTimeout(() => resolve({ data }), delay)
  })
}


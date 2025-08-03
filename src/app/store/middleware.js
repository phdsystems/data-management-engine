import { createListenerMiddleware } from "@reduxjs/toolkit"

// Create listener middleware for side effects
export const listenerMiddleware = createListenerMiddleware()

export const middleware = [listenerMiddleware.middleware]


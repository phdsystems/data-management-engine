import React from "react"
import { Routes, Route } from "react-router-dom"
import { Layout } from "@shared/components/layout"
import { ErrorBoundary } from "@shared/components/ErrorBoundary"
import AppRouter from "../routes/AppRouter"
import "./App.css"

function App() {
  return (
    <ErrorBoundary>
      <Layout>
        <AppRouter />
      </Layout>
    </ErrorBoundary>
  )
}

export default App

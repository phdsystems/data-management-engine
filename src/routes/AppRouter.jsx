import React from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { DashboardPage } from "@features/dashboard"
import { DataManagementPage } from "@features/data-management"

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/data-management" element={<DataManagementPage />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default AppRouter

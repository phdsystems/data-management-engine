import React from "react"
import { Plus, RefreshCw } from "lucide-react"
import { Button } from "@shared/components/ui"
import StatsCard from "../StatsCard"

const DataManagementHeader = ({ 
  onRefresh, 
  onAddDataset, 
  loading, 
  datasets = [] 
}) => {
  const stats = [
    {
      title: "Total Datasets",
      value: datasets.length,
      icon: "📊",
    },
    {
      title: "Active",
      value: datasets.filter(d => d.status === "active").length,
      icon: "✅",
    },
    {
      title: "API Sources", 
      value: datasets.filter(d => d.type === "api").length,
      icon: "🔗",
    },
    {
      title: "File Sources",
      value: datasets.filter(d => ["csv", "excel", "json"].includes(d.type)).length,
      icon: "📁",
    },
  ]

  return (
    <div className="mb-8">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Data Management
          </h1>
          <p className="text-gray-600">
            Manage your datasets, API connections, and data sources
          </p>
        </div>
        <div className="flex space-x-3">
          <Button
            variant="default"
            icon={<RefreshCw size={16} />}
            onClick={onRefresh}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button
            variant="primary"
            icon={<Plus size={16} />}
            onClick={onAddDataset}
          >
            Add Dataset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
    </div>
  )
}

export default DataManagementHeader

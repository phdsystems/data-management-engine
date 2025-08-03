export const mockDatasets = [
  {
    id: 1,
    name: "Bitcoin Historical Data",
    symbol: "BTC-USD",
    type: "csv",
    source: "User Upload",
    status: "active",
    interval: "daily",
    rows: 1826,
    lastUpdated: "2024-01-15",
    dateRange: {
      start: "2019-01-01",
      end: "2024-01-15"
    },
    fields: ["Date", "Open", "High", "Low", "Close", "Volume"],
    description: "Historical Bitcoin price data from 2019 to 2024"
  },
  {
    id: 2,
    name: "Stock Market API",
    symbol: "SPY",
    type: "api",
    source: "Alpha Vantage",
    status: "active",
    interval: "daily",
    rows: 252,
    lastUpdated: "2024-01-15",
    dateRange: {
      start: "2023-01-01",
      end: "2024-01-15"
    },
    fields: ["Date", "Open", "High", "Low", "Close", "Adj Close", "Volume"],
    description: "Real-time S&P 500 ETF data via API connection"
  },
  {
    id: 3,
    name: "Crypto Hourly Data",
    symbol: "ETH-USD",
    type: "json",
    source: "User Upload",
    status: "updating",
    interval: "hourly",
    rows: 8760,
    lastUpdated: "2024-01-14",
    dateRange: {
      start: "2023-01-01",
      end: "2023-12-31"
    },
    fields: ["Timestamp", "Open", "High", "Low", "Close", "Volume"],
    description: "Ethereum hourly price data for the entire year 2023"
  }
]

export const mockApiConnections = [
  {
    id: 1,
    name: "Alpha Vantage API",
    url: "https://www.alphavantage.co/query",
    status: "connected",
    lastTested: "2024-01-15T10:00:00Z",
    responseTime: 250,
    datasetCount: 5
  },
  {
    id: 2,
    name: "Yahoo Finance API",
    url: "https://query1.finance.yahoo.com/v8/finance/chart",
    status: "error",
    lastTested: "2024-01-15T09:30:00Z",
    responseTime: null,
    datasetCount: 2
  }
]


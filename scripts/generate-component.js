#!/usr/bin/env node

import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const [,, componentName, featureName] = process.argv

if (!componentName) {
  console.error("Please provide a component name")
  console.log("Usage: npm run generate:component ComponentName [feature-name]")
  process.exit(1)
}

const isShared = !featureName
const basePath = isShared 
  ? path.join(__dirname, "../src/shared/components/ui")
  : path.join(__dirname, `../src/features/${featureName}/components`)

const componentDir = path.join(basePath, componentName)

// Create component directory
if (!fs.existsSync(componentDir)) {
  fs.mkdirSync(componentDir, { recursive: true })
}

// Component file
const componentContent = `import React from "react"

const ${componentName} = ({ children, ...props }) => {
  return (
    <div {...props}>
      {children}
    </div>
  )
}

export default ${componentName}
`

// Test file
const testContent = `import React from "react"
import { render, screen } from "@testing-library/react"
import ${componentName} from "./${componentName}"

describe("${componentName}", () => {
  it("renders children correctly", () => {
    render(<${componentName}>Test content</${componentName}>)
    expect(screen.getByText("Test content")).toBeInTheDocument()
  })
})
`

// Story file
const storyContent = `import ${componentName} from "./${componentName}"

export default {
  title: "${isShared ? UI : Features}/${componentName}",
  component: ${componentName},
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
}

export const Default = {
  args: {
    children: "${componentName} content",
  },
}
`

// Index file
const indexContent = `export { default } from "./${componentName}"
`

// Write files
fs.writeFileSync(path.join(componentDir, `${componentName}.jsx`), componentContent)
fs.writeFileSync(path.join(componentDir, `${componentName}.test.jsx`), testContent)
fs.writeFileSync(path.join(componentDir, `${componentName}.stories.jsx`), storyContent)
fs.writeFileSync(path.join(componentDir, "index.js"), indexContent)

console.log(`✅ Component ${componentName} created successfully!`)
console.log(`📁 Location: ${componentDir}`)
console.log(`
Files created:
- ${componentName}.jsx
- ${componentName}.test.jsx
- ${componentName}.stories.jsx
- index.js
`)


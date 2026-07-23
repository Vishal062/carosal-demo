import React from 'react'
import ProspectGuide from './components/ProspectGuide'
import ProspectOne from './components/ProspectOne'
function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-7xl w-full">
        <ProspectGuide />
        {/* <ProspectOne /> */}
      </div>
    </div>
  )
}

export default App

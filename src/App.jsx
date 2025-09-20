import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { SongRecognition } from './components/SongRecognition'
import { Recommendations } from './components/Recommendations'
import { Community } from './components/Community'
import { UserProfile } from './components/UserProfile'
import { UserProvider } from './context/UserContext'

function App() {
  const [activeTab, setActiveTab] = useState('recognize')

  const renderContent = () => {
    switch (activeTab) {
      case 'recognize':
        return <SongRecognition />
      case 'recommendations':
        return <Recommendations />
      case 'community':
        return <Community />
      case 'profile':
        return <UserProfile />
      default:
        return <SongRecognition />
    }
  }

  return (
    <UserProvider>
      <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </AppShell>
    </UserProvider>
  )
}

export default App
import Sidebar from './components/layout/Sidebar'
import MainContent from './components/layout/MainContent'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <MainContent />
    </div>
  )
}

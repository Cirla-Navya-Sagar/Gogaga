
import './App.css'
import Sidebar from './components/Sidebar'
import HeaderTabs from './components/HeaderTabs'
import PackageTabs from './components/PackageTabs'
import SearchFilters from './components/SearchFilters'

function App() {
  return(
    <div className='app'>
      <Sidebar />
      <div className='main'>
        <HeaderTabs/>
        <PackageTabs/>
        <SearchFilters/>
      </div>
    </div>
  )
}

export default App

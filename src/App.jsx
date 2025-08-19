import Navbar from './components/Navbar'
import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import JobCard from './components/JobCard' // Assuming you have a JobCard component to import

function App() {


  return (
    <>
      <div>
        <Navbar />
        <Header />
        <SearchBar />
        <JobCard />
      </div>
       
    </>
  )
}

export default App

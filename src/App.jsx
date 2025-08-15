
import AddExpence from './components/AddExpence'
import AllExpence from './components/AllExpence'
import ListExpence from './components/ListExpence'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar/>
      <main className='w-[80%] mx-auto'>
        <AddExpence/>
        <AllExpence/>
        <ListExpence/>
      </main>
    </>
  )
}

export default App

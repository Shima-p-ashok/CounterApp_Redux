import { Route, Routes } from 'react-router-dom'
import './App.css'
import Heade from './components/Heade'
import PageFooter from './components/PageFooter'
import Counter from './pages/Counter'


function App() {

  return (
    <>
    <Heade/>
    <Routes>
      <Route path='/' element={<Counter/>}/>
    </Routes>
    <PageFooter/>
    </>
  )
}

export default App

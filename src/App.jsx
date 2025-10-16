import { Route, Routes } from 'react-router-dom'
import './App.css'
import History from './pages/History'
import LandingPage from './pages/LandingPage'
import PageNotFound from './pages/PageNotFound'

import Header from './components/Header'

import Form from './components/Form'
import Footer from './components/Footer'
import ResumeGeneratorPage from './pages/ResumeGeneratorPage'

function App() {

  return (
    <>
      <Header />
      <Routes>


        <Route path='/' element={<LandingPage />} />
        <Route path='/history' element={<History />} />
        <Route path='/resume' element={<ResumeGeneratorPage />} />
        <Route path='/form' element={<Form />} />
        <Route path='*' element={<PageNotFound />} />



      </Routes>
      <Footer />
    </>
  )
}

export default App

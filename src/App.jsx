import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ActivityReportGenerator from './components/user/ActivityReportGenerator';
import Index from './components/user/Index';
import Footer from './components/user/Footer';
import About from './components/user/About';



function App() {

  return (
    <>
   
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Index/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/activityreportgenerator' element={<ActivityReportGenerator/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
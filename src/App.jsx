
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home' 
import Resume from './pages/Resume'
import Info1 from './pages/Info1'
import Pnf from './pages/Pnf'
import Saved from './pages/Saved'
import View from './pages/View'
import Downloads from './pages/Downloads'
import Header from './Components/Header'
import Footer from './Components/Footer'

function App() {
  

  return (
    <>
     <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/resume' element={<Resume/>}/>
          <Route path='/resume-details' element={<Info1/>}/>
          <Route path='/resumes/:id' element={<View/>}/>
          <Route path='/all-resumes' element={<Saved/>}/>
          <Route path='/downloads' element={<Downloads/>}/>      
          <Route path='/*' element={<Pnf/>}/>
        </Routes>
     <Footer/>
    </>
  )
}
//* star used for rest of,in this case rest of webpages
//: symbol used to denote dynamic data,like user/hello,user/rock => user/:userid
export default App

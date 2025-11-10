import './App.css'
import Navbar from './Navbar'
import Course from './Course/Course'
import Footer from './Footer'
import CourseList from './CourseList'
import Header from './Header'
import Login from './Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route 
            path='/' 
            element={
              <>
                <Header />
                <CourseList />
              </>
            } 
          />
          
          <Route path='/login' element={<Login />} />
        
        </Routes>

        <Footer />
      </Router>
    </>
  )
}

export default App

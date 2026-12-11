import './App.css'
import StudentsManage from './page/StudentsManage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './page/Dashboard'
import MainLayout from './layout/MainLayout'
import StudentList from './page/students/StudentList'
import AuthLogin from './page/auth/AuthLogin'
import ProtectRoute from './layout/ProtectRoute'

function App() {

  return (
    <>

      {/* <StudentsManage/> */}

      <BrowserRouter>
        <Routes>

          <Route path='/login' element={<AuthLogin/>} />

          <Route element={<ProtectRoute/>}>

            <Route path='/' element={<MainLayout/>}>

              <Route path='dashboard' element={<Dashboard/>} />
              <Route path='/student' element={<StudentList/>} />

            </Route>

          </Route>

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App

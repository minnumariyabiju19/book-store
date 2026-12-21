
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './user/pages/Home'
import Contact from './user/pages/Contact'
import Books from './user/pages/Books'
import Auth from './pages/Auth'
import Profile from './user/pages/Profile'
import View from './user/pages/View'
import Admindashboard from './admin/pages/Admindashboard'
import Adminresources from './admin/pages/Adminresources'
import Adminsettings from './admin/pages/Adminsettings'
import Pnf from './pages/Pnf'
import { useState } from 'react'
import Preloader from './compinents/Preloader'
import PaymentSuccess from './user/pages/PaymentSuccess'
import PaymentError from './user/pages/PaymentError'
import { useContext } from 'react'
import { routerContext } from './contexAPI/AuthGuard'


function App() {
const[isloading,setIsloading]=useState(true)
const {role}=useContext(routerContext)
setTimeout(()=>{
  setIsloading(false)
},3000)

  return (
    <>
      <Routes>
        <Route path='/' element={isloading?<Preloader/>:<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/books' element={<Books />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />

        {/* user */}
      {role=="user" && 
      <>
      <Route path='/profile/:id' element={<Profile />} />
      <Route path='/book/:id' element={<View />} />
      <Route path='/paymentsuccess' element={<PaymentSuccess />} />
      <Route path='/paymenterror' element={<PaymentError />} />
      </>
}
        {/* admin  */}
        {role=="admin" &&
        <>
        <Route path='/admin' element={<Admindashboard />} />
        <Route path='/admin/resources' element={<Adminresources />} />
        <Route path='/admin/settings' element={<Adminsettings />} />
        </>}
        {/* redirect to pnf according to invalid url */}
        <Route path='/*' element={<Pnf />} />
      </Routes>
    </>
  )
}

export default App

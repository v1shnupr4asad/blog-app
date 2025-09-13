import { useState } from 'react'
import './App.css'

import { BrowserRouter, Routes, Route } from "react-router-dom"
import Signup from './component/signup'
import Signin from './component/signin'
import Dashboard from './component/dashboard'
import Allblog from './component/allblog'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <BrowserRouter>
          <Routes>
            <Route path='/Signup' element={<Signup/>}></Route>
            <Route path='/Signin' element={<Signin/>}></Route>
            <Route path='/Dashboard' element={<Dashboard/>}></Route>
            <Route path='/Allblog' element={<Allblog/>}></Route>
          </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

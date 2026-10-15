import "./index.css"
import Sidebar from './components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import AdminLayout from './layouts/AdminLayout'
function App() {

  return (
    <>
      <Sidebar className= "hidden lg:block" />
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          {/* <Route path="/menu" element={<Menu />} />
          <Route path="/settings" element={<Settings />} /> */}
        </Route>
      </Routes>

    </>
  )
}

export default App

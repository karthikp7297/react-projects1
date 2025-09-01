import { Link, NavLink, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AddUserPage from './pages/AddUserPage'
import EditUserPage from './pages/EditUserPage'
import './index.css'


export default function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="brand brand-link">
          <span className="dot" /> <span>UserMgmt</span>
        </Link>
        <div className="actions">
          <NavLink to="/" className="btn">Home</NavLink>
          <NavLink to="/add" className="btn primary">+ Add</NavLink>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddUserPage />} />
          <Route path="/edit/:id" element={<EditUserPage />} />
          <Route path="*" element={<div className="card">Not found</div>} />
        </Routes>
      </main>
    </>
  )
}

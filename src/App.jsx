import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Story from './pages/Story'
import Endings from './pages/Endings'
import Login from './pages/Login'

// 라우트 뼈대: / , /story , /endings , /login
function App() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/story">Story</NavLink>
          <NavLink to="/endings">Endings</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
        <Route path="/endings" element={<Endings />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  )
}

export default App

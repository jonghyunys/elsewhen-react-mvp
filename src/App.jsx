import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Story from './pages/Story'
import Endings from './pages/Endings'
import Login from './pages/Login'

// 네비게이션 링크: 현재 라우트면 강조색 활성 스타일 적용
function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? 'nav-link nav-link--active' : 'nav-link'
      }
    >
      {children}
    </NavLink>
  )
}

// 라우트 뼈대: / , /story , /endings , /login
function App() {
  return (
    <>
      <header className="site-header">
        <NavLink to="/" className="site-logo">
          Elsewhen
        </NavLink>
        <nav className="site-nav">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/story">Story</NavItem>
          <NavItem to="/endings">Endings</NavItem>
          <NavItem to="/login">Login</NavItem>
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

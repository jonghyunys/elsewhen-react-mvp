import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import { loadUser, saveUser, clearUser } from '../utils/storage'
import './Login.css'

// 로그인 시뮬레이션 페이지
// 실제 인증 서버 없이, 닉네임만 입력받아 localStorage에 로그인 상태를 저장한다
function Login() {
  const [user, setUser] = useState(() => loadUser())
  const [nickname, setNickname] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = nickname.trim()
    if (!trimmed) return

    saveUser(trimmed)
    setUser(loadUser())
    setNickname('')
  }

  const handleLogout = () => {
    clearUser()
    setUser(null)
  }

  return (
    <main>
      <h1>Login 페이지입니다</h1>

      <Card>
        {user ? (
          <div>
            <p>환영합니다, {user.nickname}님</p>
            <Button onClick={handleLogout}>로그아웃</Button>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-form__label" htmlFor="nickname">
              닉네임
            </label>
            <input
              id="nickname"
              className="login-form__input"
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="닉네임을 입력하세요"
              autoComplete="off"
            />
            <Button type="submit">로그인</Button>
          </form>
        )}
      </Card>
    </main>
  )
}

export default Login

import { useEffect, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import { loadUser, saveUser, clearUser } from '../utils/storage'
import './Login.css'

// 로그인 시뮬레이션 페이지
// 실제 인증 서버 없이, 닉네임만 입력받아 localStorage에 로그인 상태를 저장한다
function Login() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState('')

  // localStorage 조회는 짧게 로딩 상태를 거쳐 스피너를 보여준다
  useEffect(() => {
    const timer = setTimeout(() => {
      setUser(loadUser())
      setLoading(false)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  const handleNicknameChange = (e) => {
    setNickname(e.target.value)
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = nickname.trim()

    if (!trimmed) {
      setError('닉네임을 입력해주세요.')
      return
    }

    const success = saveUser(trimmed)
    if (!success) {
      setError('로그인 정보를 저장하지 못했습니다. 브라우저 설정을 확인해주세요.')
      return
    }

    setUser(loadUser())
    setNickname('')
    setError('')
  }

  const handleLogout = () => {
    const success = clearUser()
    if (!success) {
      setError('로그아웃 처리에 실패했습니다. 브라우저 설정을 확인해주세요.')
      return
    }
    setUser(null)
    setError('')
  }

  if (loading) {
    return (
      <main>
        <Spinner label="로그인 상태를 확인하는 중" />
      </main>
    )
  }

  return (
    <main>
      <h1>Login 페이지입니다</h1>

      <Card>
        <div className="fade-in">
          {user ? (
            <div className="login-welcome">
              <span className="login-avatar" aria-hidden="true">
                {user.nickname.charAt(0)}
              </span>
              <p className="login-welcome__text">
                환영합니다, <strong>{user.nickname}</strong>님
              </p>
              <Button variant="outline" onClick={handleLogout}>
                로그아웃
              </Button>
            </div>
          ) : (
            <>
              <p className="login-intro">
                실제 인증 없이 닉네임만으로 체험할 수 있는 로그인
                시뮬레이션이에요.
              </p>
              <form className="login-form" onSubmit={handleSubmit} noValidate>
                <label className="login-form__label" htmlFor="nickname">
                  닉네임
                </label>
                <input
                  id="nickname"
                  className="login-form__input"
                  type="text"
                  value={nickname}
                  onChange={handleNicknameChange}
                  placeholder="닉네임을 입력하세요"
                  autoComplete="off"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'nickname-error' : undefined}
                />
                <Button type="submit">로그인</Button>
              </form>
            </>
          )}

          {error && (
            <div id="nickname-error">
              <ErrorMessage>{error}</ErrorMessage>
            </div>
          )}
        </div>
      </Card>
    </main>
  )
}

export default Login

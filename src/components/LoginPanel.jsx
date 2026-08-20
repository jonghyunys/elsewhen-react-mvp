import { useState } from 'react'
import Button from './Button'
import ErrorMessage from './ErrorMessage'
import { loadUser, saveUser, clearUser } from '../utils/storage'
import './LoginPanel.css'

// 로그인 폼 + 로그인 완료 상태를 함께 다루는 패널
// 로그인 상태(user)는 부모가 들고 있고, 변경될 때마다 onAuthChange로 알려준다
// (Login 페이지와 Home의 로그인 모달 양쪽에서 재사용한다)
function LoginPanel({ user, onAuthChange }) {
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState('')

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

    setNickname('')
    setError('')
    onAuthChange(loadUser())
  }

  const handleLogout = () => {
    const success = clearUser()
    if (!success) {
      setError('로그아웃 처리에 실패했습니다. 브라우저 설정을 확인해주세요.')
      return
    }
    setError('')
    onAuthChange(null)
  }

  return (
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
            실제 인증 없이 닉네임만으로 체험할 수 있는 로그인 시뮬레이션이에요.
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
  )
}

export default LoginPanel

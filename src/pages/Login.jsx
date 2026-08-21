import { useEffect, useState } from 'react'
import Card from '../components/Card'
import Spinner from '../components/Spinner'
import LoginPanel from '../components/LoginPanel'
import { loadUser } from '../utils/storage'

// 로그인 시뮬레이션 페이지
// 실제 로직은 LoginPanel(공용 컴포넌트)이 담당한다 (Home의 로그인 모달과 공유)
function Login() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  // localStorage 조회는 짧게 로딩 상태를 거쳐 스피너를 보여준다
  useEffect(() => {
    const timer = setTimeout(() => {
      setUser(loadUser())
      setLoading(false)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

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
        <LoginPanel user={user} onAuthChange={setUser} />
      </Card>
    </main>
  )
}

export default Login

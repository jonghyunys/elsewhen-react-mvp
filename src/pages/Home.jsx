import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import { loadProgress, loadUser } from '../utils/storage'
import './Home.css'

// 홈 페이지
// 저장된 진행 상황이 있으면 "이어하기", 없으면 "체험 시작하기" 버튼을 보여준다
// 로그인 상태면 닉네임도 함께 노출한다
function Home() {
  const [loading, setLoading] = useState(true)
  const [hasProgress, setHasProgress] = useState(false)
  const [user, setUser] = useState(null)

  // localStorage 조회는 짧게 로딩 상태를 거쳐 스피너를 보여준다
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasProgress(loadProgress() !== null)
      setUser(loadUser())
      setLoading(false)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <main>
        <Spinner label="정보를 불러오는 중" />
      </main>
    )
  }

  return (
    <main>
      <section className="hero">
        {/* 분기 구조를 표현하는 장식용 SVG (스크린리더에서 숨김) */}
        <svg
          className="hero-branches"
          viewBox="0 0 200 140"
          aria-hidden="true"
          focusable="false"
        >
          <path pathLength="100" d="M10,70 C60,70 60,30 110,30" />
          <path pathLength="100" d="M10,70 C60,70 60,110 110,110" />
          <path pathLength="100" d="M110,30 C150,30 150,10 190,10" />
          <path pathLength="100" d="M110,30 C150,30 150,50 190,50" />
          <path pathLength="100" d="M110,110 C150,110 150,90 190,90" />
          <path pathLength="100" d="M110,110 C150,110 150,130 190,130" />
        </svg>

        <div className="hero-content fade-in">
          <p className="eyebrow">ELSEWHEN</p>

          {user && <p className="hero-chip">{user.nickname}님, 다시 오셨네요</p>}

          <h1>
            그때 다르게 했다면,
            <br />
            어떻게 됐을까
          </h1>

          <p className="hero-sub">
            한 번의 선택이 진짜 다른 결말로 이어지는 인터랙티브 소설. 200개의
            갈래, 10개 이상의 엔딩 — 당신이 고른 길만 당신의 이야기가 됩니다.
          </p>

          <Link to="/story">
            <Button>{hasProgress ? '이어하기' : '체험 시작하기'}</Button>
          </Link>

          {hasProgress && (
            <p className="hero-hint">이어서 진행할 수 있는 이야기가 있어요.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default Home

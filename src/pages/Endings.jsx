import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EndingCard from '../components/EndingCard'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import nodes from '../mock/nodes'
import { loadEndings } from '../utils/storage'
import './Endings.css'

const allEndings = Object.values(nodes).filter((node) => node.isEnding)

// 엔딩 갤러리 페이지
// mock 노드 중 isEnding인 것들을 모두 나열하고, 실제 도달한 엔딩만 내용을 공개한다
function Endings() {
  const [loading, setLoading] = useState(true)
  const [unlockedIds, setUnlockedIds] = useState(new Set())

  // localStorage 조회는 짧게 로딩 상태를 거쳐 스피너를 보여준다
  useEffect(() => {
    const timer = setTimeout(() => {
      setUnlockedIds(new Set(loadEndings()))
      setLoading(false)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <main>
        <Spinner label="엔딩 목록을 불러오는 중" />
      </main>
    )
  }

  if (unlockedIds.size === 0) {
    return (
      <main>
        <h1>Endings 페이지입니다</h1>
        <div className="endings-empty fade-in">
          <p>아직 도달한 엔딩이 없어요. 체험을 시작해보세요.</p>
          <Link to="/story">
            <Button>체험 시작하기</Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main>
      <h1>Endings 페이지입니다</h1>
      <p className="endings-progress">
        {unlockedIds.size} / {allEndings.length} 엔딩 도달
      </p>

      <ul className="ending-list fade-in">
        {allEndings.map((ending) => (
          <li key={ending.id}>
            <EndingCard node={ending} unlocked={unlockedIds.has(ending.id)} />
          </li>
        ))}
      </ul>
    </main>
  )
}

export default Endings

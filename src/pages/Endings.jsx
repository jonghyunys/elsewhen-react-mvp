import EndingCard from '../components/EndingCard'
import nodes from '../mock/nodes'
import { loadEndings } from '../utils/storage'

// 엔딩 갤러리 페이지
// mock 노드 중 isEnding인 것들을 모두 나열하고, 실제 도달한 엔딩만 내용을 공개한다
function Endings() {
  const allEndings = Object.values(nodes).filter((node) => node.isEnding)
  const unlockedIds = new Set(loadEndings())

  return (
    <main>
      <h1>Endings 페이지입니다</h1>
      <p>
        {unlockedIds.size} / {allEndings.length} 엔딩 도달
      </p>

      <ul className="ending-list">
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

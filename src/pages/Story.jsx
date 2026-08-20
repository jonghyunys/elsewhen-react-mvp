import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StoryNode from '../components/StoryNode'
import Button from '../components/Button'
import Card from '../components/Card'
import Spinner from '../components/Spinner'
import nodes from '../mock/nodes'
import {
  loadProgress,
  saveProgress,
  clearProgress,
  addEnding,
} from '../utils/storage'
import './Story.css'

const START_NODE_ID = '00-시작'

// 노드 id에서 사람이 읽을 수 있는 짧은 라벨을 뽑아낸다
// 예: "00-시작" -> "시작", "임시엔딩A" -> "엔딩 A"
function toLabel(nodeId) {
  const numbered = nodeId.match(/^\d+-(.+)$/)
  if (numbered) return numbered[1]
  const ending = nodeId.match(/^임시엔딩(.+)$/)
  if (ending) return `엔딩 ${ending[1]}`
  return nodeId
}

// 스토리 체험 페이지
// 마운트 시 저장된 진행 상황이 있으면 그 지점부터 이어서 시작하고,
// 없으면 처음("00-시작")부터 시작한다
function Story() {
  const [loading, setLoading] = useState(true)
  const [currentId, setCurrentId] = useState(() => {
    const stored = loadProgress()
    return stored && nodes[stored.currentNode]
      ? stored.currentNode
      : START_NODE_ID
  })
  const [history, setHistory] = useState(() => {
    const stored = loadProgress()
    return stored && Array.isArray(stored.history)
      ? stored.history
      : [START_NODE_ID]
  })

  const currentNode = nodes[currentId]

  // localStorage 조회는 짧게 로딩 상태를 거쳐 스피너를 보여준다
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 200)
    return () => clearTimeout(timer)
  }, [])

  // 엔딩에 도달하면 진행 상황은 지우고, 도달한 엔딩 id는 누적 저장한다
  useEffect(() => {
    if (currentNode.isEnding) {
      clearProgress()
      addEnding(currentNode.id)
    }
  }, [currentId, currentNode])

  // 선택지를 클릭할 때마다 다음 노드로 이동하고, 진행 상황을 저장한다
  const handleChoice = (nextId) => {
    const newHistory = [...history, nextId]
    setCurrentId(nextId)
    setHistory(newHistory)
    saveProgress(nextId, newHistory)
  }

  // 처음부터 다시 시작: 저장된 진행 상황을 지우고 00-시작으로 되돌린다
  const handleRestart = () => {
    clearProgress()
    setCurrentId(START_NODE_ID)
    setHistory([START_NODE_ID])
  }

  if (loading) {
    return (
      <main>
        <Spinner label="이야기를 불러오는 중" />
      </main>
    )
  }

  return (
    <main>
      <div className="story-header">
        {/* 현재 어느 경로를 지나왔는지 보여주는 브레드크럼 인디케이터 */}
        <ol className="route-indicator">
          {history.map((nodeId, index) => (
            <li
              key={`${nodeId}-${index}`}
              className={
                nodeId === currentId
                  ? 'route-indicator__step route-indicator__step--current'
                  : 'route-indicator__step'
              }
            >
              {toLabel(nodeId)}
            </li>
          ))}
        </ol>

        <Button variant="outline" className="story-restart" onClick={handleRestart}>
          처음부터 다시 시작
        </Button>
      </div>

      <div key={currentId} className="fade-in">
        {currentNode.isEnding ? (
          <Card>
            <p className="ending-badge">엔딩 도달</p>
            <p className="ending-text">{currentNode.text}</p>
            <div className="ending-actions">
              <Button onClick={handleRestart}>다시 시작하기</Button>
              <Link to="/">
                <Button variant="outline">홈으로</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <StoryNode node={currentNode} onChoice={handleChoice} />
        )}
      </div>
    </main>
  )
}

export default Story

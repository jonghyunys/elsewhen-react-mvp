import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StoryNode from '../components/StoryNode'
import Button from '../components/Button'
import Card from '../components/Card'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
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
  const [saveError, setSaveError] = useState('')
  const [showRoute, setShowRoute] = useState(false)
  // 저장된 currentNode가 mock 데이터에 없는 값이어도(손상된 경우) 일단 그대로 사용한다.
  // 존재 여부는 아래에서 currentNode를 조회한 뒤 별도로 검사한다.
  const [currentId, setCurrentId] = useState(() => {
    const stored = loadProgress()
    return stored && stored.currentNode ? stored.currentNode : START_NODE_ID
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
    if (currentNode?.isEnding) {
      const cleared = clearProgress()
      const added = addEnding(currentNode.id)
      if (!cleared || !added) {
        setSaveError('엔딩 기록을 저장하지 못했습니다. 브라우저 설정을 확인해주세요.')
      }
    }
  }, [currentId, currentNode])

  // 선택지를 클릭할 때마다 다음 노드로 이동하고, 진행 상황을 저장한다
  const handleChoice = (nextId) => {
    const newHistory = [...history, nextId]
    setCurrentId(nextId)
    setHistory(newHistory)
    const success = saveProgress(nextId, newHistory)
    setSaveError(
      success ? '' : '진행 상황을 저장하지 못했습니다. 브라우저 설정을 확인해주세요.',
    )
  }

  // 처음부터 다시 시작: 저장된 진행 상황을 지우고 00-시작으로 되돌린다
  const handleRestart = () => {
    const success = clearProgress()
    setCurrentId(START_NODE_ID)
    setHistory([START_NODE_ID])
    setSaveError(
      success ? '' : '진행 상황을 초기화하지 못했습니다. 브라우저 설정을 확인해주세요.',
    )
  }

  if (loading) {
    return (
      <main>
        <Spinner label="이야기를 불러오는 중" />
      </main>
    )
  }

  // 저장된 데이터가 손상되어 mock 노드에 없는 id를 가리키는 경우의 방어 화면
  if (!currentNode) {
    return (
      <main>
        <Card>
          <ErrorMessage>
            이야기를 불러올 수 없어요. 저장된 진행 데이터가 손상되었거나 잘못된
            경로로 접근하신 것 같아요.
          </ErrorMessage>
          <div className="story-error-action">
            <Button onClick={handleRestart}>처음부터 다시 시작</Button>
          </div>
        </Card>
      </main>
    )
  }

  return (
    <main>
      <div className="story-header">
        <p className="story-position">
          현재 위치: <strong>{toLabel(currentId)}</strong>
        </p>

        <div className="story-header-actions">
          {/* 진행 경로 토글: 켜면 지나온 노드를 순서대로 보여주는 패널이 펼쳐진다 */}
          <Button
            variant={showRoute ? 'primary' : 'outline'}
            className="story-toggle"
            onClick={() => setShowRoute((prev) => !prev)}
            aria-expanded={showRoute}
          >
            진행 경로 {showRoute ? '숨기기' : '보기'}
          </Button>

          <Button variant="outline" className="story-restart" onClick={handleRestart}>
            처음부터 다시 시작
          </Button>
        </div>
      </div>

      <div className={`route-panel ${showRoute ? 'route-panel--open' : ''}`}>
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
      </div>

      <ErrorMessage>{saveError}</ErrorMessage>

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

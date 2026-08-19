import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StoryNode from '../components/StoryNode'
import Button from '../components/Button'
import nodes from '../mock/nodes'
import {
  loadProgress,
  saveProgress,
  clearProgress,
  addEnding,
} from '../utils/storage'

const START_NODE_ID = '00-시작'

// 스토리 체험 페이지
// 마운트 시 저장된 진행 상황이 있으면 그 지점부터 이어서 시작하고,
// 없으면 처음("00-시작")부터 시작한다
function Story() {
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

  return (
    <main>
      <h1>Story 페이지입니다</h1>

      <Button onClick={handleRestart}>처음부터 다시 시작</Button>

      {currentNode.isEnding ? (
        <section>
          <p>{currentNode.text}</p>
          <p>엔딩 도달</p>
          <Button onClick={handleRestart}>다시 시작하기</Button>
          <Link to="/">
            <Button>홈으로</Button>
          </Link>
        </section>
      ) : (
        <StoryNode node={currentNode} onChoice={handleChoice} />
      )}
    </main>
  )
}

export default Story

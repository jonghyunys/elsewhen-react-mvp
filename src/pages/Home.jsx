import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { loadProgress } from '../utils/storage'

// 홈 페이지
// 저장된 진행 상황이 있으면 "이어하기", 없으면 "체험 시작하기" 버튼을 보여준다
function Home() {
  const hasProgress = loadProgress() !== null

  return (
    <main>
      <h1>Home 페이지입니다</h1>

      {hasProgress ? (
        <>
          <p>이어서 진행할 수 있는 이야기가 있어요.</p>
          <Link to="/story">
            <Button>이어하기</Button>
          </Link>
        </>
      ) : (
        <Link to="/story">
          <Button>체험 시작하기</Button>
        </Link>
      )}
    </main>
  )
}

export default Home

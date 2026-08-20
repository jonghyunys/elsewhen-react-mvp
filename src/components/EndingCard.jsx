import Card from './Card'
import './EndingCard.css'

// 엔딩 갤러리에 쓰이는 카드
// 도달한 엔딩이면 실제 텍스트를, 아직 도달하지 않았으면 잠긴 상태(자물쇠 + ???)를 보여준다
function EndingCard({ node, unlocked }) {
  return (
    <Card>
      <div className={unlocked ? 'ending-card' : 'ending-card ending-card--locked'}>
        {!unlocked && (
          <svg
            className="ending-card__lock"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" fill="none" strokeWidth="2" />
          </svg>
        )}
        <h3 className="ending-card__title">{unlocked ? node.id : '???'}</h3>
        <p className="ending-card__text">
          {unlocked ? node.text : '아직 도달하지 않은 엔딩입니다.'}
        </p>
      </div>
    </Card>
  )
}

export default EndingCard

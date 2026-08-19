import './Card.css'

// 기능 로직 없이 스타일만 정의한 기본 카드 컴포넌트
function Card({ children }) {
  return <div className="card">{children}</div>
}

export default Card

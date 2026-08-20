import './Card.css'

// 디자인 토큰 기반 카드 컴포넌트
// onClick이 주어지면 <button>으로, 아니면 일반 <div>로 렌더링한다
// (클릭 가능한 카드는 키보드/포커스가 기본 지원되는 button 태그를 쓴다)
function Card({ children, onClick }) {
  if (onClick) {
    return (
      <button type="button" className="card" onClick={onClick}>
        {children}
      </button>
    )
  }
  return <div className="card">{children}</div>
}

export default Card

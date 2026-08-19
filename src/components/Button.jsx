import './Button.css'

// 기능 로직 없이 스타일만 정의한 기본 버튼 컴포넌트
function Button({ children, ...props }) {
  return (
    <button className="btn" {...props}>
      {children}
    </button>
  )
}

export default Button

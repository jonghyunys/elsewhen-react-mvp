import './ErrorMessage.css'

// 에러/경고 메시지를 아이콘과 함께 보여주는 공용 컴포넌트
// children이 없으면(에러가 없으면) 아무것도 렌더링하지 않는다
function ErrorMessage({ children }) {
  if (!children) return null

  return (
    <p className="error-message" role="alert">
      <svg
        className="error-message__icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M12 3 1 21h22L12 3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line
          x1="12"
          y1="9.5"
          x2="12"
          y2="14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="17.3" r="1" fill="currentColor" />
      </svg>
      <span>{children}</span>
    </p>
  )
}

export default ErrorMessage

import './Button.css'

// 디자인 토큰 기반 버튼 컴포넌트
// variant: 'primary'(강조색 채움, 기본값) | 'outline'(테두리만, hover 시 배경 살짝)
function Button({ children, variant = 'primary', className = '', ...props }) {
  const classes = ['btn', `btn--${variant}`, className].filter(Boolean).join(' ')
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button

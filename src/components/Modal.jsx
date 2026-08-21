import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './Modal.css'

// 공용 모달 컴포넌트
// - 배경을 dim 처리하고 바깥 클릭 또는 ESC 키로 닫힌다
// - 열릴 때 패널 안의 첫 인풋(없으면 첫 버튼)에 자동 포커스한다
// - open이 false면 아무것도 렌더링하지 않는다
function Modal({ open, onClose, children, label }) {
  const panelRef = useRef(null)

  // ESC 키로 닫기 + 열려있는 동안 배경 스크롤 막기
  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  // 열릴 때 인풋이 있으면 인풋에, 없으면 첫 버튼에 포커스를 준다
  useEffect(() => {
    if (!open || !panelRef.current) return
    const target =
      panelRef.current.querySelector('input') ||
      panelRef.current.querySelector('button')
    target?.focus()
  }, [open])

  if (!open) return null

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={panelRef}
        className="modal-panel fade-in"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="닫기"
        >
          ×
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}

export default Modal

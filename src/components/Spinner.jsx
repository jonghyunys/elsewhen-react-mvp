import './Spinner.css'

// localStorage 읽기 등 짧은 로딩 구간에 쓰는 스피너
function Spinner({ label = '불러오는 중' }) {
  return (
    <div className="spinner" role="status" aria-live="polite">
      <span className="spinner__circle" aria-hidden="true" />
      <span className="spinner__label">{label}</span>
    </div>
  )
}

export default Spinner

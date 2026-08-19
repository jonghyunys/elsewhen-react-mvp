// 스토리 진행 상황을 localStorage에 저장/조회하는 유틸 함수 모음
// localStorage 접근은 모두 try/catch로 감싸서, 실패해도 앱이 죽지 않게 한다

const PROGRESS_KEY = 'elsewhen_progress'
const ENDINGS_KEY = 'elsewhen_endings'
const USER_KEY = 'elsewhen_user'

// 저장된 진행 상황을 읽어온다. 저장된 값이 없거나 형식이 깨졌으면 null을 반환한다.
export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

// 현재 노드와 지금까지의 경로(history)를 저장한다.
export function saveProgress(currentNode, history) {
  try {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ currentNode, history }),
    )
  } catch {
    // 저장 실패는 무시한다 (예: 프라이빗 모드, 용량 초과)
  }
}

// 진행 상황을 삭제한다 (엔딩 도달 시, 또는 처음부터 다시 시작할 때)
export function clearProgress() {
  try {
    localStorage.removeItem(PROGRESS_KEY)
  } catch {
    // 삭제 실패는 무시한다
  }
}

// 지금까지 도달한 엔딩 id 목록을 읽어온다.
export function loadEndings() {
  try {
    const raw = localStorage.getItem(ENDINGS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// 도달한 엔딩 id를 중복 없이 누적 저장한다.
export function addEnding(endingId) {
  try {
    const endings = loadEndings()
    if (!endings.includes(endingId)) {
      endings.push(endingId)
      localStorage.setItem(ENDINGS_KEY, JSON.stringify(endings))
    }
  } catch {
    // 저장 실패는 무시한다
  }
}

// 로그인 시뮬레이션: 실제 인증 없이 닉네임만 로컬에 저장한다.
// 로그인된 사용자 정보를 읽어온다. 없거나 형식이 깨졌으면 null을 반환한다.
export function loadUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

// 닉네임으로 로그인 상태를 저장한다.
export function saveUser(nickname) {
  try {
    localStorage.setItem(
      USER_KEY,
      JSON.stringify({ nickname, loggedInAt: Date.now() }),
    )
  } catch {
    // 저장 실패는 무시한다
  }
}

// 로그아웃: 저장된 사용자 정보를 삭제한다.
export function clearUser() {
  try {
    localStorage.removeItem(USER_KEY)
  } catch {
    // 삭제 실패는 무시한다
  }
}

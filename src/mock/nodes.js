// 스토리 노드 mock 데이터
// 구조: { id, text, choices: [{ text, next }], isEnding }
// 00-시작 -> 01-재회 -> 02-임시분기 -> 임시엔딩A / 임시엔딩B

const nodes = {
  '00-시작': {
    id: '00-시작',
    text: '오래된 편지 한 통이 도착했다. 발신인은 적혀 있지 않았다.',
    choices: [
      { text: '편지를 연다', next: '01-재회' },
      { text: '편지를 서랍에 넣어둔다', next: '01-재회' },
    ],
    isEnding: false,
  },
  '01-재회': {
    id: '01-재회',
    text: '편지 속에는 오래전 헤어진 그 사람의 이름이 적혀 있었다. "다시 만나고 싶어."',
    choices: [
      { text: '약속 장소로 향한다', next: '02-임시분기' },
      { text: '답장을 먼저 보낸다', next: '02-임시분기' },
    ],
    isEnding: false,
  },
  // 임시 노드: 실제 완성된 글이 아닌 placeholder 텍스트
  '02-임시분기': {
    id: '02-임시분기',
    text: '(임시) 두 사람은 오래된 카페 앞에서 마주쳤다. 여기서 이야기가 갈라진다.',
    choices: [
      { text: '(임시) 웃으며 인사한다', next: '임시엔딩A' },
      { text: '(임시) 돌아선다', next: '임시엔딩B' },
    ],
    isEnding: false,
  },
  임시엔딩A: {
    id: '임시엔딩A',
    text: '(임시 엔딩 A) 두 사람은 다시 나란히 걷기 시작했다.',
    choices: [],
    isEnding: true,
  },
  임시엔딩B: {
    id: '임시엔딩B',
    text: '(임시 엔딩 B) 그는 뒤도 돌아보지 않고 걸어갔다.',
    choices: [],
    isEnding: true,
  },
}

export default nodes

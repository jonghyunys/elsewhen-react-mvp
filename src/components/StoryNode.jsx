import Button from './Button'
import Card from './Card'
import './StoryNode.css'

// 현재 노드의 텍스트와 선택지를 보여주는 컴포넌트
// 선택지 클릭 시 onChoice(next)를 호출해 다음 노드로 이동시킨다
function StoryNode({ node, onChoice }) {
  return (
    <Card>
      <p className="story-node__text">{node.text}</p>
      <div className="story-node__choices">
        {node.choices.map((choice, index) => (
          <Button
            key={`${node.id}-${index}`}
            variant="outline"
            onClick={() => onChoice(choice.next)}
          >
            {choice.text}
          </Button>
        ))}
      </div>
    </Card>
  )
}

export default StoryNode

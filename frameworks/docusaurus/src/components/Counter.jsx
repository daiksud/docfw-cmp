import React, {useState} from 'react'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'

export default function Counter() {
  const [count, setCount] = useState(0)
  const {i18n} = useDocusaurusContext()
  const japanese = i18n.currentLocale === 'ja'

  return (
    <div className="counter-demo">
      <strong>
        {japanese ? 'カウント' : 'Count'}: {count}
      </strong>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        +1
      </button>
      <button type="button" onClick={() => setCount(0)}>
        {japanese ? 'リセット' : 'Reset'}
      </button>
    </div>
  )
}

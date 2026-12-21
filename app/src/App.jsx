import { useState } from 'react'
import SpendCard from './components/SpendCard.jsx'
import SpendForm from './components/SpendForm.jsx'
import { formatAmount } from './format.js'
import './App.css'

// Главная страница: заголовок, форма, итог, кнопка «Скрыть траты» и список карточек
function App() {
  const [spends, setSpends] = useState([
    { id: 1, category: 'Еда', amount: 9900, comment: 'Продукты', date: new Date(2026, 11, 16) },
    { id: 2, category: 'Транспорт', amount: 1000, comment: '', date: new Date(2026, 11, 17) },
    { id: 3, category: 'Дом', amount: 1250.5, comment: 'Лампочки и батарейки', date: new Date(2026, 11, 18) },
  ])
  const [areSpendsVisible, setAreSpendsVisible] = useState(true)
  const total = spends.reduce((sum, spend) => sum + spend.amount, 0)

  // Добавляет трату из формы в конец списка с новым id и сегодняшней датой
  function addSpend(spend) {
    const newSpend = { ...spend, id: Date.now(), date: new Date() }
    setSpends([...spends, newSpend])
  }

  // Удаляет трату: оставляет в новом массиве все, кроме траты с этим id
  function deleteSpend(id) {
    setSpends(spends.filter((spend) => spend.id !== id))
  }

  return (
    <main className="mx-auto w-[min(100%-32px,640px)] pt-8 pb-12">
      <h1 className="mb-5 border-b-2 border-burgundy-light pb-3 text-[1.8rem] font-extrabold text-burgundy">Расходы</h1>
      <SpendForm onAdd={addSpend} />
      <p className="mb-4 text-[1.2rem] font-extrabold">Итого: {formatAmount(total)}</p>
      <button
        type="button"
        className="mb-4 min-h-11 cursor-pointer rounded-xl border border-burgundy bg-white px-4 font-bold text-burgundy hover:bg-burgundy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        onClick={() => setAreSpendsVisible(!areSpendsVisible)}
      >
        {areSpendsVisible ? 'Скрыть траты' : 'Показать траты'}
      </button>
      {areSpendsVisible && (
        <section className="grid gap-3" aria-label="Список трат">
          {spends.map((spend) => (
            <SpendCard
              key={spend.id}
              id={spend.id}
              category={spend.category}
              amount={spend.amount}
              comment={spend.comment}
              date={spend.date}
              onDelete={deleteSpend}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default App

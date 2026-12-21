import { useState } from 'react'
import SpendCard from './components/SpendCard.jsx'
import './App.css'

const spends = [
  { id: 1, category: 'Еда', amount: 9900, comment: 'Продукты' },
  { id: 2, category: 'Транспорт', amount: 1000, comment: '' },
  { id: 3, category: 'Дом', amount: 1250.5, comment: 'Лампочки и батарейки' },
]

// Главная страница: заголовок, кнопка «Скрыть траты» и список карточек трат из массива spends
function App() {
  const [areSpendsVisible, setAreSpendsVisible] = useState(true)

  return (
    <main className="mx-auto w-[min(100%-32px,640px)] pt-8 pb-12">
      <h1 className="mb-5 border-b-2 border-burgundy-light pb-3 text-[1.8rem] font-extrabold text-burgundy">Расходы</h1>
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
              category={spend.category}
              amount={spend.amount}
              comment={spend.comment}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default App

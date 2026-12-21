import { useState } from 'react'
import SpendCard from './components/SpendCard.jsx'
import { getCurrentMonthLabel } from './format.js'
import './App.css'

// Главная страница: шапка и список трат
function App() {
  const [spends] = useState([
    { id: '3', category: 'Дом', amountCents: 125050, comment: 'Лампочки и батарейки', date: '2026-12-18' },
    { id: '2', category: 'Транспорт', amountCents: 100000, comment: '', date: '2026-12-17' },
    { id: '1', category: 'Еда', amountCents: 990000, comment: 'Продукты', date: '2026-12-16' },
  ])

  return (
    <main className="mx-auto w-[min(100%-32px,640px)] pt-8 pb-12">
      <header className="mb-8">
        <p className="text-sm font-bold text-muted-foreground">Личный бюджет</p>
        <h1 className="mt-1 text-3xl font-extrabold">Мои расходы</h1>
        <p className="mt-2 font-semibold">{getCurrentMonthLabel()}</p>
        <p className="mt-2 text-muted-foreground">
          Добавляйте траты — данные останутся только на этом устройстве.
        </p>
      </header>
      <section aria-labelledby="spends-title">
        <h2 id="spends-title" className="mb-4 text-xl font-bold">Список трат</h2>
        {spends.length === 0 ? (
          <p className="text-muted-foreground">Трат пока нет.</p>
        ) : (
          <div className="grid gap-3">
            {spends.map((spend) => (
              <SpendCard
                key={spend.id}
                category={spend.category}
                amountCents={spend.amountCents}
                date={spend.date}
                comment={spend.comment}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App

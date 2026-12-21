import SpendCard from './components/SpendCard.jsx'
import './App.css'

const spends = [
  { id: 1, category: 'Еда', amount: 9900, comment: 'Продукты' },
  { id: 2, category: 'Транспорт', amount: 1000, comment: '' },
  { id: 3, category: 'Дом', amount: 1250.5, comment: 'Лампочки и батарейки' },
]

// Главная страница: заголовок и список карточек трат из массива spends
function App() {
  return (
    <main className="mx-auto w-[min(100%-32px,640px)] pt-8 pb-12">
      <h1 className="mb-5 border-b-2 border-burgundy-light pb-3 text-[1.8rem] font-extrabold text-burgundy">Расходы</h1>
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
    </main>
  )
}

export default App

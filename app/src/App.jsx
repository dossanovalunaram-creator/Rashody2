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
    <main className="page">
      <h1 className="page__title">Расходы</h1>
      <section className="spend-list" aria-label="Список трат">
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

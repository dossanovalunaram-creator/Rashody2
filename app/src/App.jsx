import { useState } from 'react'
import AccountBar from './components/AccountBar.jsx'
import AddSpendDialog from './components/AddSpendDialog.jsx'
import BudgetSection from './components/BudgetSection.jsx'
import PeriodFilter from './components/PeriodFilter.jsx'
import SpendCard from './components/SpendCard.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import { getBalance, getBudgetTotal } from './budget.js'
import { getCurrentMonthLabel } from './format.js'
import { getMonthTotal, isInPeriod } from './period.js'
import { loadBudget, loadSpends, saveBudget, saveSpends } from './storage.js'
import './App.css'

const storedData = loadSpends()
const storedBudget = loadBudget()

// Главная страница: шапка, показатели месяца, список трат и бюджет
function App(props) {
  const [spends, setSpends] = useState(storedData.spends)
  const [activePeriod, setActivePeriod] = useState('all')
  const [budget, setBudget] = useState(storedBudget.budget)
  const monthTotal = getMonthTotal(spends)
  const budgetTotal = getBudgetTotal(budget)
  const balance = getBalance(budgetTotal, monthTotal)
  const visibleSpends = spends.filter((spend) => isInPeriod(spend.date, activePeriod))

  // Сохраняет новый массив в браузере и показывает его; false — не сохранилось
  function updateSpends(nextSpends) {
    const isSaved = saveSpends(nextSpends)

    if (isSaved) {
      setSpends(nextSpends)
    }

    return isSaved
  }

  // Добавляет трату из формы первой в новый массив
  function addSpend(spend) {
    const newSpend = { ...spend, id: crypto.randomUUID(), createdAt: Date.now() }

    return updateSpends([newSpend, ...spends])
  }

  // Удаляет трату: оставляет в новом массиве все остальные
  function deleteSpend(deletedSpend) {
    return updateSpends(spends.filter((spend) => spend !== deletedSpend))
  }

  // Сохраняет лимиты в браузере и показывает их; false — не сохранилось
  function updateBudget(nextBudget) {
    const isSaved = saveBudget(nextBudget)

    if (isSaved) {
      setBudget(nextBudget)
    }

    return isSaved
  }

  return (
    <main className="mx-auto w-[min(100%-32px,640px)] pt-8 pb-12">
      <AccountBar email={props.email} />
      <header className="mb-8">
        <p className="text-sm font-bold text-muted-foreground">Личный бюджет</p>
        <h1 className="mt-1 text-3xl font-extrabold">Мои расходы</h1>
        <p className="mt-2 font-semibold">{getCurrentMonthLabel()}</p>
        <p className="mt-2 text-muted-foreground">
          Добавляйте траты — данные останутся только на этом устройстве.
        </p>
      </header>
      <section className="mb-8 grid gap-3 sm:grid-cols-3" aria-label="Главные показатели текущего месяца">
        <SummaryCard label="Потрачено" amountCents={monthTotal} note="За текущий месяц" />
        <SummaryCard label="Бюджет" amountCents={budgetTotal} note="Общий лимит" />
        <SummaryCard
          label={balance.label}
          amountCents={balance.amountCents}
          note={balance.isOver ? 'Больше общего лимита' : 'Доступно для трат'}
          isWarning={balance.isOver}
        />
      </section>
      <section aria-labelledby="spends-title">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="spends-title" className="text-xl font-bold">Список трат</h2>
          <AddSpendDialog onAdd={addSpend} />
        </div>
        <PeriodFilter activePeriod={activePeriod} onChange={setActivePeriod} />
        {(storedData.hasError || storedBudget.hasError) && (
          <p className="mb-4 text-destructive" role="alert">
            Не удалось прочитать данные, сохранённые в браузере.
          </p>
        )}
        {visibleSpends.length === 0 ? (
          <p className="text-muted-foreground">
            {spends.length === 0 ? 'Трат пока нет.' : 'За выбранный период трат нет.'}
          </p>
        ) : (
          <div className="grid gap-3">
            {visibleSpends.map((spend) => (
              <SpendCard
                key={spend.id}
                category={spend.category}
                amountCents={spend.amountCents}
                date={spend.date}
                comment={spend.comment}
                onDelete={() => deleteSpend(spend)}
              />
            ))}
          </div>
        )}
      </section>
      <div className="mt-8">
        <BudgetSection budget={budget} spends={spends} onSave={updateBudget} />
      </div>
    </main>
  )
}

export default App

import { useEffect, useState } from 'react'
import AccountBar from './components/AccountBar.jsx'
import AddSpendDialog from './components/AddSpendDialog.jsx'
import BudgetSection from './components/BudgetSection.jsx'
import LoadError from './components/LoadError.jsx'
import PeriodFilter from './components/PeriodFilter.jsx'
import SpendCard from './components/SpendCard.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import { getBalance, getBudgetTotal } from './budget.js'
import { getCurrentMonthLabel } from './format.js'
import { getMonthTotal, isInPeriod } from './period.js'
import { fetchSpends, removeSpend, saveSpend } from './spends.js'
import { loadBudget, saveBudget } from './storage.js'
import './App.css'

const storedBudget = loadBudget()

// Главная страница: шапка, показатели месяца, список трат и бюджет
function App(props) {
  const [spends, setSpends] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')
  const [loadAttempt, setLoadAttempt] = useState(1)
  const [activePeriod, setActivePeriod] = useState('all')
  const [budget, setBudget] = useState(storedBudget.budget)
  const monthTotal = getMonthTotal(spends)
  const budgetTotal = getBudgetTotal(budget)
  const balance = getBalance(budgetTotal, monthTotal)
  const visibleSpends = spends.filter((spend) => isInPeriod(spend.date, activePeriod))

  // Загружает траты из базы при открытии страницы и после «Повторить»
  useEffect(() => {
    let isActive = true

    fetchSpends().then((loadedSpends) => {
      if (isActive) {
        setSpends(loadedSpends ?? [])
        setLoadStatus(loadedSpends === null ? 'error' : 'ready')
      }
    })

    return () => {
      isActive = false
    }
  }, [loadAttempt])

  // Загружает траты ещё раз после ошибки
  function retryLoad() {
    setLoadStatus('loading')
    setLoadAttempt(loadAttempt + 1)
  }

  // Сохраняет трату в базе и показывает её первой; false — не сохранилось
  async function addSpend(spend) {
    const newSpend = { ...spend, createdAt: Date.now() }
    const isSaved = await saveSpend(newSpend)

    if (isSaved) {
      setSpends((currentSpends) => [newSpend, ...currentSpends.filter((item) => item.id !== newSpend.id)])
    }

    return isSaved
  }

  // Удаляет трату из базы и с экрана; false — не удалилась
  async function deleteSpend(id) {
    const isDeleted = await removeSpend(id)

    if (isDeleted) {
      setSpends((currentSpends) => currentSpends.filter((spend) => spend.id !== id))
    }

    return isDeleted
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
          Добавляйте траты — они доступны на всех ваших устройствах после входа.
        </p>
      </header>
      {loadStatus === 'loading' && <p className="text-muted-foreground" role="status">Загружаем траты…</p>}
      {loadStatus === 'error' && <LoadError onRetry={retryLoad} />}
      {loadStatus === 'ready' && (
        <>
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
            {storedBudget.hasError && (
              <p className="mb-4 text-destructive" role="alert">
                Не удалось прочитать лимиты, сохранённые в браузере.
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
                    onDelete={() => deleteSpend(spend.id)}
                  />
                ))}
              </div>
            )}
          </section>
          <div className="mt-8">
            <BudgetSection budget={budget} spends={spends} onSave={updateBudget} />
          </div>
        </>
      )}
    </main>
  )
}

export default App

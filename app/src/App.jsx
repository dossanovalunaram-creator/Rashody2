import { useEffect, useState } from 'react'
import AccountBar from './components/AccountBar.jsx'
import AddSpendDialog from './components/AddSpendDialog.jsx'
import BudgetSection from './components/BudgetSection.jsx'
import LoadError from './components/LoadError.jsx'
import PeriodFilter from './components/PeriodFilter.jsx'
import SpendCard from './components/SpendCard.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import TransferOffer from './components/TransferOffer.jsx'
import { getBalance, getBudgetTotal } from './budget.js'
import { getCurrentMonthLabel } from './format.js'
import { getMonthTotal, isInPeriod } from './period.js'
import { copyBudget, fetchBudget, saveBudget } from './limits.js'
import { copySpends, fetchSpends, removeSpend, saveSpend } from './spends.js'
import { isTransferAnswered, loadBudget, loadSpends, rememberTransferAnswer } from './storage.js'
import './App.css'

// Главная страница: шапка, показатели месяца, список трат и бюджет
function App(props) {
  const [spends, setSpends] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')
  const [loadAttempt, setLoadAttempt] = useState(1)
  const [activePeriod, setActivePeriod] = useState('all')
  const [budget, setBudget] = useState({})
  const [browserSpends] = useState(() => loadSpends().spends)
  const [browserBudget] = useState(() => loadBudget().budget)
  const [isAnswered, setIsAnswered] = useState(isTransferAnswered)
  const canCopyBudget = Object.keys(browserBudget).length > 0 && Object.keys(budget).length === 0
  const hasTransferOffer = !isAnswered && (browserSpends.length > 0 || canCopyBudget)
  const monthTotal = getMonthTotal(spends)
  const budgetTotal = getBudgetTotal(budget)
  const balance = getBalance(budgetTotal, monthTotal)
  const visibleSpends = spends.filter((spend) => isInPeriod(spend.date, activePeriod))

  // Загружает траты и лимиты из базы при открытии страницы и после «Повторить»
  useEffect(() => {
    let isActive = true

    Promise.all([fetchSpends(), fetchBudget()]).then(([loadedSpends, loadedBudget]) => {
      if (isActive) {
        setSpends(loadedSpends ?? [])
        setBudget(loadedBudget ?? {})
        setLoadStatus(loadedSpends === null || loadedBudget === null ? 'error' : 'ready')
      }
    })

    return () => {
      isActive = false
    }
  }, [loadAttempt])

  // Загружает данные ещё раз после ошибки или переноса
  function retryLoad() {
    setLoadStatus('loading')
    setLoadAttempt(loadAttempt + 1)
  }

  // Запоминает ответ и убирает предложение о переносе
  function closeTransferOffer() {
    rememberTransferAnswer()
    setIsAnswered(true)
  }

  // Копирует траты и лимиты из браузера в базу; false — не получилось
  async function transferData() {
    const isCopied =
      (await copySpends(browserSpends)) &&
      (!canCopyBudget || (await copyBudget(props.userId, browserBudget)))

    if (isCopied) {
      closeTransferOffer()
      retryLoad()
    }

    return isCopied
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

  // Сохраняет лимиты в базе и показывает их; false — не сохранилось
  async function updateBudget(nextBudget) {
    const isSaved = await saveBudget(props.userId, nextBudget)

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
          {hasTransferOffer && (
            <TransferOffer
              spendCount={browserSpends.length}
              onTransfer={transferData}
              onDecline={closeTransferOffer}
            />
          )}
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

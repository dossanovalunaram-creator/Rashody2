import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import BudgetCategory from './BudgetCategory.jsx'
import BudgetDialog from './BudgetDialog.jsx'
import { BUDGET_FIELDS, getCategorySpent } from '../budget.js'

// Раздел «Бюджет месяца»: категории с лимитами и окно настройки
function BudgetSection(props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle><h2 className="text-xl font-bold">Бюджет месяца</h2></CardTitle>
        <CardDescription>Лимиты по категориям на каждый месяц.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <BudgetDialog budget={props.budget} onSave={props.onSave} />
        <ul className="grid gap-4">
          {BUDGET_FIELDS.map((field) => (
            <BudgetCategory
              key={field.id}
              category={field.category}
              limitCents={BigInt(props.budget[field.id] ?? 0)}
              spentCents={getCategorySpent(props.spends, field.category)}
            />
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export default BudgetSection

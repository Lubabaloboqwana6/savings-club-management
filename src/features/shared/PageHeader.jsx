import { useLocation } from 'react-router-dom'
import { Hammer } from 'lucide-react'
import { EmptyState } from '../../components/ui/EmptyState'
import { Card, CardHeader, CardBody } from '../../components/ui/Card'

/** Placeholder page shown for routes whose screens are built in later phases. */
export function PlaceholderPage({ title, description }) {
  const location = useLocation()
  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} />
      <Card>
        <CardBody className="py-2">
          <EmptyState
            icon={Hammer}
            title="This screen is planned for the next build phase"
            message={`The "${title}" screen will be implemented after the design system and navigation are approved. Current route: ${location.pathname}`}
          />
        </CardBody>
      </Card>
    </div>
  )
}

export function PageHeader({ title, description, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
        {description && <p className="mt-0.5 text-sm text-slate-500 max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  )
}

import { ReportsManagement } from '@/components/dashboard-members/report-management'
import DashboardLayout from '@/components/layouts/dashboard-layout'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/reports')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <DashboardLayout>
        <ReportsManagement />
      </DashboardLayout>
    </>
  )
}

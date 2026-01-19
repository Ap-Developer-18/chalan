import React from 'react'
import WelcomeCard from '../common/welcome-card'
import { Service } from '@/types/purchase-service-card'
import PurchaseServicesCard from './purchase-service-card'
import { DataTable } from '../ui/data-table'
import { data } from '../data/dummy'
import { columns } from '../table/dummy'
import { Card } from '../ui/card'
import { purchaseServices } from '@/data/purchase-services'

const DashboardMembers: React.FC = () => {
  const handleBuyService = (service: Service): void => {
    console.log('Buying service:', service)
  }

  return (
    <div>
      <WelcomeCard
        title="Welcome back, Jhon!"
        desc="Find all of your services request and transaction histories here. "
        image="/images/welcome-back-dashboard.png"
      />
      <Card className="px-6 mt-6">
        <DataTable data={data} columns={columns} title="Hello" />
      </Card>
      <PurchaseServicesCard
        services={purchaseServices}
        title="Purchase services with your Bitpoints"
        showSearch={true}
        showViewToggle={true}
        defaultViewMode="grid"
        highlightedIndex={1}
        onBuyService={handleBuyService}
      />
    </div>
  )
}

export default DashboardMembers

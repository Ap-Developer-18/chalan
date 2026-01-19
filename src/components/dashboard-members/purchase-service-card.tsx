import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Grid3x3, List } from 'lucide-react'
import {
  PurchaseServicesCardProps,
  Service,
  ViewMode,
} from '@/types/purchase-service-card'
import { ServiceCard } from '../common/service-card'
import { DataTable } from '../ui/data-table'
import { purchaseServices } from '@/data/purchase-services'
import { purchaseServicesColumns } from '../table/members-dashboard/purchase-services'

const PurchaseServicesCard: React.FC<PurchaseServicesCardProps> = ({
  services = [],
  title,
  showSearch,
  showViewToggle,
  defaultViewMode,
  highlightedIndex,
  onBuyService,
  onSearch,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>(defaultViewMode)
  const [searchTerm, setSearchTerm] = useState<string>('')

  const handleSearch = (value: string): void => {
    setSearchTerm(value)
    onSearch?.(value)
  }

  const filteredServices: Service[] = searchTerm
    ? services.filter(
        (service) =>
          service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.provider.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : services

  return (
    <Card className="p-6 mt-6">
      <div className="w-full">
        <div className="mb-8">
          <h1 className="text-lg font-semibold text-title-color mb-4">
            {title}
          </h1>

          <div className="flex items-center justify-between gap-4 mb-6">
            {showSearch && (
              <div className="relative max-w-107.5 flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search services"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            )}

            {showViewToggle && (
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className={viewMode === 'grid' ? ' ' : ''}
                >
                  <Grid3x3 className="w-5 h-5" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                  className={viewMode === 'list' ? ' ' : ''}
                >
                  <List className="w-5 h-5" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {filteredServices.length > 0 ? (
          <>
            {viewMode === 'grid' && (
              <div
                className={`grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3`}
              >
                {filteredServices.map((service, index) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    isHighlighted={index === highlightedIndex}
                    onBuyNow={onBuyService}
                  />
                ))}
              </div>
            )}
            {viewMode === 'list' && (
              <>
                <DataTable
                  columns={purchaseServicesColumns}
                  data={purchaseServices}
                />
              </>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No services found</p>
          </div>
        )}
      </div>
    </Card>
  )
}

export default PurchaseServicesCard

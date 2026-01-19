import { CategoryLabel } from '@/components/label/category-label'
import { Button } from '@/components/ui/button'
import { Service } from '@/types/purchase-service-card'
import { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown } from 'lucide-react'

export const purchaseServicesColumns: ColumnDef<Service>[] = [
  {
    accessorKey: 'category',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Category
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const category = row.getValue('category') as string
      return <CategoryLabel category={category} />
    },
  },
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Service
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue('name')}</div>
    ),
  },
  {
    accessorKey: 'provider',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Service provider
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const provider = row.getValue('provider') as string
      const providerType = row.original.providerType
      return (
        <div className="flex items-center gap-2">
          <img className="size-10" src="/images/aws.png" alt="aws image" />
          <div>
            <div className="font-medium text-sm">{provider}</div>
            <div className="text-xs text-muted-foreground">{providerType}</div>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'price',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Price
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const price = row.getValue('price') as number
      return (
        <div className="flex items-center gap-1">
          <div className="flex items-center justify-center w-5 h-5 bg-primary rounded-full">
            <span className="text-xs font-bold text-white">B</span>
          </div>
          <span className="font-semibold">{price}</span>
        </div>
      )
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: () => {
      return (
        <Button variant="default" size="sm">
          Buy Now
        </Button>
      )
    },
  },
]

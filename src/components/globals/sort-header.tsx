import { cn } from '@/lib/utils'
import { ArrowUpDown, type LucideIcon } from 'lucide-react'
import type { Column } from '@tanstack/react-table'

const SortHeader = ({
  label,
  className,
  icon: Icon,
  column,
  enableSorting = true,
}: {
  label: string
  className?: string
  icon?: LucideIcon
  column?: Column<any, any>
  enableSorting?: boolean
}) => {
  return (
    <div
      className={cn(
        'text-sm flex items-center text-slate-600 font-semibold hover:text-foreground cursor-pointer',
        { 'text-blue-500': column?.getIsFiltered() },
        className,
      )}
      onClick={() =>
        enableSorting && column?.toggleSorting(column.getIsSorted() === 'asc')
      }
    >
      {label}
      {column && enableSorting && <ArrowUpDown className="ml-2 h-4 w-4" />}
      {Icon && <Icon className="ml-2 h-4 w-4" />}
    </div>
  )
}

export default SortHeader

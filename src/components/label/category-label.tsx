import { categoryLabels } from '@/types/purchase-service-card'

interface CategoryLabelProps {
  category: string
}

export const CategoryLabel = ({ category }: CategoryLabelProps) => {
  return (
    <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-600">
      {categoryLabels[category] ?? category}
    </span>
  )
}

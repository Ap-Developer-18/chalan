export const categoryLabels: Record<string, string> = {
  Storage: 'Storage',
  Hosting: 'Hosting',
  Networking: 'Networking',
  Database: 'Database',
  Backup: 'Backup',
  Security: 'Security',
  Analytics: 'Analytics',
  'Load Balancing': 'Load Balancing',
}

export interface Service {
  id: number
  category: string
  name: string
  provider: string
  providerType: string
  description: string
  price: number
}

export interface PurchaseServicesCardProps {
  services?: Service[]
  title: string
  showSearch?: boolean
  showViewToggle?: boolean
  defaultViewMode?: 'grid' | 'list'
  highlightedIndex?: number
  onBuyService?: (service: Service) => void
  onSearch?: (searchTerm: string) => void
}

export interface ServiceCardProps {
  service: Service
  isHighlighted: boolean
  onBuyNow?: (service: Service) => void
}

export interface WelcomeCardProps {
  title: string
  desc: string
  image: string
}

export type ViewMode = 'grid' | 'list' | undefined

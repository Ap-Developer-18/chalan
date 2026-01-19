import { ServiceCardProps } from '@/types/purchase-service-card'
import { Card, CardContent } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  isHighlighted,
  onBuyNow,
}) => (
  <Card
    className={`transition-all bg-[#F9FAFB] border border-[#E4E7EC] shadow-none hover:shadow-lg ${isHighlighted ? 'border-primary' : ''}`}
  >
    <CardContent>
      <Badge className="bg-primary/10 font-medium text-primary text-xs">
        {service.category}
      </Badge>

      <h3 className="text-title-color font-medium text-xl my-2">
        {service.name}
      </h3>

      <div className="flex items-start gap-3 mb-4">
        <img className="size-10" src="/images/aws.png" alt="aws image" />
        <div>
          <p className="font-medium color-title-color text-xs">
            {service.provider}
          </p>
          <p className="text-xs text-secondary-text-color">
            {service.providerType}
          </p>
        </div>
      </div>
      <div className="h-px w-full my-5 border border-border"></div>
      <p className="text-sm text-secondary-text-color font-normal">
        {service.description}
      </p>

      <div className="flex items-center justify-between mt-5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="text-2xl text-title-color font-bold">
            {service.price}
          </span>
        </div>
        <Button size={'lg'} onClick={() => onBuyNow?.(service)}>
          Buy Now
        </Button>
      </div>
    </CardContent>
  </Card>
)

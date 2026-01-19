import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Mail } from 'lucide-react'
import { WhatsAppIcon } from '../common/icons'

const supportItems = [
  {
    id: 'email',
    icon: Mail,
    title: 'support@ness.cloud',
    subtitle: 'Email us',
  },
  {
    id: 'phone',
    icon: WhatsAppIcon,
    title: '+1123 456 7890',
    subtitle: 'Call / WhatsApp',
  },
]

const SupportCards = () => {
  return (
    <Card className="w-full rounded-2xl p-5 max-w-179 mx-auto shadow-none">
      <CardTitle className="text-lg font-semibold leading-1">Support</CardTitle>
      <CardContent className="grid grid-cols-1 @lg:grid-cols-2 gap-4 p-0 ">
        {supportItems.map(({ id, icon: Icon, title, subtitle }) => (
          <div key={id} className="flex  flex-col gap-4 rounded-xl border p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-muted">
              <Icon className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xl font-semibold">{title}</p>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default SupportCards

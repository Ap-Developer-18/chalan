import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Accordion } from '@/components/ui/accordion'
import FaqItem from './faq-item'

const faqs = [
  {
    id: 'item-1',
    question: 'What if my transaction is failed?',
    answer:
      "You can try again or contact us if the issue still arises. We'll check any technical error.",
  },
  {
    id: 'item-2',
    question: 'What if my transaction is failed?',
    answer:
      "You can try again or contact us if the issue still arises. We'll check any technical error.",
  },
  {
    id: 'item-3',
    question: 'What if my transaction is failed?',
    answer:
      "You can try again or contact us if the issue still arises. We'll check any technical error.",
  },
  {
    id: 'item-4',
    question: 'What if my transaction is failed?',
    answer:
      "You can try again or contact us if the issue still arises. We'll check any technical error.",
  },
  {
    id: 'item-5',
    question: 'What if my transaction is failed?',
    answer:
      "You can try again or contact us if the issue still arises. We'll check any technical error.",
  },
]

const Faqs = () => {
  return (
    <Card className="w-full rounded-2xl p-5 max-w-179 mx-auto shadow-none bg-white">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">FAQs</CardTitle>
      </CardHeader>

      <CardContent>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq) => (
            <FaqItem key={faq.id} {...faq} />
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}

export default Faqs

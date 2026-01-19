import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { Plus, Minus } from 'lucide-react'

type FaqItemProps = {
  id: string
  question: string
  answer: string
}

const FaqItem = ({ id, question, answer }: FaqItemProps) => {
  return (
    <AccordionItem
      value={id}
      className="group rounded-xl border px-4 bg-[#F9FAFB]"
    >
      <AccordionTrigger className="flex items-center justify-between text-left text-sm font-medium hover:no-underline [&>svg]:hidden">
        <span>{question}</span>
        <span className="ml-4 shrink-0">
          <Plus className="h-4 w-4 group-data-[state=open]:hidden" />
          <Minus className="h-4 w-4 hidden group-data-[state=open]:block" />
        </span>
      </AccordionTrigger>

      <AccordionContent className="text-sm text-muted-foreground">
        {answer}
      </AccordionContent>
    </AccordionItem>
  )
}

export default FaqItem

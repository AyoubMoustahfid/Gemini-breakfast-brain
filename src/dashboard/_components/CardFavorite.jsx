import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { PlusIcon } from "lucide-react"
import DishSvg from "../../assets/DishSvg"

export default function CardFavorite({ index, children, title }) {
    return (
        <Accordion
            type="single"
            collapsible
            className="w-full space-y-2"
            defaultValue={`item-1`}
        >
            <AccordionItem
                value={`item-${index + 1}`}
                className="rounded-md border! px-4 py-2">
                <AccordionPrimitive.Header className='flex'>
                    <AccordionPrimitive.Trigger
                        data-slot='accordion-trigger'
                        className='focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-center justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-state=open]>svg]:rotate-180 [&[data-state=open]>svg>path:last-child]:rotate-90 [&[data-state=open]>svg>path:last-child]:opacity-0'
                    >
                        <span className='flex items-center gap-4'>
                            <span
                                className='flex size-10 shrink-0 items-center justify-center rounded-full border'
                                aria-hidden='true'
                            >
                                <DishSvg className='size-6' />
                            </span>
                            <span className='flex flex-col space-y-0.5'>
                                <span>{title}</span>
                            </span>
                        </span>
                        <PlusIcon className='text-muted-foreground pointer-events-none size-4 shrink-0 transition-transform duration-200' />
                    </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                    {children}
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}
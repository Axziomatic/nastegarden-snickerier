'use client'

import { useSearchParams } from 'next/navigation'
import { InquiryForm, type InquiryFormProps } from './InquiryForm'

/**
 * Förväljer möbeltyp och träslag från adressen, t.ex. /bestallning?typ=matsalsbord&virke=ek
 * (länkarna "Beställ i ek" och "Vill du ha något liknande?").
 */
export function PrefilledInquiryForm(props: Omit<InquiryFormProps, 'prefill'>) {
  const params = useSearchParams()
  const typeSlug = params.get('typ')
  const woodSlug = params.get('virke')

  return (
    <InquiryForm
      {...props}
      prefill={{
        furnitureType: props.furnitureTypes.find((type) => type.slug === typeSlug)?.id,
        woodPreference: props.woodTypes.find((wood) => wood.slug === woodSlug)?.id,
      }}
    />
  )
}

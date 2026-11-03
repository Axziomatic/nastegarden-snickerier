'use server'

import { submitInquiry, type InquiryState } from '@/lib/inquiry'

export async function sendInquiry(_previous: InquiryState, formData: FormData) {
  return submitInquiry(formData)
}

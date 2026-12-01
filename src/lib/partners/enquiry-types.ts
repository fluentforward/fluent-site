export type PartnerInterest = 'Referral' | 'White label' | 'Not sure yet'

export type PartnerEnquiryInput = {
  name: string
  email: string
  phone: string
  company: string
  website: string
  firmDescription: string
  clientBase: string
  interest: PartnerInterest
  message: string
  companyFax: string
  formLoadedAt: number
}

export type PartnerEnquiryFieldErrors = Partial<
  Record<
    | 'name'
    | 'email'
    | 'phone'
    | 'company'
    | 'website'
    | 'firmDescription'
    | 'clientBase'
    | 'interest'
    | 'message'
    | 'form',
    string
  >
>

export type PartnerEnquiryValidationResult =
  | { ok: true; data: PartnerEnquiryInput }
  | { ok: false; honeypot: true }
  | { ok: false; errors: PartnerEnquiryFieldErrors; status: number }
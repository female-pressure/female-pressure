// a member's booking contact as the app handles it. the member queries build it
// as json, so its keys are chosen there rather than taken from columns.
export interface BookingContact {
  region: string | null
  name: string | null
  email: string | null
  webLink: string | null
  phone: string | null
}

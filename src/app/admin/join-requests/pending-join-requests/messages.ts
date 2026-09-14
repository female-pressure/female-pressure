// The approval text lives in the shared composer at "@/email/ApproveEmail"
// (the account-creation link must be server-owned). The standard decline has
// no link to protect, so its whole body stays here as one editable field. The
// greeting is prepended in JoinRequestDetail and stays editable; the sign-off
// comes from ADMIN_SIGNOFF.

import { ADMIN_SIGNOFF } from "@/email/signature"

export const DECLINE_BODY_DEFAULT = `thank you for your application! as stated in our description, female:pressure is a network and database dedicated to women, non-binary, transgender, and gender-diverse artists in electronic music. since we focus on addressing gender imbalance, we do not list cis-male artists at this time.

we appreciate your understanding and your support. if you’d like to stay connected with our work, please follow our social channels or join our facebook group. you can find links to our channels in the footer at femalepressure.net.

${ADMIN_SIGNOFF}`

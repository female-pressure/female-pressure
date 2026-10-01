// the approval text lives in the shared composer (its account-creation link
// must be server-owned); the decline has no link, so its body stays here

import { ADMIN_SIGNOFF } from "@/email/signature"

export const DECLINE_BODY_DEFAULT = `thank you for your application! as stated in our description, female:pressure is a network and database dedicated to women, non-binary, transgender, and gender-diverse artists in electronic music. since we focus on addressing gender imbalance, we do not list cis-male artists at this time.

we appreciate your understanding and your support. if you’d like to stay connected with our work, please follow our social channels or join our facebook group. you can find links to our channels in the footer at femalepressure.net.

${ADMIN_SIGNOFF}`

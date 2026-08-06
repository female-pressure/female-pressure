// The approval-email text now lives in the shared composer at
// "@/email/ApproveEmail" (the account-creation link must be server-owned, so it
// cannot live in a client-editable template anymore). The decline message has
// no link to protect, so it stays here — but only the body: the greeting is
// composed from the shared greeting() helper and shown fixed in the UI, exactly
// like the approve side.

export const DECLINE_BODY_DEFAULT = `thank you for your application! as stated in our description, female:pressure is a network and database dedicated to women, non-binary, transgender, and gender-diverse artists in electronic music. since we focus on addressing gender imbalance, we do not list cis-male artists at this time.

we appreciate your understanding and your support. if you’d like to stay connected with our work, please follow our social channels or join our facebook group. you can find links to our channels in the footer at femalepressure.net.

all the best,
your f:p admin squad`

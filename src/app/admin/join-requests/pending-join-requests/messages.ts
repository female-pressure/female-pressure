const acceptMessageTemplate = (
  first_name: string,
  linkValidity: string
) => `dear ${first_name},

thank you very much for your application and welcome to our network!

please create your account using the link below:
[create account link]

this link will remain valid for ${linkValidity}.

once your account is created, you will be able to complete your profile on the female:pressure website.

all the best,
your f:p admin squad`

const declineMessageTemplate = (first_name: string) => `dear ${first_name},

thank you for your application! as stated in our description, female:pressure is a network and database dedicated to women, non-binary, transgender, and gender-diverse artists in electronic music. since we focus on addressing gender imbalance, we do not list cis-male artists at this time.

we appreciate your understanding and your support. if you’d like to stay connected with our work, please follow our social channels or join our facebook group. you can find links to our channels in the footer at femalepressure.net.

all the best,
your f:p admin squad`

export { acceptMessageTemplate, declineMessageTemplate }

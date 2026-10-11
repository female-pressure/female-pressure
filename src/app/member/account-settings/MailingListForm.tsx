import Link from "next/link"

import { useResettableActionState } from "@/hooks/action"

import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import SubmitButton from "@/components/form/SubmitButton"
import { subscribeToMailingList } from "./actions"
import { initState } from "."

import styles from "@/components/form/Form.module.scss"

const MailingListForm = ({ isAdminOnly }: { isAdminOnly: boolean }) => {
  const [state, formAction, pending, reset] = useResettableActionState(
    subscribeToMailingList,
    initState()
  )

  return (
    <form action={formAction} className={styles.formWrapper} noValidate>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label className={styles.label}>mailing list</label>
          <InfoBubble>
            the mailing list is our main space for updates, discussions,
            opportunities, and announcements among members.
            <br /> <br />
            if you’d like to join, click the button below.
            <br /> <br />
            an admin will add the email associated with your account, and you’ll
            receive a welcome email once subscribed.
            <br /> <br />
            you can unsubscribe anytime.
          </InfoBubble>
        </div>
        <SubmitButton
          value="request subscription"
          disabled={pending}
          className={styles.buttonOnly}
        />
        {!isAdminOnly && (
          <p className={styles.discordInvite}>
            female:pressure members are also welcome to join our{" "}
            <Link
              href="https://discord.gg/vUP6rxYUTH"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://discord.gg/vUP6rxYUTH"
            >
              discord community server
            </Link>
            .
          </p>
        )}
      </div>

      <FormFlash
        errorMessage={state.error}
        warningMessage={state.warning}
        success={state.success}
        reset={reset}
      >
        subscription request submitted
      </FormFlash>
    </form>
  )
}

export default MailingListForm

"use client"

import { useState } from "react"
import classnames from "classnames"

import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"

import { logOutOtherDevices } from "./actions"

import styles from "@/components/form/Form.module.scss"

const LogOutOtherDevicesForm = () => {
  const [confirming, setConfirming] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | undefined>(undefined)
  const [done, setDone] = useState<string | null>(null)

  function reset() {
    setDone(null)
    setError(undefined)
  }

  async function handleLogOut() {
    setPending(true)
    setError(undefined)

    const result = await logOutOtherDevices()

    if (result.success) {
      const count = result.count ?? 0
      setDone(
        count === 0
          ? "no other device was logged in"
          : count === 1
            ? "one other device was logged out"
            : `${count} other devices were logged out`
      )
    } else {
      setError(result.error ?? "the other devices could not be logged out")
    }

    setConfirming(false)
    setPending(false)
  }

  return (
    <div className={styles.formWrapper}>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label className={styles.label}>
            {confirming ? "confirm log out" : "other devices"}
          </label>
          <InfoBubble>
            ends your session everywhere else: a borrowed laptop, a phone you no
            longer have, a browser you forgot to log out of. you stay logged in
            here, and your password does not change.
          </InfoBubble>
        </div>

        {!confirming ? (
          <button
            type="button"
            disabled={pending}
            className={classnames(styles.submitButton, styles.buttonOnly)}
            onClick={() => {
              reset()
              setConfirming(true)
            }}
          >
            log out other devices
          </button>
        ) : (
          <>
            <label className={styles.label}>
              are you sure you want to log out on all other devices? you stay
              logged in here, and your password stays the same.
            </label>
            <button
              type="button"
              disabled={pending}
              className={classnames(
                styles.submitButton,
                styles.accountSettings
              )}
              onClick={handleLogOut}
            >
              yes, log out other devices
            </button>
            <button
              type="button"
              disabled={pending}
              className={classnames(
                styles.submitButton,
                styles.secondary,
                styles.accountSettings,
                styles.stacked
              )}
              onClick={() => setConfirming(false)}
            >
              no, stay logged in
            </button>
          </>
        )}
      </div>

      <FormFlash errorMessage={error} success={done !== null} reset={reset}>
        {done ?? ""}
      </FormFlash>
    </div>
  )
}

export default LogOutOtherDevicesForm

"use client"

import type { Member } from "@/interfaces/models/members"

import React, { useState, useEffect, useRef } from "react"

import Image from "next/image"
import { useFormStatus } from "react-dom"
import { updateProfile } from "./actions"

import SubmitButton from "@/app/components/form/SubmitButton"
import InfoBubble from "../../components/member/InfoBubble"

import clearSymbol from "../../../../public/symbols/clearSymbol.svg"

import styles from "./AccountSettingsForm.module.scss"
import formStyles from "../../styles/form.module.scss"

interface AccountSettingsFormProps {
  profile: Member
}

const AccountSettingsForm = ({ profile }: AccountSettingsFormProps) => {
  const [formData, setFormData] = useState<Member>({
    ...profile,
  })

  return (
    <div>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label htmlFor="email" className={styles.labelTop}>
            email*
          </label>
          <InfoBubble>
            this is the email associated with your account. if you want to
            change it, please go to your account settings. <br />
            you can choose whether you want to disclose your email address to
            other members [default setting], or only to the admins [private], or
            whether to show it publicly in the contact section of your public
            profile.
          </InfoBubble>
        </div>
        <p style={{ fontWeight: "bold" }}>{formData.email}</p>
      </div>
    </div>
  )
}

export default AccountSettingsForm

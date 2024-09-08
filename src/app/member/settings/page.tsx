"use server"

import React from "react"
import { auth } from "../../auth"
import { fetchMemberByEmail } from "../../../db/models/memberModel"
import style from "./page.module.scss"

const MemberSettingsPage = async () => {
  const session = await auth()
  if (!session || !session.user || !session.user.email) {
    return null
  }
  const member = await fetchMemberByEmail(session.user.email)
  if (!member) {
    return null
  }

  return (
    <div>
      <h1>member settings</h1>
      <div className={style.memberSettings}>
        <div>email</div>
        <div
          className={
            member.disclose_email ? style.disclosed : style.undisclosed
          }
        >
          {member.email}
        </div>
        <div>first name</div>
        <div
          className={
            member.disclose_first_name ? style.disclosed : style.undisclosed
          }
        >
          {member.first_name}
        </div>
        <div>last name</div>
        <div
          className={
            member.disclose_last_name ? style.disclosed : style.undisclosed
          }
        >
          {member.last_name}
        </div>
        <div>nickname</div>
        <div
          className={
            member.disclose_nickname ? style.disclosed : style.undisclosed
          }
        >
          {member.nickname}
        </div>
        <div>phone</div>
        <div
          className={
            member.disclose_phone ? style.disclosed : style.undisclosed
          }
        >
          {member.phone}
        </div>
        <div>pronouns</div>
        <div
          className={
            member.disclose_pronouns ? style.disclosed : style.undisclosed
          }
        >
          {member.pronouns}
        </div>
        <div>blurb</div>
        <div>{member.blurb}</div>
        {member.special_gender ? (
          <>
            <div>gender explain</div>
            <div>{member.gender_explain}</div>
          </>
        ) : null}
      </div>
    </div>
  )
}

export default MemberSettingsPage

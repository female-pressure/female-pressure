/*
 * userModel.js
 * Functions to handle interactions between data model and returned data
 */
import { User } from '../../interfaces/User';
import { runQuery } from '../db';

/**********************************************************************
 * get user login data from the database
 *********************************************************************/
const login = async function (
  email: string,
  password: string
): Promise<User[]> {
  const queryString = `
    SELECT email
         , admin_status as adminStatus
         , member_status as memberStatus
      FROM members
     WHERE email = $1
       AND member_status > 'applicant'
       AND pw_hash = fp_admin.crypt($2, pw_hash)
  `;
  const filter = [email, password];
  return await runQuery(queryString, filter);
};

const adminLogin = async function (password: string, email: string) {
  const queryString = `
    SELECT email
      FROM members
     WHERE email = $1
       AND admin_status >= 'admin'
       AND pw_hash = fp_admin.crypt($2, pw_hash)
  `;
  const filter = [password, email];
  return await runQuery(queryString, filter);
};

export { login, adminLogin };

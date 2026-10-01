import { sessionEndedError } from "@/lib/validation/errorMessages"

// what the admin server actions and routes answer without a session
export const notLoggedInProblem = sessionEndedError

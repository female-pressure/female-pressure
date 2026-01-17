import Cookies from "js-cookie"

const messageKey = "global-flash-message"

function setGlobalFlashMessage(message: string) {
  Cookies.set(messageKey, message)
}

const getGlobalFlashMessage = () => Cookies.get(messageKey)

const clearGlobalFlashMessage = () => Cookies.remove(messageKey)

export { clearGlobalFlashMessage, getGlobalFlashMessage, setGlobalFlashMessage }

interface SlugPreview {
  slug: string
  notice: string | null
  // not the name's fault: shown in the flash
  error: string | null
  // the name itself: shown under the field
  displayNameError: string | null
  // the create-account link no longer matches
  linkLost?: true
}

export default SlugPreview

/** Uploads an image to imgBB and returns the hosted URL. */
export async function uploadAvatar(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY
  if (!key) {
    throw new Error("Image upload is not configured.")
  }

  const formData = new FormData()
  formData.append("image", file)

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
    method: "POST",
    body: formData,
  })
  const body = await response.json().catch(() => null)
  const url = body?.data?.url

  if (!response.ok || typeof url !== "string") {
    throw new Error("Could not upload the image. Please try again.")
  }

  return url
}

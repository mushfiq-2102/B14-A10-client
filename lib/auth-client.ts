import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"

// The web app proxies /api/* to the API server, so auth calls stay same-origin.
export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        bloodGroup: { type: "string" },
        district: { type: "string" },
        upazila: { type: "string" },
      },
    }),
  ],
})

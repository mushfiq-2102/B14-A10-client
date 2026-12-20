import { redirect } from "next/navigation"

import { SignUpForm } from "@/components/site/sign-up-form"
import { safeReturnPath } from "@/lib/auth-redirect"
import { getServerSession } from "@/lib/session"

export const metadata = {
  title: "Join as a donor — LifeDrop",
}

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string | string[] }>
}) {
  const returnTo = safeReturnPath((await searchParams).redirect)

  if (await getServerSession()) {
    redirect(returnTo)
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="section-title">Join as a donor</h1>
      <p className="section-lead">
        Create your account to donate blood, request blood, and support the
        community.
      </p>
      <div className="mt-8 rounded-2xl border bg-white p-6">
        <SignUpForm returnTo={returnTo} />
      </div>
    </section>
  )
}

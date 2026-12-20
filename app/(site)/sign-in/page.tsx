import { redirect } from "next/navigation"

import { SignInForm } from "@/components/site/sign-in-form"
import { safeReturnPath } from "@/lib/auth-redirect"
import { getServerSession } from "@/lib/session"

export const metadata = {
  title: "Login — LifeDrop",
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string | string[] }>
}) {
  const returnTo = safeReturnPath((await searchParams).redirect)

  if (await getServerSession()) {
    redirect(returnTo)
  }

  return (
    <section className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <h1 className="section-title">Welcome back</h1>
      <p className="section-lead">Login to manage your donation requests.</p>
      <div className="mt-8 rounded-2xl border bg-white p-6">
        <SignInForm returnTo={returnTo} />
      </div>
    </section>
  )
}

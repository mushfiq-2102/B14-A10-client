import { Footer } from "@/components/site/footer"
import { Navbar } from "@/components/site/navbar"
import { getServerSession } from "@/lib/session"

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getServerSession()

  return (
    <>
      <Navbar
        user={
          user
            ? { name: user.name, email: user.email, image: user.image }
            : null
        }
      />
      <main>{children}</main>
      <Footer />
    </>
  )
}

import Navbar from "@/components/navbar/Navbar"
import Link from "next/link"
export default function Layout ({children} :{children: React.ReactNode}) {
  return (
    <>
      <main className="flex justify-between px-10 py-2 border items-center">
        <Navbar />
        <Link href={"/login"}>Login</Link>
      </main>
      {children}
    </>
  )

}
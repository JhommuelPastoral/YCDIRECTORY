import React from 'react'
import { signIn, auth } from "@/../auth"

export default async function Home() {
  const session = await auth()
  if (!session?.user) return console.log("no user")
  console.log(session?.user)
  return (
    <div>
      <form
        action={async () => {
          "use server"
          await signIn("google")
        }}
      >
        <button type="submit">Signin with Google</button>
      </form>    
    </div>
  )
}

import { prismaClient } from "@repo/db/client";

export default async function App(){
  const users = await prismaClient.user.findMany();
  return (
    <>
      <div>
        {JSON.stringify({users})}
      </div>
    </>
  )
}
export const dynamic = "force-dynamic";
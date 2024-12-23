import {
  UserAside,
  UserPersonalData,
  UserContacts
} from '@/widgets'

export default async function ExpertsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const id = (await params).id
  console.log(id)
  return (
    <div className="
      grid
      gap-4
      grid-cols-1
      md:grid-cols-[1fr_1fr_1fr]
    ">
      <UserAside />

      <UserPersonalData />

      <UserContacts />
    </div>
  )
}

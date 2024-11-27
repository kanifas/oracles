
export default async function ExpertsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const id = (await params).id
  return <div>My Post: {id}</div>
}

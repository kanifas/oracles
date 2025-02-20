import PageContent from './page.content'
import { Breadcrumbs } from '@/shared/ui'
import { ExpertsMetaDataProvider } from '@/shared/providers/MetaDataProvider'
import { IMeta, IMetaError } from '@/shared/types'

async function fetchExpertsMeta(): Promise<IMeta | IMetaError> {
  try {
    const res = await fetch(`${process.env.NEXT_SERVER_API_URL}/meta`, {
      cache: 'force-cache',
    })
    const expertsMeta = await res.json()

    if (!expertsMeta) {
      return { error: true }
    }
    return expertsMeta
  } catch {
    return { error: true }
  }
}

export default async function ExpertsPage() {
  const expertsMeta = await fetchExpertsMeta()

  return (
    <>
      <ExpertsMetaDataProvider value={expertsMeta}>
        <PageContent />
      </ExpertsMetaDataProvider>
      <br />
      <br />
      <Breadcrumbs />
    </>
  );
}

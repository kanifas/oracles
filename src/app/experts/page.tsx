import PageContent from './page.content'
import { Breadcrumbs } from '@/shared/ui'
import { ExpertsMetaDataProvider } from '@/shared/providers/MetaDataProvider'
//import { ExpertsProvider } from '@/shared/providers/ExpertsProvider'
import { TExpertsMetaData } from '@/shared/types'

async function fetchExpertsMeta(): Promise<TExpertsMetaData> {
  try {
    const res = await fetch(`${process.env.NEXT_SERVER_API_URL}/meta`, {
      cache: 'force-cache',
    })

    const data = await res.json()
    if (!data) {
      return { error: true }
    }

    const convertNumberToStringIds = (data: TExpertsMetaData) => {
      data?.specialities?.forEach(spec => {
        spec.id = spec.id.toString()
        
        spec.categories.forEach(cat => {
          cat.id = cat.id.toString()

          cat.tags.forEach(tag => {
            tag.id = tag.id.toString()
          })
        })
      })

      return data
    }

    return convertNumberToStringIds(data)
  } catch {
    return { error: true }
  }
}

export default async function ExpertsPage() {
  const expertsMetaData = await fetchExpertsMeta()
  return (
    <>
      <ExpertsMetaDataProvider value={expertsMetaData}>
        <PageContent />
      </ExpertsMetaDataProvider>
      <br />
      <br />
      <Breadcrumbs />
    </>
  );
}

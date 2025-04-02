import PageContent from './page.content'
import { ExpertsTags } from '@/widgets'
import { Breadcrumbs } from '@/shared/ui'
import { ExpertsMetaDataProvider } from '@/shared/providers/MetaDataProvider'
//import { ExpertsProvider } from '@/shared/providers/ExpertsProvider'
import { TExpertsMetaData } from '@/shared/types'
import type { Metadata } from 'next'
import { getExpertsPageSeo } from '@/shared/seo/seo'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | undefined }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { speciality = '', category = '', tag = '' } = await searchParams
  const { title, description } = getExpertsPageSeo(speciality, category, tag)
  // optionally access and extend (rather than replace) parent metadata
  //const previousImages = (await parent).openGraph?.images || []
 
  return {
    title: title || '',
    description: description || '',
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  }
}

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

export default async function ExpertsPage({ searchParams}: Props) {
  const expertsMetaData = await fetchExpertsMeta()
  const { speciality = '', category = '', tag = '' } = await searchParams
  const { article, h1 } = getExpertsPageSeo(speciality, category, tag)

  return (
    <>
      <ExpertsMetaDataProvider value={expertsMetaData}>
        <h1
          className="text-xl md:text-[28px] font-serif leading-none mb-[18px]"
          style={{paddingRight: 75}}
        >
          {h1 || 'Каталог экспертов'}
        </h1>

        <PageContent />

        <ExpertsTags className="mt-8" />

        { article }

        <Breadcrumbs speciality={speciality} category={category} tag={tag} />
      </ExpertsMetaDataProvider>
    </>
  );
}

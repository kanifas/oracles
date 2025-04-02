import { ReactNode } from "react"

export const getExpertsPageSeo = (
  speciality: string,
  category: string,
  tag: string
) => {
  const result: {
    title: string | null
    description: string | null
    keywords: string[] | null
    h1: string | null
    article: ReactNode | null
    breadcrumbs: string | null
  } = {
    title: null,
    description: null,
    keywords: null,
    h1: null,
    article: null,
    breadcrumbs: null,
  }
  
  if (seo.speciality[speciality]) {
    result.title = seo.speciality[speciality].title || null
    result.description = seo.speciality[speciality].description || null
    result.keywords = seo.speciality[speciality].keywords || null
    result.h1 = seo.speciality[speciality].h1 || null
    result.article = seo.speciality[speciality].article || null
    result.breadcrumbs = seo.speciality[speciality].breadcrumbs || null
  }
  if (seo.category[category]) {
    result.title = seo.category[category].title || result.title
    result.description = seo.category[category].description || result.description
    result.keywords = seo.category[category].keywords || result.keywords
    result.h1 = seo.category[category].h1 || result.h1
    result.article = seo.category[category].article || result.article
    result.breadcrumbs = seo.category[category].breadcrumbs || result.breadcrumbs
  }
  if (seo.tag[tag]) {
    result.title = seo.tag[tag].title || result.title
    result.description = seo.tag[tag].description || result.description
    result.keywords = seo.tag[tag].keywords || result.keywords
    result.h1 = seo.tag[tag].h1 || result.h1
    result.article = seo.tag[tag].article || result.article
    result.breadcrumbs = seo.tag[tag].breadcrumbs || result.breadcrumbs
  }
  return result
}

type TSeo = {
  speciality: Record<string, {
    title: string | null
    description: string | null
    keywords: string[] | null
    h1: string | null
    article: ReactNode | null
    breadcrumbs: string | null
  }>
  category: Record<string, {
    title: string | null
    description: string | null
    keywords: string[] | null
    h1: string | null
    article: ReactNode | null
    breadcrumbs: string | null
  }>
  tag: Record<string, {
    title: string | null
    description: string | null
    keywords: string[] | null
    h1: string | null
    article: ReactNode | null
    breadcrumbs: string | null
  }>
}

const seo: TSeo = {
  speciality: {

  },
  category: {

  },
  tag: {
    '977': {
      title: "Гадания на мужчину (парня)",
      description: "Гадания на мужчину (парня). Список экспертов в области гадания",
      keywords: null,
      h1: "Гадания на мужчину (парня)",
      article: <article className="seo-article">
        <h2>Подзаголовок про парня</h2>
        <p>Регистрируясь на сайте snizim.ru, оформляя заказ на услуги Снизим.ру по подбору страховых, банковских, и продуктов микрофинансовых организаций, а также образовательных продуктов, или предоставляя нам персональные данные, Вы, тем самым, действуя по своей воле и в своем интересе, выражаете свое согласие на обработку Ваших персональных данных на условиях, указанных ниже.</p>
        <h2>Подзаголовок про бывшего мужв</h2>
        <p>Общество с ограниченной ответственностью «Снизим.ру», зарегистрированное по адресу 125363, г. Москва, вн.тер.г. Муниципальный округ Южное Тушино, ул. Сходненская, дом 25, ОГРН 1247700212528, ИНН 7733440950, которое далее по тексту будет для краткости именоваться “Общество” или “Оператор”;</p>
        <p>лица, непосредственно оказывающие Вам услуги, в том числе услуги страхового и банковского обслуживания на основании надлежащей лицензии, услуги в сфере образования, микрофинансовые организации, которые далее по тексту будут для краткости именоваться “Партнеры”;</p>
        <p>операторы связи, организаторы распространения информации в сети интернет, иные лица, обеспечивающие обмен информацией между Вами и Обществом и/или Вами и Партнером, которые далее по тексту будут для краткости именоваться “Операторы связи”.</p>
        <img src="/images/gadanie_na_muzchinu_parnja.jpg" />
        <h2>Пошаговая инструкция как гадать</h2>
        <p>1.1. Ваши персональные данные обрабатываются исключительно в целях подбора для Вас страховых, банковских, образовательных продуктов и продуктов микрофинансовых организаций (далее – “Услуги”).</p>
        <p>1.2. Достижение вышеуказанных целей предполагает:
передачу данных Партнерам в целях оформления и рассмотрения Ваших обращений на получение Услуг;
проверку предоставленных Вами данных для оценки рисков Партнеров в целях принятия решения о предоставлении Вам Услуг;
заключение и последующее исполнение гражданско-правовых договоров, заключенных Вами с Партнерами;
использование персональных данных в личном кабинете на сайте Оператора https://www.snizim.ru, в мобильном приложении в целях Вашей аутентификации, оказания технической поддержки при использовании ресурсов snizim.ru и сохранении истории ваших покупок;
информирование о товарах и услугах, оказываемых Оператором и его Партнерами, в том числе о возможности применения программ лояльности, скидок и иных льготных условий, в том числе через Операторов связи
получение и последующая обработка Оператором и/или Партнерами кредитного отчета, сформированного на основании кредитной истории с целью проверки благонадежности, а также иной информации в рамках Федерального закона от 30.12.2004 № 218.-ФЗ «О кредитных историях».</p>
      </article>,
      breadcrumbs: null
    },

    '974': {
      title: "Астрологическое сопровождение",
      description: null,
      keywords: null,
      h1: "Астрологическое сопровождение",
      article: null,
      breadcrumbs: null
    }
  }
}


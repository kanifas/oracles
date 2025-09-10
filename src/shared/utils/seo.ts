import { promises as fs } from 'fs';
import { ReactNode } from "react";
import parse from 'html-react-parser';

type TSeoRecord = {
  title?: string | null
  description?: string | null
  keywords?: string[] | null
  h1?: string | null
  article?: ReactNode | null
  breadcrumbs?: string | null
  images?: string[] | null
};

type TSeo = {
  speciality: Record<string, TSeoRecord>
  category: Record<string, TSeoRecord>
  tag: Record<string, TSeoRecord>
};

export const getExpertsPageSeo = async (
  speciality: string,
  category: string,
  tag: string
): Promise<TSeoRecord> => {
  const result: TSeoRecord = {
    h1: null,
    title: null,
    description: null,
    keywords: null,
    article: null,
    breadcrumbs: null,
    images: null
  };

  if (seo.speciality[speciality]) {
    result.h1 = seo.speciality[speciality].h1 || null;
    result.title = seo.speciality[speciality].title || null;
    result.description = seo.speciality[speciality].description || null;
    result.keywords = seo.speciality[speciality].keywords || null;
    result.breadcrumbs = seo.speciality[speciality].breadcrumbs || null;
    result.images = seo.speciality[speciality].images || null;
    try {
      const file = await fs.readFile(process.cwd() + seo.tag[speciality].article, 'utf8');
      result.article = parse(file);
    } catch {
      result.article = 'Не удалось загрузить контент'
    }
  }
  if (seo.category[category]) {
    result.h1 = seo.category[category].h1 || result.h1;
    result.title = seo.category[category].title || result.title;
    result.description = seo.category[category].description || result.description;
    result.keywords = seo.category[category].keywords || result.keywords;
    result.breadcrumbs = seo.category[category].breadcrumbs || result.breadcrumbs;
    try {
      const file = await fs.readFile(process.cwd() + seo.tag[category].article, 'utf8');
      result.article = parse(file);
    } catch {
      result.article = 'Не удалось загрузить контент'
    }
  }
  if (seo.tag[tag]) {
    result.h1 = seo.tag[tag].h1 || result.h1;
    result.title = seo.tag[tag].title || result.title;
    result.description = seo.tag[tag].description || result.description;
    result.keywords = seo.tag[tag].keywords || result.keywords;
    result.breadcrumbs = seo.tag[tag].breadcrumbs || result.breadcrumbs;
    try {
      const file = await fs.readFile(process.cwd() + seo.tag[tag].article, 'utf8');
      result.article = parse(file);
    } catch {
      result.article = 'Не удалось загрузить контент'
    }
  }

  return result
}

const seo: TSeo = {
  speciality: {
    /* Астрология */
    '550': {
      title: 'Астрология',
      images: ['/images/og/speciality/astrology.jpg']
    },
    /* Гадания */
    '569': {
      title: 'Гадания',
      images: ['/images/og/speciality/fortune-telling.jpeg']
    },
    /* Матрица судьбы */
    '654': {
      title: 'Матрица судьбы',
      images: ['/images/og/speciality/matrix-of-fate.png']
    },
    /* Нумерология */
    '677': {
      title: 'Нумерология',
      images: ['/images/og/speciality/numerology.jpg']
    },
    /* Руны */
    '678': {
      title: 'Руны',
      images: ['/images/og/speciality/runs.jpg']
    },
    /* Чакры */
    '679': {
      title: 'Чакры',
      images: ['/images/og/speciality/chakras.jpg']
    },
    /* Экстрасенсорика */
    '680': {
      title: 'Экстрасенсорика',
      images: ['/images/og/speciality/extrasensory.jpg']
    },
    /* Карты */
    '681': {
      title: 'Карты',
      images: ['/images/og/speciality/maps.jpg']
    },
  },


  category: {  },


  tag: {
    /* Астрология */
    '947': {
      h1: 'Гороскоп личной жизни',
      title: 'Гороскоп личной жизни',
      description: 'Что представляет собой гороскоп личной жизни. Как составляется гороскоп личной жизни.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/astro-selflife-horoscope.html',
    },
    '966': {
      h1: 'Гороскоп здоровья',
      title: 'Гороскоп здоровья',
      description: 'Что представляет собой гороскоп здоровья. Каким образом составляется гороскоп здоровья.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/astro-health-horoscope.html',
    },
    '954': {
      h1: 'Карьерный гороскоп',
      title: 'Карьерный гороскоп',
      description: 'Что представляет собой карьерный гороскоп. Каким образом составляется карьерный гороскоп.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/astro-career-horoscope.html',
    },
    '974': {
      h1: 'Астрологическое сопровождение бизнеса',
      title: 'Астрологическое сопровождение бизнеса',
      description: 'Что такое Астрологическое Сопровождение Бизнеса. Какие Услуги Входят в Астрологическое Сопровождение Бизнеса.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/astro-business-support.html',
    },


    /* Нумерология */
    '1168': {
      h1: 'Нумерология совместимости по дате рождения',
      title: 'Нумерология совместимости по дате рождения',
      description: 'Что означает совместимость партнеров по дате рождения в нумерологии. Существующие методы расчета совместимости по дате рождения в нумерологии.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/numerology-birth-compatibility.html',
    },
    '1181': {
      h1: 'Нумерология бизнеса',
      title: 'Нумерология бизнеса',
      description: 'Что означает нумерология фирмы. Существующие методы расчета нумерологии компании.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/numerology-business.html',
    },
    '1186': {
      h1: 'Нумерология души',
      title: 'Нумерология души',
      description: 'Что означает нумерология души. Существующие методы расчета нумерологии души по дате рождения.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/numerology-soul.html',
    },
    '1189': {
      h1: 'Нумерология беременности',
      title: 'Нумерология беременности',
      description: 'Что означает нумерология беременности. Существующие методы расчета нумерологии беременности по дате рождения.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/numerology-pregnancy.html',
    },
    '1192': {
      h1: 'Детская нумерология',
      title: 'Детская нумерология',
      description: 'Что означает нумерология ребенка. Существующие методы расчета детской нумерологии по дате рождения.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/numerology-children.html',
    },
    '1221': {
      h1: 'Ангельская нумерология',
      title: 'Ангельская нумерология',
      description: 'Что такое ангельская нумерология. Какое значение имеют числа ангелов. Существующие методы расчета ангельской нумерологии.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/numerology-angelic.html',
    },

    /* Гадание */
    '995': {
      h1: 'Гадание на женатого',
      title: 'Гадание на женатого',
      description: 'Особенности Гадания на Женатого Мужчину. Виды Гаданий на Женатого. Толкование Гаданий на Женатого.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/fortune-telling-for-married.html',
    },
    '1028': {
      h1: 'Гадание на карьеру',
      title: 'Гадание на карьеру',
      description: 'Особенности гадания на карьеру. Виды гаданий на карьеру. Толкование гаданий на карьеру',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/fortune-telling-for-career.html',
    },
    '1039': {
      h1: 'Гадание на экзамен',
      title: 'Гадание на экзамен',
      description: 'Особенности гадания на экзамен. Виды гаданий на экзамен. Толкование гаданий на экзамен.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/fortune-telling-for-exam.html',
    },
    '1053': {
      h1: 'Гадание на жену',
      title: 'Гадание на жену',
      description: 'Особенности гадания на жену. Виды гаданий на жену. Толкование гаданий на жену.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/fortune-telling-for-wife.html',
    },
    '1108': {
      h1: 'Гадание на козерога',
      title: 'Гадание на козерога',
      description: 'Особенности гадания на Козерога. Виды гаданий на Козерога. Толкование гаданий на Козерога.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/fortune-telling-for-capricorn.html',
    },

    /* Матрица судьбы */
    '1138': {
      h1: 'Матрица судьбы на отношения',
      title: 'Матрица судьбы на отношения',
      description: 'Что такое ангельская нумерология. Какое значение имеют числа ангелов. Существующие методы расчета ангельской нумерологии.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/matrix-fate-relationship.html',
    },
    '841': {
      h1: 'Матрица судьбы на предназначение',
      title: 'Матрица судьбы на предназначение',
      description: 'Что такое матрица судьбы на предназначение. О чём может рассказать матрица на предназначение. Типы проблем, решаемых матрицей судьбы на предназначение.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/matrix-fate-mission.html',
    },
    '850': {
      h1: 'Матрица судьбы на беременность',
      title: 'Матрица судьбы на беременность',
      description: 'Что такое матрица судьбы на беременность. О чём может рассказать матрица на беременность. Типы проблем, решаемых матрицей судьбы на беременность.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/matrix-fate-pregnancy.html',
    },
    '1160': {
      h1: 'Детская матрица судьбы',
      title: 'Детская матрица судьбы',
      description: 'Что такое детская матрица судьбы. О чём может рассказать детская матрица судьбы. Типы проблем, решаемых детской матрицей судьбы',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/matrix-fate-children.html',
    },
    '892': {
      h1: 'Матрица судьбы на смерть',
      title: 'Матрица судьбы на смерть',
      description: 'Что такое матрица судьбы на смерть. О чём может рассказать матрица на смерть. Типы проблем, решаемых матрицей судьбы на смерть.',
      keywords: null,
      breadcrumbs: null,
      article: '/public/data/matrix-fate-dead.html',
    },
  }
};

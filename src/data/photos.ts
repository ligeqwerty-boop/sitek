import type { EditorialRow, PhotoCategory, PhotoItem } from '../types/gallery';

export const PHOTO_CATEGORIES: Array<{
  id: PhotoCategory;
  label: string;
}> = [
  { id: 'all', label: 'Все' },
  { id: 'studio', label: 'Арт и студия' },
  { id: 'city', label: 'Город и портрет' },
  { id: 'stories', label: 'Истории' },
];

export const PORTFOLIO_PHOTOS: PhotoItem[] = [
  // Row 1 — Conceptual Fine-Art Opening Triptych
  {
    id: 'photo-01',
    number: '01',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0996_8e190c35.webp`,
    alt: 'Концептуальный студийный портрет в объёмном розовом платье и белых атласных перчатках',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 25%',
  },
  {
    id: 'photo-02',
    number: '02',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_1004_eb50c64a.webp`,
    alt: 'Художественный студийный портрет со спины с цветком альстромерии на серо-голубом фоне',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 28%',
  },
  {
    id: 'photo-03',
    number: '03',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0997_e3014bf3.webp`,
    alt: 'Симметричный арт-портрет с крыльями бабочки у глаз на живописном шалфейном фоне',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 22%',
  },

  // Row 2 — Fine-Art Chiaroscuro & Monochrome Movement Diptych
  {
    id: 'photo-04',
    number: '04',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_6752_a9b85f36.webp`,
    alt: 'Камерный художественный портрет в мягкой светотени с белым тюльпаном на серо-голубом фоне',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 24%',
  },
  {
    id: 'photo-05',
    number: '05',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0995_e84aa96c.webp`,
    alt: 'Чёрно-белый студийный портрет в движении: танцовщица в чёрном костюме с раскрытыми руками',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 32%',
  },

  // Row 3 — Quiet Studio & Beauty Pair
  {
    id: 'photo-06',
    number: '06',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_1001_5bf0e201.webp`,
    alt: 'Студийный портрет девушки в пудрово-розовом свитере на фоне приглушённой серо-синей стены',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 35%',
  },
  {
    id: 'photo-07',
    number: '07',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0994_8eba408a.webp`,
    alt: 'Крупный бьюти-портрет в студии на белом фоне с чёрным ободком и жемчужными серьгами',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 20%',
  },

  // Row 4 — White-Fur Studio Editorial Diptych
  {
    id: 'photo-08',
    number: '08',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0998_eb440522.webp`,
    alt: 'Модный студийный портрет в белой шубе и мятных кружевных колготках',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 30%',
  },
  {
    id: 'photo-09',
    number: '09',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_4204_b7e6ba3d.webp`,
    alt: 'Камерный крупный студийный портрет девушки в белом меховом пальто',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 25%',
  },

  // Row 5 — Pure-White Lookbook Diptych
  {
    id: 'photo-10',
    number: '10',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_4195_2ad2d7e9.webp`,
    alt: 'Студийный лукбук в полный рост на чистом белом фоне: белое боди и тёмно-коричневые брюки',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 20%',
  },
  {
    id: 'photo-11',
    number: '11',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_4194_de0fc7a2.webp`,
    alt: 'Поясной студийный лукбук на белом фоне: прямой взгляд и лаконичная посадка',
    category: 'studio',
    categoryLabel: 'Арт и студия',
    orientation: 'vertical',
    objectPosition: 'center 22%',
  },

  // Row 6 — Architectural Horizontal Interlude (landscape 3:2 frame)
  {
    id: 'photo-12',
    number: '12',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0238_5209bbc0.webp`,
    alt: 'Верхний городской ракурс на гранитных ступенях у воды: чёрное пальто и алый акцент',
    category: 'city',
    categoryLabel: 'Город и портрет',
    orientation: 'horizontal',
    trimEdge: 'medium',
    objectPosition: 'center center',
  },

  // Row 7 — City & Natural Light Portrait Triptych
  {
    id: 'photo-13',
    number: '13',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0234_4cf5f5e9.webp`,
    alt: 'Городская съёмка у кованого моста над каналом: чёрное пальто, платок и алый акцент',
    category: 'city',
    categoryLabel: 'Город и портрет',
    orientation: 'vertical',
    objectPosition: 'center 28%',
  },
  {
    id: 'photo-14',
    number: '14',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_1002_29e6d6a2.webp`,
    alt: 'Чёрно-белый крупный портрет девушки в тёмном шерстяном пальто с прямым взглядом',
    category: 'city',
    categoryLabel: 'Город и портрет',
    orientation: 'vertical',
    objectPosition: 'center 24%',
  },
  {
    id: 'photo-15',
    number: '15',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_2054_3a0e28dd.webp`,
    alt: 'Тёплый солнечный портрет крупным планом среди высокой травы',
    category: 'city',
    categoryLabel: 'Город и портрет',
    orientation: 'vertical',
    trimEdge: 'subtle',
    objectPosition: 'center 28%',
  },

  // Row 8 — Wedding Story: Palace & Classical Architecture Triptych
  {
    id: 'photo-16',
    number: '16',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0170_2f370f4a.webp`,
    alt: 'Свадебный портрет жениха и невесты с букетом голубых гортензий на парадной мраморной лестнице',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 28%',
  },
  {
    id: 'photo-17',
    number: '17',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0135_d39b3c64.webp`,
    alt: 'Камерный свадебный поцелуй в светлом классическом зале у арочного зеркала',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 24%',
  },
  {
    id: 'photo-18',
    number: '18',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0134_14fa7c27.webp`,
    alt: 'Свадебный кадр в полный рост на фоне высоких фисташковых дверей и каменной колонны',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 26%',
  },

  // Row 9 — Wedding Story: Canal & Embankment Triptych
  {
    id: 'photo-19',
    number: '19',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0595_05cd9aa8.webp`,
    alt: 'Свадебный портрет невесты под аркой каменного моста над городским каналом',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 28%',
  },
  {
    id: 'photo-20',
    number: '20',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0596_36c5e02b.webp`,
    alt: 'Нежный свадебный портрет невесты в белом меховом воротнике на фоне городского фасада',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    trimEdge: 'subtle',
    objectPosition: 'center 22%',
  },
  {
    id: 'photo-21',
    number: '21',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0603_99d1416a.webp`,
    alt: 'Верхний ракурс на гранитных ступенях набережной: поцелуй жениха и невесты',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 35%',
  },

  // Row 10 — Autumn Park Couple Diptych I
  {
    id: 'photo-22',
    number: '22',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0250_384ffade.webp`,
    alt: 'Осенний портрет молодого человека в бежевом тренче у кованой парковой ограды',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 26%',
  },
  {
    id: 'photo-23',
    number: '23',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0216_f5db9062.webp`,
    alt: 'Прогулка в осеннем парке: пара в пальто мягко прижалась друг к другу среди листвы',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 24%',
  },

  // Row 11 — Autumn Park Couple Diptych II
  {
    id: 'photo-24',
    number: '24',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0240_97045fa9.webp`,
    alt: 'Тихий осенний кадр пары: девушка опустила голову на плечо спутника в бежевом тренче',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 24%',
  },
  {
    id: 'photo-25',
    number: '25',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0208_02945ffe.webp`,
    alt: 'Осенняя прогулка в парке: пара в пальто держится за руки у деревянной изгороди',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 30%',
  },

  // Row 12 — Family Meadow Story Triptych
  {
    id: 'photo-26',
    number: '26',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_6659_6ed5ca1e.webp`,
    alt: 'Тёплая семейная прогулка на лугу: мама и дочка сидят в зелёной траве и улыбаются друг другу',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 32%',
  },
  {
    id: 'photo-27',
    number: '27',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_6648_76d592fb.webp`,
    alt: 'Нежное объятие мамы в бежевом тренче и рыжеволосой дочки на поваленном стволе берёзы',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 24%',
  },
  {
    id: 'photo-28',
    number: '28',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_6684_c3293e79.webp`,
    alt: 'Крупный портрет рыжеволосой девочки с косичками в клетчатой кепке на фоне мягкой зелени',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 22%',
  },

  // Row 13 — Family Meadow Closing Diptych
  {
    id: 'photo-29',
    number: '29',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_6683_f6595219.webp`,
    alt: 'Радостный взгляд сверху на деревянной скамье в парке: смеющиеся мама и дочка',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 38%',
  },
  {
    id: 'photo-30',
    number: '30',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG_6644_b674f8aa.webp`,
    alt: 'Закатный кадр на лугу: мама в бежевом тренче кружит смеющуюся дочку',
    category: 'stories',
    categoryLabel: 'Истории',
    orientation: 'vertical',
    objectPosition: 'center 30%',
  },
];

export const EDITORIAL_ROWS: EditorialRow[] = [
  {
    id: 'row-conceptual',
    category: 'studio',
    layout: 'triptych',
    photoIds: ['photo-01', 'photo-02', 'photo-03'],
  },
  {
    id: 'row-chiaroscuro-dance',
    category: 'studio',
    layout: 'diptych',
    photoIds: ['photo-04', 'photo-05'],
  },
  {
    id: 'row-studio-portraits',
    category: 'studio',
    layout: 'diptych',
    photoIds: ['photo-06', 'photo-07'],
  },
  {
    id: 'row-fur-editorial',
    category: 'studio',
    layout: 'diptych',
    photoIds: ['photo-08', 'photo-09'],
  },
  {
    id: 'row-lookbook',
    category: 'studio',
    layout: 'diptych',
    photoIds: ['photo-10', 'photo-11'],
  },
  {
    id: 'row-granite-interlude',
    category: 'city',
    layout: 'panorama',
    photoIds: ['photo-12'],
  },
  {
    id: 'row-city-portraits',
    category: 'city',
    layout: 'triptych',
    photoIds: ['photo-13', 'photo-14', 'photo-15'],
  },
  {
    id: 'row-wedding-palace',
    category: 'stories',
    layout: 'triptych',
    photoIds: ['photo-16', 'photo-17', 'photo-18'],
  },
  {
    id: 'row-wedding-canal',
    category: 'stories',
    layout: 'triptych',
    photoIds: ['photo-19', 'photo-20', 'photo-21'],
  },
  {
    id: 'row-autumn-couple-1',
    category: 'stories',
    layout: 'diptych',
    photoIds: ['photo-22', 'photo-23'],
  },
  {
    id: 'row-autumn-couple-2',
    category: 'stories',
    layout: 'diptych',
    photoIds: ['photo-24', 'photo-25'],
  },
  {
    id: 'row-family-meadow-1',
    category: 'stories',
    layout: 'triptych',
    photoIds: ['photo-26', 'photo-27', 'photo-28'],
  },
  {
    id: 'row-family-meadow-2',
    category: 'stories',
    layout: 'diptych',
    photoIds: ['photo-29', 'photo-30'],
  },
];

export const PHOTOS_BY_ID: Record<string, PhotoItem> = Object.fromEntries(
  PORTFOLIO_PHOTOS.map((photo) => [photo.id, photo])
);

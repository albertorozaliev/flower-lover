import productImage from '../assets/images/CatalogPage/product.png'

export const products = [
  {
    id: '1',
    title: 'Рубиновые искры',
    price: 167000,
    oldPrice: 187000,
    composition:
      'Гвоздика (диантус), леукодендрон, леукоспермум (нутан), лотос, роза',
    description:
      'Завораживающая глубина ваших чувств передана огненными красками этого букета.',
    categories: ['Популярное', 'Букеты', 'Композиции в коробке'],
    tags: ['Для начальника', 'Мужские букеты'],
    images: [productImage, productImage, productImage],
    badge: 'sale',
  },
  {
    id: '2',
    title: 'Пудровый рассвет',
    price: 152000,
    oldPrice: null,
    composition: 'Пионовидная роза, эустома, маттиола, эвкалипт',
    description:
      'Нежный воздушный букет с мягкими оттенками для самых тёплых признаний.',
    categories: ['Нежные', 'Букеты'],
    tags: ['Для любимой', 'На день рождения'],
    images: [productImage, productImage, productImage],
    badge: 'new',
  },
  {
    id: '3',
    title: 'Изумрудный вечер',
    price: 174000,
    oldPrice: 196000,
    composition: 'Гортензия, роза, орхидея, рускус, эвкалипт',
    description:
      'Фактурная композиция с глубокими зелёными акцентами и выразительным объёмом.',
    categories: ['Яркие', 'В коробке'],
    tags: ['Премиум', 'Стильный подарок'],
    images: [productImage, productImage, productImage],
    badge: 'sale',
  },
  {
    id: '4',
    title: 'Белый шёлк',
    price: 139000,
    oldPrice: null,
    composition: 'Роза, альстромерия, диантус, гипсофила',
    description:
      'Лёгкий монохромный букет, который выглядит деликатно и очень празднично.',
    categories: ['Белые', 'Букеты'],
    tags: ['Свадебный', 'Нежный'],
    images: [productImage, productImage, productImage],
    badge: '',
  },
  {
    id: '5',
    title: 'Солнечный сад',
    price: 161000,
    oldPrice: 178000,
    composition: 'Кустовая роза, хризантема, тюльпан, солидаго',
    description:
      'Тёплая композиция в солнечной палитре, которая сразу создаёт праздничное настроение.',
    categories: ['Жёлтые', 'Букеты'],
    tags: ['Яркий', 'Весенний'],
    images: [productImage, productImage, productImage],
    badge: 'sale',
  },
  {
    id: '6',
    title: 'Ночная орхидея',
    price: 189000,
    oldPrice: null,
    composition: 'Орхидея, антуриум, роза, эвкалипт',
    description:
      'Контрастный букет с благородным характером и выразительной силуэтной сборкой.',
    categories: ['Экзотика', 'Премиум'],
    tags: ['Эффектный', 'Авторский'],
    images: [productImage, productImage, productImage],
    badge: 'new',
  },
]

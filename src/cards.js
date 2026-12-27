const cards = [
  { id: 'flyleaf', title: 'Форзац', description: 'Соединяет книжный блок с переплётом.', color: 'sage' },
  { id: 'bookmark', title: 'Ляссе', description: 'Лента-закладка, закреплённая у корешка.', color: 'sand' },
  { id: 'colophon', title: 'Колофон', description: 'Сведения об издании в конце книги.', color: 'rose' },
  { id: 'jacket', title: 'Суперобложка', description: 'Съёмная бумажная обёртка.', color: 'sand' },
  { id: 'epigraph', title: 'Эпиграф', description: 'Короткая цитата перед текстом.', color: 'sage' },
  { id: 'spine', title: 'Корешок', description: 'Часть переплёта, видимая на полке.', color: 'rose' },
  { id: 'exlibris', title: 'Экслибрис', description: 'Знак владельца на книге.', color: 'sand' },
  { id: 'spread', title: 'Разворот', description: 'Две соседние страницы открытой книги.', color: 'sage' },
]
export function filterCards(query) {
  const text = query.trim().toLowerCase()
  return cards.filter(({ title, description }) =>
    title.toLowerCase().includes(text) || description.toLowerCase().includes(text))
}

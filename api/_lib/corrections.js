// The database holds a few machine-translated names that nobody searches for
// ("Rooster's Tail" instead of "Turkey Tail"). Only these exact values are
// replaced, so any name saved from the admin panel is left as it is.
const names = {
  en: { "Rooster's Tail": 'Turkey Tail', Tremela: 'Tremella', "The Lion's Mane": "Lion's Mane" },
  es: { 'cola de gallo': 'Cola de Pavo', Tremela: 'Tremella', 'la melena del león': 'Melena de León', cordyceps: 'Cordyceps' },
  ru: { 'Петушиный хвост': 'Траметес разноцветный', 'Тремела': 'Тремелла', 'львиная грива': 'Ежовик гребенчатый' }
};

// "חיסון" (immunity) was translated as "vaccination".
const words = {
  en: [['Vaccination', 'Immunity'], ['Controll', 'Nerves']],
  es: [['Vacunación', 'Inmunidad'], ['Inmunización', 'Inmunidad']],
  ru: [['Вакцинация', 'Иммунитет'], ['Иммунизация', 'Иммунитет']]
};
const conditions = {
  he: { 'י\uFFFD\uFFFDר לחץ דם': 'יתר לחץ דם' }, // broken character in the database
  en: { 'Weak vaccine': 'Weak immunity' },
  es: { 'vacuna débil': 'Inmunidad débil' },
  ru: { 'Слабая вакцина': 'Слабый иммунитет' }
};
const about = {
  en: ["The cock's tail (", 'Turkey Tail ('],
  es: ['La cola de gallo (', 'La Cola de Pavo ('],
  ru: ['Петушиный хвост (', 'Траметес разноцветный (']
};

export const correctName = (lang, name) => names[lang]?.[name] || name;
export const correctSubtitle = (lang, text) =>
  text ? (words[lang] || []).reduce((s, [bad, good]) => s.replace(bad, good), text) : text;
export const correctConditions = (lang, list) =>
  Array.isArray(list) ? list.map((c) => conditions[lang]?.[c] || c) : list;
export const correctAbout = (lang, text) =>
  text && about[lang] ? text.replace(about[lang][0], about[lang][1]) : text;

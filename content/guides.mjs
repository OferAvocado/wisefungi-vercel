// Text of the guide pages. Facts come from the mushroom pages of the site;
// tables marked { table: ... } are filled from the site's own data at build time.
import { MORE_GUIDES } from './guides-more.mjs';
import { EXTRA_GUIDES } from './i18n/index.mjs';
import { FINDER } from './finder.mjs';

export const KNOWN_FOR = {
  he: { reishi: 'שינה, רוגע ואיזון', lions_mane: 'זיכרון, ריכוז ומערכת העצבים', cordyceps: 'אנרגיה, סיבולת ונשימה', chaga: 'נוגדי חמצון ותה מסורתי', turkey_tail: 'מערכת החיסון והמעיים', tremella: 'לחות העור והמפרקים', maitake: 'חיסון ואיזון סוכר', shiitake: 'חיסון והזנה' },
  en: { reishi: 'Sleep, calm and balance', lions_mane: 'Memory, focus and nerves', cordyceps: 'Energy, endurance and breathing', chaga: 'Antioxidants and traditional tea', turkey_tail: 'Immune system and gut', tremella: 'Skin hydration and joints', maitake: 'Immune system and blood sugar balance', shiitake: 'Immune system and nourishment' },
  es: { reishi: 'Sueño, calma y equilibrio', lions_mane: 'Memoria, concentración y nervios', cordyceps: 'Energía, resistencia y respiración', chaga: 'Antioxidantes e infusión tradicional', turkey_tail: 'Sistema inmunitario e intestino', tremella: 'Hidratación de la piel y articulaciones', maitake: 'Sistema inmunitario y equilibrio del azúcar', shiitake: 'Sistema inmunitario y nutrición' },
  ru: { reishi: 'Сон, спокойствие, баланс', lions_mane: 'Память, концентрация, нервная система', cordyceps: 'Энергия, выносливость, дыхание', chaga: 'Антиоксиданты и традиционный чай', turkey_tail: 'Иммунитет и кишечник', tremella: 'Увлажнение кожи и суставы', maitake: 'Иммунитет и баланс сахара', shiitake: 'Иммунитет и питание' }
};
const M = { he: 'בבוקר, על קיבה ריקה', en: 'Morning, on an empty stomach', es: 'Por la mañana, en ayunas', ru: 'Утром, натощак' };
const EV = { he: 'בערב, כשעה לפני השינה', en: 'Evening, about an hour before bed', es: 'Por la noche, una hora antes de dormir', ru: 'Вечером, примерно за час до сна' };
const ANY = { he: 'בבוקר או בערב', en: 'Morning or evening', es: 'Por la mañana o por la noche', ru: 'Утром или вечером' };
const WHENS = {};
export const WHEN = (l) => (WHENS[l] || { reishi: EV[l], lions_mane: M[l], cordyceps: M[l], chaga: M[l], turkey_tail: M[l], tremella: ANY[l], maitake: M[l], shiitake: M[l] });

export const LABELS = {
  he: { mushroom: 'פטרייה', latin: 'שם מדעי', known: 'ידועה בעיקר בזכות', when: 'מתי לוקחים', caps: 'קפסולות', extract: 'תמצית', status: 'סיכון', substance: 'תרופה או חומר', why: 'למה', faq: 'שאלות נפוצות', updated: 'עודכן', more: 'עוד מדריכים', mushrooms: 'הפטריות', disclaimer: 'מידע חינוכי בלבד. הוא אינו מחליף ייעוץ רפואי. אם אתם נוטלים תרופות, בהריון או חולים במחלה כרונית, דברו עם רופא או רוקח לפני שמתחילים.', do_not_combine: 'לא לשלב', use_caution: 'זהירות', ask: 'רק באישור רופא', potential_synergy: 'שילוב אפשרי', insufficient: 'אין מספיק מידע', none: 'לא מופיע במאגר', noDataWhy: 'אין מידע מאושר על השילוב. זה לא אומר שהוא בטוח.', medication: 'סוג תרופה', seeAll: 'כל האינטראקציות של', evening: 'סיכום קצר' },
  en: { mushroom: 'Mushroom', latin: 'Scientific name', known: 'Best known for', when: 'When to take', caps: 'Capsules', extract: 'Extract', status: 'Risk', substance: 'Drug or substance', why: 'Why', faq: 'Frequently asked questions', updated: 'Updated', more: 'More guides', mushrooms: 'The mushrooms', disclaimer: 'Educational information only. It does not replace medical advice. If you take medication, are pregnant or have a chronic illness, talk to a doctor or pharmacist before you start.', do_not_combine: 'Do not combine', use_caution: 'Caution', ask: 'Only with a doctor', potential_synergy: 'Possible pairing', insufficient: 'Not enough data', none: 'Not listed', noDataWhy: 'There is no confirmed information on this combination. That does not mean it is safe.', medication: 'Type of medication', seeAll: 'All interactions of', evening: 'In short' },
  es: { mushroom: 'Hongo', latin: 'Nombre científico', known: 'Conocido sobre todo por', when: 'Cuándo tomarlo', caps: 'Cápsulas', extract: 'Extracto', status: 'Riesgo', substance: 'Medicamento o sustancia', why: 'Por qué', faq: 'Preguntas frecuentes', updated: 'Actualizado', more: 'Más guías', mushrooms: 'Los hongos', disclaimer: 'Información solo educativa. No sustituye el consejo médico. Si tomas medicación, estás embarazada o tienes una enfermedad crónica, consulta a un médico o farmacéutico antes de empezar.', do_not_combine: 'No combinar', use_caution: 'Precaución', ask: 'Solo con el médico', potential_synergy: 'Combinación posible', insufficient: 'Datos insuficientes', none: 'No figura', noDataWhy: 'No hay información confirmada sobre esta combinación. Eso no significa que sea segura.', medication: 'Tipo de medicamento', seeAll: 'Todas las interacciones de', evening: 'En resumen' },
  ru: { mushroom: 'Гриб', latin: 'Научное название', known: 'Чем известен', when: 'Когда принимать', caps: 'Капсулы', extract: 'Экстракт', status: 'Риск', substance: 'Препарат или вещество', why: 'Почему', faq: 'Частые вопросы', updated: 'Обновлено', more: 'Другие руководства', mushrooms: 'Грибы', disclaimer: 'Только образовательная информация. Она не заменяет консультацию врача. Если вы принимаете лекарства, беременны или имеете хроническое заболевание, поговорите с врачом или фармацевтом до начала приёма.', do_not_combine: 'Не сочетать', use_caution: 'Осторожно', ask: 'Только с врачом', potential_synergy: 'Возможное сочетание', insufficient: 'Недостаточно данных', none: 'Нет в базе', noDataWhy: 'Подтверждённых данных об этом сочетании нет. Это не значит, что оно безопасно.', medication: 'Тип препарата', seeAll: 'Все взаимодействия:', evening: 'Коротко' }
};

// Medication groups of the interaction hub, matched on the English names in the data.
export const MEDS = {
  anticoagulants: { re: /anticoag|antiplatelet|warfarin/i, he: 'מדללי דם ונוגדי קרישה', en: 'Blood thinners', es: 'Anticoagulantes', ru: 'Антикоагулянты' },
  diabetes: { re: /antidiabetic/i, he: 'תרופות לסוכרת', en: 'Diabetes medication', es: 'Fármacos para la diabetes', ru: 'Препараты от диабета' },
  pressure: { re: /antihypertensive/i, he: 'תרופות ללחץ דם', en: 'Blood pressure medication', es: 'Fármacos para la tensión', ru: 'Препараты от давления' },
  immuno: { re: /immunosuppress|cyclosporine/i, he: 'מדכאי חיסון', en: 'Immunosuppressants', es: 'Inmunosupresores', ru: 'Иммунодепрессанты' },
  chemo: { re: /chemotherapy|cancer therapy|radiation/i, he: 'טיפול בסרטן', en: 'Cancer treatment', es: 'Tratamiento del cáncer', ru: 'Лечение рака' },
  psych: { re: /SSRI|MAOI/i, he: 'נוגדי דיכאון ותרופות פסיכיאטריות', en: 'Antidepressants and psychiatric drugs', es: 'Antidepresivos y psicofármacos', ru: 'Антидепрессанты и психиатрические препараты' }
};

export const GUIDE_CONTENT = {
  ...MORE_GUIDES,
  'medicinal-mushrooms': {
    he: {
      title: 'פטריות מרפא: המדריך המלא למתחילים',
      description: 'מה הן פטריות מרפא, במה שונות ריישי, רעמת האריה, קורדיספס, צ\'אגה, זנב התרנגול, טרמלה, מאיטקה ושיטאקי, איך לוקחים אותן ומי צריך להיזהר.',
      intro: 'פטריות מרפא הן פטריות שמשתמשים בהן ברפואה המסורתית, בעיקר בסין וביפן, לתמיכה בבריאות. שמונה מהמוכרות הן ריישי, רעמת האריה, קורדיספס, צ\'אגה, זנב התרנגול, טרמלה, מאיטקה ושיטאקי. הן אינן פטריות הזיה, ולכל אחת שימוש אחר.',
      sections: [
        { h: 'שמונה הפטריות בטבלה אחת', table: 'overview' },
        { h: 'איך לוקחים פטריות מרפא?', p: ['הצורות הנפוצות הן תמצית נוזלית וקפסולות. ברוב הפטריות מקובל לקחת בבוקר על קיבה ריקה ולחכות שעה עד שעתיים עם האוכל. ריישי היא היוצאת מן הכלל: נהוג לקחת אותה בערב, כשעה לפני השינה.', 'כדאי להתחיל בפטרייה אחת ובמינון נמוך, ולבדוק איך הגוף מגיב לפני שמוסיפים עוד.'] },
        { h: 'מי צריך להיזהר?', list: ['מי שנוטל מדללי דם, תרופות לסוכרת, ללחץ דם או מדכאי חיסון.', 'מי שעומד לפני ניתוח: מפסיקים שבועיים מראש.', 'נשים בהריון, מניקות או מתכננות הריון.', 'ילדים מתחת לגיל 18.', 'מי שרגיש לפטריות.', 'חולי כליות: צ\'אגה עשירה באוקסלטים.', 'חולי גאוט: שיטאקי מיובשת עשירה מאוד בפורינים.'] }
      ],
      faq: [['האם פטריות מרפא הן פטריות הזיה?', 'לא. ריישי, רעמת האריה, קורדיספס, צ\'אגה, זנב התרנגול, טרמלה, מאיטקה ושיטאקי אינן פטריות פסיכואקטיביות ואינן גורמות להזיות.'], ['מה הפטרייה הכי טובה להתחיל איתה?', 'זה תלוי במטרה. לשינה ורוגע מקובל להתחיל בריישי, לריכוז וזיכרון ברעמת האריה, ולאנרגיה בקורדיספס.'], ['האם פטריות מרפא מחליפות תרופות?', 'לא. הן תוסף משלים. אין להפסיק או לשנות טיפול תרופתי בלי הרופא המטפל.']]
    },
    en: {
      title: 'Medicinal Mushrooms: A Complete Beginner\'s Guide',
      description: 'What medicinal mushrooms are, how Reishi, Lion\'s Mane, Cordyceps, Chaga, Turkey Tail, Tremella, Maitake and Shiitake differ, how to take them and who should be careful.',
      intro: 'Medicinal mushrooms are mushrooms used in traditional medicine, mainly in China and Japan, to support health. Eight of the best known are Reishi, Lion\'s Mane, Cordyceps, Chaga, Turkey Tail, Tremella, Maitake and Shiitake. They are not psychedelic, and each one is used for something different.',
      sections: [
        { h: 'The eight mushrooms at a glance', table: 'overview' },
        { h: 'How do you take medicinal mushrooms?', p: ['The common forms are liquid extract and capsules. Most are usually taken in the morning on an empty stomach, waiting an hour or two before eating. Reishi is the exception: it is usually taken in the evening, about an hour before bed.', 'Start with one mushroom at a low dose and see how your body responds before adding another.'] },
        { h: 'Who should be careful?', list: ['Anyone taking blood thinners, diabetes or blood pressure medication, or immunosuppressants.', 'Anyone about to have surgery: stop two weeks before.', 'Anyone who is pregnant, breastfeeding or planning a pregnancy.', 'Children under 18.', 'Anyone sensitive to mushrooms.', 'People with kidney disease: chaga is rich in oxalates.', 'People with gout: dried shiitake is very high in purines.'] }
      ],
      faq: [['Are medicinal mushrooms psychedelic?', 'No. Reishi, Lion\'s Mane, Cordyceps, Chaga, Turkey Tail, Tremella, Maitake and Shiitake are not psychoactive and do not cause hallucinations.'], ['Which medicinal mushroom should I start with?', 'It depends on your goal. People usually start with Reishi for sleep and calm, Lion\'s Mane for focus and memory, and Cordyceps for energy.'], ['Can medicinal mushrooms replace medication?', 'No. They are a complementary supplement. Do not stop or change a treatment without your doctor.']]
    },
    es: {
      title: 'Hongos medicinales: guía completa para principiantes',
      description: 'Qué son los hongos medicinales, en qué se diferencian Reishi, Melena de León, Cordyceps, Chaga, Cola de Pavo, Tremella, Maitake y Shiitake, cómo se toman y quién debe tener cuidado.',
      intro: 'Los hongos medicinales son hongos que la medicina tradicional, sobre todo en China y Japón, usa para apoyar la salud. Ocho de los más conocidos son Reishi, Melena de León, Cordyceps, Chaga, Cola de Pavo, Tremella, Maitake y Shiitake. No son psicodélicos y cada uno tiene un uso distinto.',
      sections: [
        { h: 'Los ocho hongos en una tabla', table: 'overview' },
        { h: '¿Cómo se toman los hongos medicinales?', p: ['Las formas habituales son el extracto líquido y las cápsulas. La mayoría se toma por la mañana en ayunas, esperando una o dos horas antes de comer. El Reishi es la excepción: suele tomarse por la noche, una hora antes de dormir.', 'Empieza con un solo hongo y una dosis baja, y observa cómo responde tu cuerpo antes de añadir otro.'] },
        { h: '¿Quién debe tener cuidado?', list: ['Quien toma anticoagulantes, fármacos para la diabetes o la tensión, o inmunosupresores.', 'Quien va a operarse: suspender dos semanas antes.', 'Durante el embarazo, la lactancia o si se planea un embarazo.', 'Menores de 18 años.', 'Personas sensibles a los hongos.', 'Personas con enfermedad renal: el chaga es rico en oxalatos.', 'Personas con gota: el shiitake seco tiene muchas purinas.'] }
      ],
      faq: [['¿Los hongos medicinales son psicodélicos?', 'No. Reishi, Melena de León, Cordyceps, Chaga, Cola de Pavo, Tremella, Maitake y Shiitake no son psicoactivos ni causan alucinaciones.'], ['¿Con qué hongo conviene empezar?', 'Depende del objetivo. Suele empezarse con Reishi para el sueño y la calma, Melena de León para la concentración y Cordyceps para la energía.'], ['¿Pueden sustituir a los medicamentos?', 'No. Son un complemento. No suspendas ni cambies un tratamiento sin tu médico.']]
    },
    ru: {
      title: 'Лечебные грибы: полное руководство для начинающих',
      description: 'Что такое лечебные грибы, чем отличаются рейши, ежовик гребенчатый, кордицепс, чага, траметес, тремелла, майтаке и шиитаке, как их принимать и кому нужна осторожность.',
      intro: 'Лечебные грибы — это грибы, которые традиционная медицина, прежде всего в Китае и Японии, использует для поддержки здоровья. Восемь из самых известных: рейши, ежовик гребенчатый, кордицепс, чага, траметес разноцветный, тремелла, майтаке и шиитаке. Они не галлюциногенные, и у каждого своё применение.',
      sections: [
        { h: 'Восемь грибов в одной таблице', table: 'overview' },
        { h: 'Как принимать лечебные грибы?', p: ['Обычные формы — жидкий экстракт и капсулы. Большинство грибов принимают утром натощак и не едят ещё час-два. Рейши — исключение: его обычно принимают вечером, примерно за час до сна.', 'Начните с одного гриба в небольшой дозе и посмотрите на реакцию организма, прежде чем добавлять другой.'] },
        { h: 'Кому нужна осторожность?', list: ['Тем, кто принимает антикоагулянты, препараты от диабета или давления, иммунодепрессанты.', 'Перед операцией: прекратить за две недели.', 'При беременности, её планировании и кормлении грудью.', 'Детям до 18 лет.', 'Людям с чувствительностью к грибам.', 'При болезнях почек: чага богата оксалатами.', 'При подагре: в сушёном шиитаке очень много пуринов.'] }
      ],
      faq: [['Лечебные грибы галлюциногенные?', 'Нет. Рейши, ежовик, кордицепс, чага, траметес, тремелла, майтаке и шиитаке не психоактивны и не вызывают галлюцинаций.'], ['С какого гриба начать?', 'Зависит от цели. Для сна и спокойствия обычно начинают с рейши, для концентрации и памяти — с ежовика, для энергии — с кордицепса.'], ['Могут ли грибы заменить лекарства?', 'Нет. Это дополнение. Не прекращайте и не меняйте лечение без врача.']]
    }
  },
  'which-mushroom': {
    he: {
      title: 'איזו פטריית מרפא מתאימה לי? בחירה לפי מטרה',
      description: 'איך בוחרים פטריית מרפא לפי מה שרוצים לשפר: שינה, ריכוז, אנרגיה, חיסון, מעיים או עור, ומה לבדוק לפני שמתחילים.',
      intro: 'בוחרים לפי המטרה: ריישי לשינה ולרוגע, רעמת האריה לריכוז ולזיכרון, קורדיספס לאנרגיה, זנב התרנגול לחיסון ולמעיים, צ\'אגה לנוגדי חמצון, טרמלה לעור, מאיטקה לחיסון ולאיזון סוכר ושיטאקי לחיסון ולהזנה.',
      sections: [
        { h: 'לשינה ולרוגע: ריישי', link: 'reishi', p: ['ריישי נחשבת לפטרייה המרגיעה מבין השמונה, ולוקחים אותה בערב. היא פחות מתאימה למי שנוטל מדללי דם, תרופות לסוכרת או ללחץ דם.'] },
        { h: 'לריכוז ולזיכרון: רעמת האריה', link: 'lions_mane', p: ['רעמת האריה מוכרת כ"פטריית המוח". לוקחים אותה בבוקר. מי שנוטל תרופות פסיכיאטריות צריך להתייעץ עם רופא.'] },
        { h: 'לאנרגיה ולסיבולת: קורדיספס', link: 'cordyceps', p: ['קורדיספס פופולרית אצל מתאמנים ומי שסובל מעייפות. לוקחים בבוקר. היא לא מתאימה למחלות אוטואימוניות פעילות.'] },
        { h: 'לחיסון ולמעיים: זנב התרנגול', link: 'turkey_tail', p: ['זנב התרנגול משמשת לתמיכה במערכת החיסון ובמיקרוביום. מי שנוטל תרופות שמדכאות את החיסון לא צריך לקחת אותה בלי רופא.'] },
        { h: 'לנוגדי חמצון: צ\'אגה', link: 'chaga', p: ['צ\'אגה ידועה בתכולת נוגדי החמצון שלה. היא לא מתאימה לחולי כליות ולמי שנוטל מדללי דם.'] },
        { h: 'לעור: טרמלה', link: 'tremella', p: ['טרמלה, "פטריית היופי", ידועה ביכולת לשמור מים ומשמשת לתמיכה בלחות העור. אפשר לקחת בבוקר או בערב.'] },
        { h: 'לחיסון ולאיזון סוכר: מאיטקה', link: 'maitake', p: ['מאיטקה היא פטריית מאכל שנבדקה בקשר לחיסון, לסוכר ולזיכרון. לוקחים אותה בבוקר. מי שנוטל תרופות לסוכרת או מדללי דם צריך לדבר קודם עם רופא.'] },
        { h: 'לחיסון ולהזנה: שיטאקי', link: 'shiitake', p: ['שיטאקי היא פטריית מאכל מזינה שמשמשת לתמיכה במערכת החיסון. אוכלים אותה תמיד מבושלת היטב, כי חיה היא עלולה לגרום לפריחה. מי שסובל מגאוט צריך להיזהר מהיבשה.'] }
      ],
      faq: [['איזו פטרייה טובה לשינה?', 'ריישי. נהוג לקחת אותה כשעה לפני השינה.'], ['איזו פטרייה טובה לריכוז?', 'רעמת האריה. נהוג לקחת אותה בבוקר על קיבה ריקה.'], ['איזו פטרייה נותנת אנרגיה?', 'קורדיספס. נהוג לקחת אותה בבוקר ולא בערב.'], ['אפשר לקחת כמה פטריות יחד?', 'כדאי להתחיל באחת, ורק אחרי שרואים שהגוף מגיב טוב להוסיף עוד אחת.']]
    },
    en: {
      title: 'Which Medicinal Mushroom Is Right for Me? Choose by Goal',
      description: 'How to choose a medicinal mushroom by what you want to support: sleep, focus, energy, immunity, gut or skin, and what to check before you start.',
      intro: 'Choose by goal: Reishi for sleep and calm, Lion\'s Mane for focus and memory, Cordyceps for energy, Turkey Tail for immunity and gut, Chaga for antioxidants, Tremella for skin, Maitake for immunity and blood sugar balance, and Shiitake for immunity and nourishment.',
      sections: [
        { h: 'For sleep and calm: Reishi', link: 'reishi', p: ['Reishi is considered the most calming of the eight and is taken in the evening. It is less suitable if you take blood thinners, diabetes or blood pressure medication.'] },
        { h: 'For focus and memory: Lion\'s Mane', link: 'lions_mane', p: ['Lion\'s Mane is known as the "brain mushroom" and is taken in the morning. If you take psychiatric medication, ask a doctor first.'] },
        { h: 'For energy and endurance: Cordyceps', link: 'cordyceps', p: ['Cordyceps is popular with people who train and people who feel tired. Take it in the morning. It is not suitable for active autoimmune disease.'] },
        { h: 'For immunity and gut: Turkey Tail', link: 'turkey_tail', p: ['Turkey Tail is used to support the immune system and the gut microbiome. If you take drugs that suppress immunity, do not take it without a doctor.'] },
        { h: 'For antioxidants: Chaga', link: 'chaga', p: ['Chaga is known for its antioxidant content. It is not suitable for people with kidney disease or those on blood thinners.'] },
        { h: 'For skin: Tremella', link: 'tremella', p: ['Tremella, the "beauty mushroom", is known for holding water and is used to support skin hydration. Take it in the morning or evening.'] },
        { h: 'For immunity and blood sugar balance: Maitake', link: 'maitake', p: ['Maitake is an edible mushroom that has been tested in connection with immunity, blood sugar and memory. Take it in the morning. If you take diabetes medication or blood thinners, talk to a doctor first.'] },
        { h: 'For immunity and nourishment: Shiitake', link: 'shiitake', p: ['Shiitake is a nourishing edible mushroom used to support the immune system. Always eat it well cooked, because raw it may cause a rash. If you have gout, be careful with the dried kind.'] }
      ],
      faq: [['Which mushroom is good for sleep?', 'Reishi. It is usually taken about an hour before bed.'], ['Which mushroom is good for focus?', 'Lion\'s Mane. It is usually taken in the morning on an empty stomach.'], ['Which mushroom gives energy?', 'Cordyceps. It is usually taken in the morning rather than the evening.'], ['Can I take several mushrooms together?', 'Start with one, and add another only after you see that your body responds well.']]
    },
    es: {
      title: '¿Qué hongo medicinal elegir? Guía según tu objetivo',
      description: 'Cómo elegir un hongo medicinal según lo que quieras apoyar: sueño, concentración, energía, defensas, intestino o piel, y qué revisar antes de empezar.',
      intro: 'Elige según el objetivo: Reishi para el sueño y la calma, Melena de León para la concentración y la memoria, Cordyceps para la energía, Cola de Pavo para las defensas y el intestino, Chaga por sus antioxidantes, Tremella para la piel, Maitake para las defensas y el equilibrio del azúcar, y Shiitake para las defensas y la nutrición.',
      sections: [
        { h: 'Para el sueño y la calma: Reishi', link: 'reishi', p: ['El Reishi se considera el más relajante de los ocho y se toma por la noche. Es menos adecuado si tomas anticoagulantes o fármacos para la diabetes o la tensión.'] },
        { h: 'Para la concentración y la memoria: Melena de León', link: 'lions_mane', p: ['Se la conoce como el "hongo del cerebro" y se toma por la mañana. Si tomas psicofármacos, consulta antes a un médico.'] },
        { h: 'Para la energía y la resistencia: Cordyceps', link: 'cordyceps', p: ['Es popular entre quienes entrenan y quienes sienten cansancio. Se toma por la mañana. No es adecuado con enfermedades autoinmunes activas.'] },
        { h: 'Para las defensas y el intestino: Cola de Pavo', link: 'turkey_tail', p: ['Se usa para apoyar el sistema inmunitario y la microbiota. Si tomas fármacos que reducen las defensas, no la tomes sin un médico.'] },
        { h: 'Por sus antioxidantes: Chaga', link: 'chaga', p: ['El Chaga es conocido por su contenido antioxidante. No es adecuado con enfermedad renal ni con anticoagulantes.'] },
        { h: 'Para la piel: Tremella', link: 'tremella', p: ['La Tremella, el "hongo de la belleza", retiene agua y se usa para apoyar la hidratación de la piel. Se toma por la mañana o por la noche.'] },
        { h: 'Para las defensas y el equilibrio del azúcar: Maitake', link: 'maitake', p: ['El Maitake es un hongo comestible que se ha probado en relación con las defensas, el azúcar en sangre y la memoria. Se toma por la mañana. Si tomas fármacos para la diabetes o anticoagulantes, habla antes con un médico.'] },
        { h: 'Para las defensas y la nutrición: Shiitake', link: 'shiitake', p: ['El Shiitake es un hongo comestible y nutritivo que se usa para apoyar el sistema inmunitario. Cómelo siempre bien cocinado, porque crudo puede causar un sarpullido. Si tienes gota, ten cuidado con el seco.'] }
      ],
      faq: [['¿Qué hongo ayuda a dormir?', 'El Reishi. Suele tomarse una hora antes de acostarse.'], ['¿Qué hongo ayuda a la concentración?', 'La Melena de León. Suele tomarse por la mañana en ayunas.'], ['¿Qué hongo da energía?', 'El Cordyceps. Suele tomarse por la mañana y no por la noche.'], ['¿Puedo tomar varios hongos juntos?', 'Empieza con uno y añade otro solo cuando veas que tu cuerpo responde bien.']]
    },
    ru: {
      title: 'Какой лечебный гриб выбрать? Подбор по цели',
      description: 'Как выбрать лечебный гриб по цели: сон, концентрация, энергия, иммунитет, кишечник или кожа, и что проверить до начала приёма.',
      intro: 'Выбирайте по цели: рейши — для сна и спокойствия, ежовик — для концентрации и памяти, кордицепс — для энергии, траметес — для иммунитета и кишечника, чага — ради антиоксидантов, тремелла — для кожи, майтаке — для иммунитета и баланса сахара, шиитаке — для иммунитета и питания.',
      sections: [
        { h: 'Для сна и спокойствия: рейши', link: 'reishi', p: ['Рейши считается самым успокаивающим из восьми, его принимают вечером. Он меньше подходит тем, кто принимает антикоагулянты, препараты от диабета или давления.'] },
        { h: 'Для концентрации и памяти: ежовик гребенчатый', link: 'lions_mane', p: ['Ежовик называют «грибом для мозга», его принимают утром. Если вы принимаете психиатрические препараты, сначала спросите врача.'] },
        { h: 'Для энергии и выносливости: кордицепс', link: 'cordyceps', p: ['Кордицепс популярен у тренирующихся и у тех, кто устаёт. Принимают утром. Не подходит при активных аутоиммунных заболеваниях.'] },
        { h: 'Для иммунитета и кишечника: траметес', link: 'turkey_tail', p: ['Траметес применяют для поддержки иммунитета и микробиома. Если вы принимаете препараты, подавляющие иммунитет, не начинайте без врача.'] },
        { h: 'Ради антиоксидантов: чага', link: 'chaga', p: ['Чага известна содержанием антиоксидантов. Не подходит при болезнях почек и приёме антикоагулянтов.'] },
        { h: 'Для кожи: тремелла', link: 'tremella', p: ['Тремелла, «гриб красоты», удерживает воду и применяется для поддержки увлажнения кожи. Принимают утром или вечером.'] },
        { h: 'Для иммунитета и баланса сахара: майтаке', link: 'maitake', p: ['Майтаке — съедобный гриб, который проверяли в связи с иммунитетом, сахаром в крови и памятью. Принимают утром. Если вы принимаете препараты от диабета или антикоагулянты, сначала поговорите с врачом.'] },
        { h: 'Для иммунитета и питания: шиитаке', link: 'shiitake', p: ['Шиитаке — питательный съедобный гриб, который применяют для поддержки иммунитета. Ешьте его только хорошо приготовленным: сырой может вызвать сыпь. При подагре будьте осторожны с сушёным.'] }
      ],
      faq: [['Какой гриб помогает уснуть?', 'Рейши. Его обычно принимают примерно за час до сна.'], ['Какой гриб помогает концентрации?', 'Ежовик гребенчатый. Его обычно принимают утром натощак.'], ['Какой гриб даёт энергию?', 'Кордицепс. Его обычно принимают утром, а не вечером.'], ['Можно ли принимать несколько грибов вместе?', 'Начните с одного и добавляйте другой, только если организм реагирует хорошо.']]
    }
  },
  dosage: {
    he: {
      title: 'מינון פטריות מרפא: כמה לוקחים ומתי',
      description: 'טבלת מינונים לריישי, רעמת האריה, קורדיספס, צ\'אגה, זנב התרנגול, טרמלה, מאיטקה ושיטאקי בקפסולות ובתמצית, ומתי ביום לוקחים כל פטרייה.',
      intro: 'המינון המקובל באתר מופיע בטבלה, בקפסולות ובתמצית נוזלית. זהו טווח כללי. מתחילים בקצה הנמוך ומתאימים לפי תגובת הגוף.',
      sections: [
        { h: 'טבלת מינונים', table: 'dosage' },
        { h: 'קפסולות או תמצית?', p: ['קפסולות נוחות וקל למדוד בהן מינון קבוע. תמצית נוזלית נמדדת במיליליטרים וקל לשנות בה את הכמות בהדרגה. בודקים תמיד גם את ההוראות של המוצר, כי הריכוז משתנה בין יצרנים.'] },
        { h: 'כללים פשוטים', list: ['מתחילים במינון הנמוך.', 'מוסיפים פטרייה אחת בכל פעם.', 'לא אוכלים שעה עד שעתיים אחרי הנטילה.', 'מפסיקים שבועיים לפני ניתוח.', 'מפסיקים ומתייעצים אם מופיעה תגובה לא רגילה.'] }
      ],
      faq: [['מתי לוקחים ריישי?', 'בערב, כשעה לפני השינה.'], ['מתי לוקחים רעמת האריה?', 'בבוקר, על קיבה ריקה.'], ['כמה זמן לפני ניתוח מפסיקים?', 'שבועיים מראש, ומעדכנים את הצוות הרפואי.']]
    },
    en: {
      title: 'Medicinal Mushroom Dosage: How Much and When',
      description: 'Dosage table for Reishi, Lion\'s Mane, Cordyceps, Chaga, Turkey Tail, Tremella, Maitake and Shiitake in capsules and extract, and what time of day to take each one.',
      intro: 'The table lists the usual dose of each mushroom, in capsules and in liquid extract. These are general ranges. Start at the low end and adjust to how your body responds.',
      sections: [
        { h: 'Dosage table', table: 'dosage' },
        { h: 'Capsules or extract?', p: ['Capsules are convenient and give a fixed dose. Liquid extract is measured in millilitres, so it is easy to change the amount gradually. Always check the product label too, because strength varies between makers.'] },
        { h: 'Simple rules', list: ['Start with the lower dose.', 'Add one mushroom at a time.', 'Wait an hour or two before eating.', 'Stop two weeks before surgery.', 'Stop and ask a doctor if you notice an unusual reaction.'] }
      ],
      faq: [['When should I take Reishi?', 'In the evening, about an hour before bed.'], ['When should I take Lion\'s Mane?', 'In the morning, on an empty stomach.'], ['How long before surgery should I stop?', 'Two weeks before, and tell your medical team.']]
    },
    es: {
      title: 'Dosis de hongos medicinales: cuánto y cuándo tomar',
      description: 'Tabla de dosis de Reishi, Melena de León, Cordyceps, Chaga, Cola de Pavo, Tremella, Maitake y Shiitake en cápsulas y extracto, y a qué hora del día tomar cada uno.',
      intro: 'La tabla muestra la dosis habitual de cada hongo en cápsulas y en extracto líquido. Son rangos generales. Empieza por la dosis baja y ajusta según responda tu cuerpo.',
      sections: [
        { h: 'Tabla de dosis', table: 'dosage' },
        { h: '¿Cápsulas o extracto?', p: ['Las cápsulas son cómodas y dan una dosis fija. El extracto líquido se mide en mililitros y permite cambiar la cantidad poco a poco. Revisa siempre la etiqueta, porque la concentración varía según el fabricante.'] },
        { h: 'Reglas sencillas', list: ['Empieza por la dosis baja.', 'Añade un solo hongo cada vez.', 'Espera una o dos horas antes de comer.', 'Suspende dos semanas antes de una operación.', 'Si notas una reacción inusual, suspende y consulta.'] }
      ],
      faq: [['¿Cuándo se toma el Reishi?', 'Por la noche, una hora antes de acostarse.'], ['¿Cuándo se toma la Melena de León?', 'Por la mañana, en ayunas.'], ['¿Cuánto antes de una operación hay que parar?', 'Dos semanas antes, e informa al equipo médico.']]
    },
    ru: {
      title: 'Дозировка лечебных грибов: сколько и когда принимать',
      description: 'Таблица дозировок рейши, ежовика, кордицепса, чаги, траметеса, тремеллы, майтаке и шиитаке в капсулах и экстракте, и время приёма каждого гриба.',
      intro: 'В таблице указана обычная доза каждого гриба в капсулах и жидком экстракте. Это общие диапазоны. Начинайте с нижней границы и смотрите на реакцию организма.',
      sections: [
        { h: 'Таблица дозировок', table: 'dosage' },
        { h: 'Капсулы или экстракт?', p: ['Капсулы удобны и дают фиксированную дозу. Экстракт измеряют в миллилитрах, поэтому количество легко менять постепенно. Всегда проверяйте этикетку: концентрация у производителей разная.'] },
        { h: 'Простые правила', list: ['Начинайте с низкой дозы.', 'Добавляйте по одному грибу.', 'Подождите час-два до еды.', 'Прекратите за две недели до операции.', 'При необычной реакции прекратите приём и обратитесь к врачу.'] }
      ],
      faq: [['Когда принимать рейши?', 'Вечером, примерно за час до сна.'], ['Когда принимать ежовик?', 'Утром, натощак.'], ['За сколько до операции прекратить?', 'За две недели, и сообщите об этом врачам.']]
    }
  },
  'drug-interactions': {
    he: {
      title: 'פטריות מרפא ותרופות: טבלת אינטראקציות',
      description: 'אילו פטריות מרפא לא לשלב עם מדללי דם, תרופות לסוכרת, ללחץ דם, מדכאי חיסון, טיפול בסרטן ותרופות פסיכיאטריות. טבלה לשמונה פטריות.',
      intro: 'השילובים שדורשים הכי הרבה תשומת לב הם עם מדללי דם, תרופות לסוכרת ומדכאי חיסון. אם אתם נוטלים אחת מהן, אל תתחילו פטריית מרפא לפני שדיברתם עם רופא או רוקח.',
      sections: [
        { h: 'טבלה לפי סוג תרופה', table: 'matrix' },
        { h: 'איך קוראים את הטבלה?', p: ['"לא לשלב" מסמן סיכון גבוה. "זהירות" מסמן שילוב שדורש מעקב והתייעצות. "אין מספיק מידע" לא אומר שהשילוב בטוח, אלא שאין מידע מאושר עליו.'] },
        { h: 'הרשימה המלאה לכל פטרייה', table: 'interactionLinks' }
      ],
      faq: [['אילו פטריות מסוכנות עם מדללי דם?', 'ריישי, רעמת האריה, קורדיספס, צ\'אגה ומאיטקה מסומנות באתר כשילוב שיש להימנע ממנו עם נוגדי קרישה כמו וורפרין. שיטאקי מסומנת בזהירות.'], ['אפשר לקחת פטריות מרפא עם תרופות לסוכרת?', 'רק עם רופא. כמה פטריות עלולות להוריד סוכר, ויחד עם התרופה הסוכר עלול לרדת מדי.'], ['מה לספר לרופא?', 'איזו פטרייה, באיזה מינון ובאיזו צורה, ואת כל התרופות והתוספים שאתם נוטלים.']]
    },
    en: {
      title: 'Medicinal Mushrooms and Medications: Interaction Table',
      description: 'Which medicinal mushrooms not to combine with blood thinners, diabetes and blood pressure drugs, immunosuppressants, cancer treatment and psychiatric medication.',
      intro: 'The combinations that need the most attention are with blood thinners, diabetes medication and immunosuppressants. If you take any of these, do not start a medicinal mushroom before talking to a doctor or pharmacist.',
      sections: [
        { h: 'Table by type of medication', table: 'matrix' },
        { h: 'How to read the table', p: ['"Do not combine" marks a high risk. "Caution" marks a combination that needs monitoring and advice. "Not enough data" does not mean the combination is safe, only that there is no confirmed information about it.'] },
        { h: 'The full list for each mushroom', table: 'interactionLinks' }
      ],
      faq: [['Which mushrooms are risky with blood thinners?', 'Reishi, Lion\'s Mane, Cordyceps, Chaga and Maitake are marked on this site as combinations to avoid with anticoagulants such as warfarin. Shiitake is marked with caution.'], ['Can I take medicinal mushrooms with diabetes medication?', 'Only with a doctor. Several mushrooms may lower blood sugar, and together with the medication it may drop too far.'], ['What should I tell my doctor?', 'Which mushroom, the dose and form, and every medicine and supplement you take.']]
    },
    es: {
      title: 'Hongos medicinales y medicamentos: tabla de interacciones',
      description: 'Qué hongos medicinales no combinar con anticoagulantes, fármacos para la diabetes o la tensión, inmunosupresores, tratamiento del cáncer y psicofármacos.',
      intro: 'Las combinaciones que exigen más atención son con anticoagulantes, fármacos para la diabetes e inmunosupresores. Si tomas alguno, no empieces con un hongo medicinal sin hablar antes con un médico o farmacéutico.',
      sections: [
        { h: 'Tabla por tipo de medicamento', table: 'matrix' },
        { h: 'Cómo leer la tabla', p: ['"No combinar" indica un riesgo alto. "Precaución" indica una combinación que requiere control y consulta. "Datos insuficientes" no significa que sea segura, solo que no hay información confirmada.'] },
        { h: 'La lista completa de cada hongo', table: 'interactionLinks' }
      ],
      faq: [['¿Qué hongos son peligrosos con anticoagulantes?', 'Reishi, Melena de León, Cordyceps, Chaga y Maitake figuran en este sitio como combinaciones que deben evitarse con anticoagulantes como la warfarina. El Shiitake requiere precaución.'], ['¿Puedo tomar hongos con fármacos para la diabetes?', 'Solo con un médico. Varios hongos pueden bajar el azúcar y, junto con el fármaco, puede bajar demasiado.'], ['¿Qué debo decirle al médico?', 'Qué hongo tomas, la dosis y la forma, y todos los medicamentos y suplementos que usas.']]
    },
    ru: {
      title: 'Лечебные грибы и лекарства: таблица взаимодействий',
      description: 'Какие лечебные грибы нельзя сочетать с антикоагулянтами, препаратами от диабета и давления, иммунодепрессантами, лечением рака и психиатрическими препаратами.',
      intro: 'Больше всего внимания требуют сочетания с антикоагулянтами, препаратами от диабета и иммунодепрессантами. Если вы принимаете что-то из этого, не начинайте приём грибов без разговора с врачом или фармацевтом.',
      sections: [
        { h: 'Таблица по типу препарата', table: 'matrix' },
        { h: 'Как читать таблицу', p: ['«Не сочетать» означает высокий риск. «Осторожно» — сочетание, которое требует контроля и консультации. «Недостаточно данных» не означает безопасность, а лишь отсутствие подтверждённой информации.'] },
        { h: 'Полный список для каждого гриба', table: 'interactionLinks' }
      ],
      faq: [['Какие грибы опасны с антикоагулянтами?', 'Рейши, ежовик, кордицепс, чага и майтаке отмечены на сайте как сочетания, которых следует избегать с антикоагулянтами, например варфарином. С шиитаке нужна осторожность.'], ['Можно ли принимать грибы с препаратами от диабета?', 'Только с врачом. Некоторые грибы могут снижать сахар, и вместе с препаратом он может упасть слишком сильно.'], ['Что сказать врачу?', 'Какой гриб, доза и форма, а также все лекарства и добавки, которые вы принимаете.']]
    }
  },
  'blood-thinners': {
    he: {
      title: 'פטריות מרפא ומדללי דם: מה אסור לשלב',
      description: 'ריישי, רעמת האריה, קורדיספס, צ\'אגה ומאיטקה עם וורפרין, אספירין וקלופידוגרל: מה הסיכון, מה ידוע על כל פטרייה ומה עושים לפני ניתוח.',
      intro: 'לא מומלץ לשלב ריישי, רעמת האריה, קורדיספס, צ\'אגה או מאיטקה עם מדללי דם כמו וורפרין, אספירין או קלופידוגרל. הן עלולות להגביר את הסיכון לדימום.',
      sections: [
        { h: 'מה ידוע על כל פטרייה', table: 'med:anticoagulants' },
        { h: 'מה עושים אם כבר לקחתם?', p: ['אל תפסיקו את התרופה על דעת עצמכם. הפסיקו את הפטרייה ודברו עם הרופא או הרוקח. דימום שלא נעצר, צואה שחורה או מכה בראש מחייבים פנייה דחופה לטיפול רפואי.'] },
        { h: 'לפני ניתוח או טיפול שיניים', p: ['מפסיקים פטריות מרפא שבועיים לפני ניתוח, ומספרים עליהן לצוות הרפואי. גם לפני עקירה או השתלה כדאי לספר לרופא השיניים.'] }
      ],
      faq: [['אפשר לקחת ריישי עם אספירין?', 'לא מומלץ. ריישי עלולה להגביר את הסיכון לדימום יחד עם תרופות נוגדות טסיות כמו אספירין.'], ['יש פטרייה בטוחה עם קומדין?', 'אין פטרייה שאפשר לומר עליה שהיא בטוחה עם קומדין בלי רופא. בזנב התרנגול ובטרמלה פשוט אין מספיק מידע, ושיטאקי דורשת זהירות.']]
    },
    en: {
      title: 'Medicinal Mushrooms and Blood Thinners: What Not to Combine',
      description: 'Reishi, Lion\'s Mane, Cordyceps, Chaga and Maitake with warfarin, aspirin or clopidogrel: the risk, what is known about each mushroom and what to do before surgery.',
      intro: 'Reishi, Lion\'s Mane, Cordyceps, Chaga and Maitake should not be combined with blood thinners such as warfarin, aspirin or clopidogrel. They may increase the risk of bleeding.',
      sections: [
        { h: 'What is known about each mushroom', table: 'med:anticoagulants' },
        { h: 'What if you already took both?', p: ['Do not stop your medication on your own. Stop the mushroom and talk to your doctor or pharmacist. Bleeding that does not stop, black stools or a blow to the head need urgent medical care.'] },
        { h: 'Before surgery or dental work', p: ['Stop medicinal mushrooms two weeks before surgery and tell your medical team about them. Tell your dentist too before an extraction or implant.'] }
      ],
      faq: [['Can I take Reishi with aspirin?', 'It is not recommended. Reishi may increase the risk of bleeding together with antiplatelet drugs such as aspirin.'], ['Is any mushroom safe with warfarin?', 'No mushroom can be called safe with warfarin without a doctor. For Turkey Tail and Tremella there is simply not enough information, and Shiitake calls for caution.']]
    },
    es: {
      title: 'Hongos medicinales y anticoagulantes: qué no combinar',
      description: 'Reishi, Melena de León, Cordyceps, Chaga y Maitake con warfarina, aspirina o clopidogrel: el riesgo, qué se sabe de cada hongo y qué hacer antes de una operación.',
      intro: 'No conviene combinar Reishi, Melena de León, Cordyceps, Chaga ni Maitake con anticoagulantes o antiagregantes como warfarina, aspirina o clopidogrel. Pueden aumentar el riesgo de hemorragia.',
      sections: [
        { h: 'Qué se sabe de cada hongo', table: 'med:anticoagulants' },
        { h: '¿Y si ya tomaste ambos?', p: ['No suspendas tu medicación por tu cuenta. Deja el hongo y habla con tu médico o farmacéutico. Una hemorragia que no cede, heces negras o un golpe en la cabeza requieren atención urgente.'] },
        { h: 'Antes de una operación o del dentista', p: ['Suspende los hongos medicinales dos semanas antes de una operación e informa al equipo médico. Avisa también al dentista antes de una extracción o un implante.'] }
      ],
      faq: [['¿Puedo tomar Reishi con aspirina?', 'No se recomienda. El Reishi puede aumentar el riesgo de hemorragia junto con antiagregantes como la aspirina.'], ['¿Hay algún hongo seguro con warfarina?', 'Ninguno puede llamarse seguro con warfarina sin un médico. Sobre la Cola de Pavo y la Tremella no hay información suficiente, y el Shiitake requiere precaución.']]
    },
    ru: {
      title: 'Лечебные грибы и антикоагулянты: что нельзя сочетать',
      description: 'Рейши, ежовик, кордицепс, чага и майтаке с варфарином, аспирином или клопидогрелом: в чём риск, что известно о каждом грибе и что делать перед операцией.',
      intro: 'Рейши, ежовик, кордицепс, чагу и майтаке не стоит сочетать с препаратами, разжижающими кровь: варфарином, аспирином, клопидогрелом. Они могут повысить риск кровотечения.',
      sections: [
        { h: 'Что известно о каждом грибе', table: 'med:anticoagulants' },
        { h: 'Что делать, если вы уже приняли оба?', p: ['Не прекращайте приём лекарства самостоятельно. Прекратите приём гриба и поговорите с врачом или фармацевтом. Неостанавливающееся кровотечение, чёрный стул или удар головой требуют срочной помощи.'] },
        { h: 'Перед операцией или стоматологом', p: ['Прекратите приём грибов за две недели до операции и сообщите о них врачам. Предупредите и стоматолога перед удалением зуба или имплантацией.'] }
      ],
      faq: [['Можно ли принимать рейши с аспирином?', 'Не рекомендуется. Рейши может повысить риск кровотечения вместе с антиагрегантами, такими как аспирин.'], ['Есть ли гриб, безопасный с варфарином?', 'Ни один гриб нельзя назвать безопасным с варфарином без врача. О траметесе и тремелле просто недостаточно данных, а с шиитаке нужна осторожность.']]
    }
  },
  'diabetes-medication': {
    he: {
      title: 'פטריות מרפא ותרופות לסוכרת: ממה להיזהר',
      description: 'למה ריישי, צ\'אגה, קורדיספס, רעמת האריה, זנב התרנגול, מאיטקה ושיטאקי דורשות זהירות עם אינסולין ומטפורמין, ומהם הסימנים לירידת סוכר.',
      intro: 'כמה פטריות מרפא עלולות להוריד את הסוכר בדם. יחד עם אינסולין, מטפורמין או תרופה אחרת לסוכרת, הסוכר עלול לרדת מדי. צ\'אגה מסומנת באתר כשילוב שיש להימנע ממנו, והאחרות דורשות זהירות.',
      sections: [
        { h: 'מה ידוע על כל פטרייה', table: 'med:diabetes' },
        { h: 'סימנים לירידת סוכר', p: ['רעד, הזעה, רעב פתאומי, דופק מהיר, בלבול או חולשה. אם מופיעים סימנים כאלה, בודקים סוכר ופועלים לפי ההנחיות שקיבלתם מהרופא. איבוד הכרה הוא מצב חירום.'] },
        { h: 'לפני שמתחילים', list: ['מדברים עם הרופא או עם צוות הסוכרת.', 'לא משנים מינון של תרופה לבד.', 'אם הרופא אישר, מתחילים במינון נמוך ומודדים סוכר לעיתים קרובות יותר.'] }
      ],
      faq: [['האם פטריות מרפא מטפלות בסוכרת?', 'לא. הן אינן תחליף לטיפול בסוכרת, ואין להפסיק תרופות בגללן.'], ['אפשר לקחת ריישי עם מטפורמין?', 'רק באישור רופא ובמעקב סוכר, כי השילוב עלול להוריד את הסוכר יותר מדי.']]
    },
    en: {
      title: 'Medicinal Mushrooms and Diabetes Medication: What to Watch',
      description: 'Why Reishi, Chaga, Cordyceps, Lion\'s Mane, Turkey Tail, Maitake and Shiitake need care with insulin and metformin, and the signs of low blood sugar.',
      intro: 'Several medicinal mushrooms may lower blood sugar. Together with insulin, metformin or another diabetes drug, it may drop too far. Chaga is marked on this site as a combination to avoid, and the others need caution.',
      sections: [
        { h: 'What is known about each mushroom', table: 'med:diabetes' },
        { h: 'Signs of low blood sugar', p: ['Shaking, sweating, sudden hunger, a fast heartbeat, confusion or weakness. If these appear, check your blood sugar and follow the plan your doctor gave you. Loss of consciousness is an emergency.'] },
        { h: 'Before you start', list: ['Talk to your doctor or diabetes team.', 'Do not change a medication dose on your own.', 'If your doctor agrees, start low and measure your blood sugar more often.'] }
      ],
      faq: [['Do medicinal mushrooms treat diabetes?', 'No. They do not replace diabetes treatment, and you should not stop medication because of them.'], ['Can I take Reishi with metformin?', 'Only if your doctor agrees and you monitor your blood sugar, because the combination may lower it too much.']]
    },
    es: {
      title: 'Hongos medicinales y fármacos para la diabetes: precauciones',
      description: 'Por qué Reishi, Chaga, Cordyceps, Melena de León, Cola de Pavo, Maitake y Shiitake exigen cuidado con insulina y metformina, y cuáles son los signos de hipoglucemia.',
      intro: 'Varios hongos medicinales pueden bajar el azúcar en sangre. Junto con insulina, metformina u otro fármaco, puede bajar demasiado. El Chaga figura en este sitio como combinación que debe evitarse, y los demás requieren precaución.',
      sections: [
        { h: 'Qué se sabe de cada hongo', table: 'med:diabetes' },
        { h: 'Signos de hipoglucemia', p: ['Temblor, sudor, hambre repentina, pulso rápido, confusión o debilidad. Si aparecen, mide tu azúcar y sigue las indicaciones de tu médico. La pérdida de conciencia es una emergencia.'] },
        { h: 'Antes de empezar', list: ['Habla con tu médico o equipo de diabetes.', 'No cambies la dosis de un fármaco por tu cuenta.', 'Si el médico está de acuerdo, empieza con poco y mide el azúcar con más frecuencia.'] }
      ],
      faq: [['¿Los hongos medicinales tratan la diabetes?', 'No. No sustituyen el tratamiento y no debes suspender la medicación por ellos.'], ['¿Puedo tomar Reishi con metformina?', 'Solo si tu médico lo aprueba y controlas el azúcar, porque la combinación puede bajarlo demasiado.']]
    },
    ru: {
      title: 'Лечебные грибы и препараты от диабета: на что обратить внимание',
      description: 'Почему рейши, чага, кордицепс, ежовик, траметес, майтаке и шиитаке требуют осторожности с инсулином и метформином, и каковы признаки низкого сахара.',
      intro: 'Некоторые лечебные грибы могут снижать сахар в крови. Вместе с инсулином, метформином или другим препаратом он может упасть слишком сильно. Чага отмечена на сайте как сочетание, которого следует избегать, остальные требуют осторожности.',
      sections: [
        { h: 'Что известно о каждом грибе', table: 'med:diabetes' },
        { h: 'Признаки низкого сахара', p: ['Дрожь, потливость, внезапный голод, частый пульс, спутанность или слабость. Если они появились, измерьте сахар и действуйте по плану врача. Потеря сознания — экстренная ситуация.'] },
        { h: 'До начала приёма', list: ['Поговорите с лечащим врачом.', 'Не меняйте дозу препарата самостоятельно.', 'Если врач согласен, начните с малой дозы и чаще измеряйте сахар.'] }
      ],
      faq: [['Лечат ли грибы диабет?', 'Нет. Они не заменяют лечение, и из-за них нельзя прекращать приём лекарств.'], ['Можно ли принимать рейши с метформином?', 'Только с согласия врача и под контролем сахара: вместе они могут снизить его слишком сильно.']]
    }
  },
  'reishi-vs-lions-mane': {
    image: 'reishi',
    he: {
      title: 'ריישי או רעמת האריה: מה ההבדל ומה לבחור?',
      description: 'השוואה בין ריישי לרעמת האריה: למה כל אחת משמשת, מתי לוקחים, מינון ובטיחות, ואיך מחליטים ביניהן.',
      intro: 'ריישי מתאימה למי שמחפש שינה ורוגע, ולוקחים אותה בערב. רעמת האריה מתאימה למי שמחפש ריכוז וזיכרון, ולוקחים אותה בבוקר.',
      sections: [
        { h: 'השוואה קצרה', table: 'compare:reishi,lions_mane' },
        { h: 'מתי לבחור ריישי?', link: 'reishi', p: ['כשהקושי העיקרי הוא מתח, קושי להירדם או שינה לא רגועה, ואתם לא נוטלים מדללי דם, תרופות ללחץ דם או לסוכרת.'] },
        { h: 'מתי לבחור רעמת האריה?', link: 'lions_mane', p: ['כשהמטרה היא ריכוז, זיכרון או בהירות מחשבתית במהלך היום, ואתם לא נוטלים מדללי דם או תרופות פסיכיאטריות.'] },
        { h: 'אפשר לשלב ביניהן?', p: ['במאגר האינטראקציות של האתר לא מופיע שילוב אסור ביניהן, אבל שתיהן עלולות להשפיע על קרישת הדם ועל הסוכר. מתחילים באחת, ומוסיפים את השנייה רק אחרי שרואים איך הגוף מגיב.'] }
      ],
      faq: [['מה עדיף לחרדה, ריישי או רעמת האריה?', 'ריישי מזוהה יותר עם רוגע ושינה. רעמת האריה מוזכרת באתר לעזרה בחרדה קלה. חרדה מתמשכת היא סיבה לפנות לאיש מקצוע.'], ['אפשר לקחת את שתיהן באותו יום?', 'נהוג לקחת רעמת האריה בבוקר וריישי בערב, אחרי שניסיתם כל אחת בנפרד.']]
    },
    en: {
      title: 'Reishi vs Lion\'s Mane: What Is the Difference?',
      description: 'Reishi and Lion\'s Mane compared: what each is used for, when to take it, dosage and safety, and how to decide between them.',
      intro: 'Reishi suits people looking for sleep and calm, and is taken in the evening. Lion\'s Mane suits people looking for focus and memory, and is taken in the morning.',
      sections: [
        { h: 'Quick comparison', table: 'compare:reishi,lions_mane' },
        { h: 'When to choose Reishi', link: 'reishi', p: ['When the main difficulty is stress, falling asleep or restless sleep, and you do not take blood thinners, blood pressure or diabetes medication.'] },
        { h: 'When to choose Lion\'s Mane', link: 'lions_mane', p: ['When the goal is focus, memory or mental clarity during the day, and you do not take blood thinners or psychiatric medication.'] },
        { h: 'Can you combine them?', p: ['The interaction list on this site does not include a warning against taking the two together, but both may affect blood clotting and blood sugar. Start with one, and add the other only after you see how your body responds.'] }
      ],
      faq: [['Is Reishi or Lion\'s Mane better for anxiety?', 'Reishi is more associated with calm and sleep. Lion\'s Mane is mentioned on this site for mild anxiety. Ongoing anxiety is a reason to see a professional.'], ['Can I take both on the same day?', 'People usually take Lion\'s Mane in the morning and Reishi in the evening, after trying each one separately.']]
    },
    es: {
      title: 'Reishi o Melena de León: diferencias y cuál elegir',
      description: 'Comparación entre Reishi y Melena de León: para qué se usa cada uno, cuándo tomarlo, dosis y seguridad, y cómo decidir.',
      intro: 'El Reishi es para quien busca sueño y calma, y se toma por la noche. La Melena de León es para quien busca concentración y memoria, y se toma por la mañana.',
      sections: [
        { h: 'Comparación rápida', table: 'compare:reishi,lions_mane' },
        { h: 'Cuándo elegir Reishi', link: 'reishi', p: ['Cuando la dificultad principal es el estrés, conciliar el sueño o un sueño inquieto, y no tomas anticoagulantes ni fármacos para la tensión o la diabetes.'] },
        { h: 'Cuándo elegir Melena de León', link: 'lions_mane', p: ['Cuando el objetivo es la concentración, la memoria o la claridad mental durante el día, y no tomas anticoagulantes ni psicofármacos.'] },
        { h: '¿Se pueden combinar?', p: ['La lista de interacciones de este sitio no incluye una advertencia contra tomar ambos, pero los dos pueden afectar la coagulación y el azúcar. Empieza con uno y añade el otro solo cuando veas cómo responde tu cuerpo.'] }
      ],
      faq: [['¿Qué es mejor para la ansiedad?', 'El Reishi se asocia más con la calma y el sueño. La Melena de León se menciona en este sitio para la ansiedad leve. Una ansiedad persistente es motivo para acudir a un profesional.'], ['¿Puedo tomar ambos el mismo día?', 'Lo habitual es Melena de León por la mañana y Reishi por la noche, después de probar cada uno por separado.']]
    },
    ru: {
      title: 'Рейши или ежовик гребенчатый: в чём разница?',
      description: 'Сравнение рейши и ежовика гребенчатого: для чего применяют, когда принимать, дозировка, безопасность и как выбрать.',
      intro: 'Рейши подходит тем, кому нужны сон и спокойствие, его принимают вечером. Ежовик подходит тем, кому нужны концентрация и память, его принимают утром.',
      sections: [
        { h: 'Краткое сравнение', table: 'compare:reishi,lions_mane' },
        { h: 'Когда выбрать рейши', link: 'reishi', p: ['Когда главная трудность — стресс, засыпание или беспокойный сон, и вы не принимаете антикоагулянты, препараты от давления или диабета.'] },
        { h: 'Когда выбрать ежовик', link: 'lions_mane', p: ['Когда цель — концентрация, память или ясность мыслей днём, и вы не принимаете антикоагулянты или психиатрические препараты.'] },
        { h: 'Можно ли их сочетать?', p: ['В списке взаимодействий на сайте нет предупреждения против их совместного приёма, но оба могут влиять на свёртываемость крови и сахар. Начните с одного и добавляйте второй, только увидев реакцию организма.'] }
      ],
      faq: [['Что лучше при тревоге?', 'Рейши больше связывают со спокойствием и сном. Ежовик упоминается на сайте при лёгкой тревоге. Постоянная тревога — повод обратиться к специалисту.'], ['Можно ли принимать оба в один день?', 'Обычно ежовик принимают утром, а рейши вечером, сначала попробовав каждый отдельно.']]
    }
  }
};

// The languages that are not written above come from content/i18n/<lang>.json.
for (const [lang, x] of Object.entries(EXTRA_GUIDES)) {
  LABELS[lang] = x.labels;
  KNOWN_FOR[lang] = x.knownFor;
  WHENS[lang] = x.when;
  for (const [key, name] of Object.entries(x.meds)) MEDS[key][lang] = name;
  for (const [slug, guide] of Object.entries(x.guides)) GUIDE_CONTENT[slug][lang] = guide;
}
GUIDE_CONTENT['find-by-condition'] = FINDER;
// The guides that cover every mushroom changed when maitake and shiitake were added.
for (const slug of ['medicinal-mushrooms', 'which-mushroom', 'dosage', 'drug-interactions', 'blood-thinners', 'diabetes-medication', 'antidepressants', 'who-should-avoid', 'find-by-condition']) {
  for (const lang of Object.keys(LABELS)) GUIDE_CONTENT[slug][lang].updated = '2026-12-31';
}

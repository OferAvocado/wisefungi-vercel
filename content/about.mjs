// The About page. The first section is the owner's own account (2026-12-27).
import { FEATURES } from '../src/seo/about-site.js';
import { EXTRA_GUIDES } from './i18n/index.mjs';

export const ABOUT = {
  he: {
    title: 'אודות Wise Fungi',
    description: 'מי עומד מאחורי Wise Fungi, למה האתר נבנה, מה יש בו ואיך לקרוא את המידע על פטריות מרפא.',
    intro: 'Wise Fungi הוא אתר מידע על פטריות מרפא, שנבנה כדי שהמידע יהיה נגיש לכולם.',
    sections: [
      { h: 'מי עומד מאחורי האתר', p: ['אני עומד מאחורי המידע באתר. למדתי על פטריות מרפא במשך שנה, ובניתי אתר מידע נגיש לציבור.'] },
      { h: 'מה תמצאו כאן', p: ['מידע על שמונה פטריות: ריישי, רעמת האריה, קורדיספס, צ\'אגה, זנב התרנגול, טרמלה, מאיטקה ושיטאקי. לכל אחת יש דף עם שימושים, מינון והתוויות נגד, ודף נפרד על שילוב עם תרופות ותוספים. האתר זמין בתשע שפות.'] },
      { h: 'איך לקרוא את המידע', list: ['"לא לשלב" מסמן סיכון גבוה.', '"זהירות" מסמן שילוב שדורש התייעצות ומעקב.', '"אין מספיק מידע" לא אומר שהשילוב בטוח.'] },
      { h: 'מה האתר לא עושה', p: ['האתר לא מאבחן, לא מטפל ולא מחליף רופא או רוקח. אל תפסיקו ואל תשנו טיפול תרופתי בגלל מידע שקראתם כאן.'] }
    ]
  },
  en: {
    title: 'About Wise Fungi',
    description: 'Who is behind Wise Fungi, why the site was built, what it covers and how to read its information on medicinal mushrooms.',
    intro: 'Wise Fungi is an information site about medicinal mushrooms, built to make that information accessible to everyone.',
    sections: [
      { h: 'Who is behind the site', p: ['I stand behind the information on this site. I spent a year learning about medicinal mushrooms and built an information site that is open to the public.'] },
      { h: 'What you will find here', p: ['Information on eight mushrooms: Reishi, Lion\'s Mane, Cordyceps, Chaga, Turkey Tail, Tremella, Maitake and Shiitake. Each has a page on uses, dosage and contraindications, and a separate page on combining it with medications and supplements. The site is available in nine languages.'] },
      { h: 'How to read the information', list: ['"Do not combine" marks a high risk.', '"Caution" marks a combination that needs advice and monitoring.', '"Not enough data" does not mean a combination is safe.'] },
      { h: 'What the site does not do', p: ['The site does not diagnose, treat or replace a doctor or pharmacist. Do not stop or change a medication because of something you read here.'] }
    ]
  },
  es: {
    title: 'Acerca de Wise Fungi',
    description: 'Quién está detrás de Wise Fungi, por qué se creó el sitio, qué contiene y cómo leer su información sobre hongos medicinales.',
    intro: 'Wise Fungi es un sitio de información sobre hongos medicinales, creado para que esa información sea accesible para todos.',
    sections: [
      { h: 'Quién está detrás del sitio', p: ['Yo respondo por la información de este sitio. Dediqué un año a aprender sobre hongos medicinales y construí un sitio de información abierto al público.'] },
      { h: 'Qué encontrarás aquí', p: ['Información sobre ocho hongos: Reishi, Melena de León, Cordyceps, Chaga, Cola de Pavo, Tremella, Maitake y Shiitake. Cada uno tiene una página con usos, dosis y contraindicaciones, y otra sobre su combinación con medicamentos y suplementos. El sitio está disponible en nueve idiomas.'] },
      { h: 'Cómo leer la información', list: ['"No combinar" indica un riesgo alto.', '"Precaución" indica una combinación que requiere consulta y seguimiento.', '"Datos insuficientes" no significa que la combinación sea segura.'] },
      { h: 'Lo que el sitio no hace', p: ['El sitio no diagnostica, no trata y no sustituye a un médico o farmacéutico. No dejes ni cambies un medicamento por algo que hayas leído aquí.'] }
    ]
  },
  ru: {
    title: 'О сайте Wise Fungi',
    description: 'Кто стоит за Wise Fungi, зачем создан сайт, что на нём есть и как читать информацию о лечебных грибах.',
    intro: 'Wise Fungi — информационный сайт о лечебных грибах, созданный, чтобы эта информация была доступна каждому.',
    sections: [
      { h: 'Кто стоит за сайтом', p: ['Я отвечаю за информацию на этом сайте. Я год изучал лечебные грибы и создал информационный сайт, открытый для всех.'] },
      { h: 'Что здесь есть', p: ['Информация о восьми грибах: рейши, ежовик гребенчатый, кордицепс, чага, траметес, тремелла, майтаке и шиитаке. У каждого есть страница о применении, дозировке и противопоказаниях и отдельная страница о сочетании с лекарствами и добавками. Сайт доступен на девяти языках.'] },
      { h: 'Как читать информацию', list: ['«Не сочетать» означает высокий риск.', '«Осторожно» означает, что нужны консультация и наблюдение.', '«Недостаточно данных» не значит, что сочетание безопасно.'] },
      { h: 'Чего сайт не делает', p: ['Сайт не ставит диагнозы, не лечит и не заменяет врача или фармацевта. Не прекращайте и не меняйте лечение из-за прочитанного здесь.'] }
    ]
  }
};
for (const [lang, x] of Object.entries(EXTRA_GUIDES)) ABOUT[lang] = x.about;
// The second section says what the site offers.
for (const [lang, page] of Object.entries(ABOUT)) page.sections[1].list = FEATURES[lang];

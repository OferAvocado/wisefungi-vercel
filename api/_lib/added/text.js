// Names, taglines, use, dosage and search words of the mushrooms that live in code.
// The longer page text is in ../pages/{lang}.js, like that of the other mushrooms.
const byLang = (he, en, es, ru, ar, fr, de, pt, it) => ({ he, en, es, ru, ar, fr, de, pt, it });

export const MUSHROOMS = {
  maitake: {
    scientific_name: 'Grifola frondosa',
    name: byLang('מאיטקה', 'Maitake', 'Maitake', 'Майтаке', 'المايتاكي', 'Maitake', 'Maitake', 'Maitake', 'Maitake'),
    subtitle: byLang(
      'הפטרייה הרוקדת<br />חיסון • סוכר • איזון',
      'The Dancing Mushroom<br />Immunity • Blood sugar • Balance',
      'El hongo danzante<br />Inmunidad • Azúcar • Equilibrio',
      'Танцующий гриб<br />Иммунитет • Сахар • Баланс',
      'الفطر الراقص<br />مناعة • سكر • توازن',
      'Le champignon dansant<br />Immunité • Glycémie • Équilibre',
      'Der tanzende Pilz<br />Immunsystem • Blutzucker • Balance',
      'O cogumelo dançante<br />Imunidade • Açúcar no sangue • Equilíbrio',
      'Il fungo danzante<br />Difese • Glicemia • Equilibrio'
    ),
    keywords: {
      he: [
        'מאיטקה', 'מאיטאקי', 'מייטקה', 'פטרייה רוקדת', 'הפטרייה הרוקדת', 'תרנגולת היער', 'ביתא גלוקן', 'בטא גלוקן',
        'חיסון', 'מערכת חיסון', 'חולשה חיסונית', 'מחלות חורף', 'צינון', 'נזלת', 'חום', 'זיהומים חוזרים',
        'סוכר בדם', 'סוכרת', 'תנגודת לאינסולין', 'שחלות פוליציסטיות', 'ביוץ', 'לחץ דם', 'כולסטרול', 'השמנה', 'כבד שומני', 'כליות',
        'זיכרון', 'ירידה קוגניטיבית', 'דמנציה', 'אלצהיימר', 'פרקינסון', 'ערפל מוחי', 'דיכאון', 'מצב רוח', 'חרדה', 'מתח',
        'קוליטיס', 'קרוהן', 'מעי רגיז', 'עיכול', 'טחורים', 'אלרגיה', 'אקזמה', 'דלקת כרונית', 'בריחת סידן', 'אוסטאופורוזיס', 'עצמות',
        'סרטן', 'כימותרפיה', 'תמיכה אונקולוגית', 'תופעות לוואי', 'הזדקנות', 'עייפות', 'פיברומיאלגיה', 'גיל המעבר', 'ויטמין D', 'נוגדי חמצון'
      ],
      en: [
        'maitake', 'hen of the woods', 'dancing mushroom', 'grifola', 'D-fraction', 'SX-fraction', 'beta glucan',
        'immune', 'immunity', 'winter illness', 'cold', 'runny nose', 'fever', 'infections',
        'blood sugar', 'diabetes', 'insulin resistance', 'PCOS', 'polycystic ovary', 'ovulation', 'blood pressure', 'hypertension', 'cholesterol', 'obesity', 'fatty liver', 'kidney',
        'memory', 'cognitive decline', 'dementia', 'alzheimer', 'parkinson', 'brain fog', 'depression', 'mood', 'anxiety', 'stress',
        'colitis', 'crohn', 'IBS', 'digestion', 'hemorrhoids', 'allergy', 'eczema', 'chronic inflammation', 'osteoporosis', 'bones',
        'cancer', 'chemotherapy', 'cancer support', 'side effects', 'aging', 'fatigue', 'fibromyalgia', 'menopause', 'vitamin D', 'antioxidant'
      ],
      es: ['hongo danzante', 'gallina del bosque', 'inmunidad', 'azúcar en sangre', 'resistencia a la insulina', 'ovario poliquístico', 'ovulación', 'presión arterial', 'colesterol', 'hígado graso', 'memoria', 'alergia', 'huesos', 'quimioterapia', 'betaglucanos', 'vitamina D'],
      ru: ['мейтаке', 'гриб-баран', 'грифола', 'танцующий гриб', 'иммунитет', 'сахар в крови', 'инсулинорезистентность', 'поликистоз яичников', 'овуляция', 'давление', 'холестерин', 'жировая печень', 'память', 'аллергия', 'кости', 'химиотерапия', 'бета-глюканы', 'витамин D'],
      ar: ['مايتاكي', 'الفطر الراقص', 'دجاجة الغابة', 'بيتا غلوكان'],
      fr: ['poule des bois', 'polypore en touffe', 'champignon dansant', 'bêta-glucanes'],
      de: ['Klapperschwamm', 'Laubporling', 'tanzender Pilz', 'Beta-Glucane'],
      pt: ['galinha-do-bosque', 'cogumelo dançante', 'betaglucanos'],
      it: ['grifone', 'grifola', 'fungo danzante', 'beta-glucani']
    }
  },
  shiitake: {
    scientific_name: 'Lentinula edodes',
    name: byLang('שיטאקי', 'Shiitake', 'Shiitake', 'Шиитаке', 'الشيتاكي', 'Shiitake', 'Shiitake', 'Shiitake', 'Shiitake'),
    subtitle: byLang(
      'הפטרייה הריחנית<br />חיסון • הזנה • נוגדי־חמצון',
      'The Fragrant Mushroom<br />Immunity • Nourishment • Antioxidants',
      'El hongo fragante<br />Inmunidad • Nutrición • Antioxidantes',
      'Ароматный гриб<br />Иммунитет • Питание • Антиоксиданты',
      'الفطر العطري<br />مناعة • تغذية • مضادات أكسدة',
      'Le champignon parfumé<br />Immunité • Nutrition • Antioxydants',
      'Der duftende Pilz<br />Immunsystem • Nährstoffe • Antioxidantien',
      'O cogumelo perfumado<br />Imunidade • Nutrição • Antioxidantes',
      'Il fungo profumato<br />Difese • Nutrimento • Antiossidanti'
    ),
    keywords: {
      he: [
        'שיטאקי', 'שיטקה', 'שיטאקה', 'שיטקי', 'שיאטקי', 'הפטרייה הריחנית', 'לנטינן', 'ביתא גלוקן', 'בטא גלוקן',
        'חיסון', 'מערכת חיסון', 'חולשה חיסונית', 'מחלות חורף', 'צינון', 'שפעת', 'זיהום ויראלי', 'וירוס הפפילומה', 'פפילומה', 'יבלות', 'קונדילומה', 'הרפס', 'קנדידה',
        'כולסטרול', 'טריגליצרידים', 'שומנים בדם', 'לחץ דם', 'סוכרת', 'סוכר בדם', 'השמנה', 'כבד שומני', 'אנזימי כבד',
        'קוליטיס', 'קרוהן', 'מעי רגיז', 'מיקרוביום', 'חיידקי מעי', 'חניכיים', 'רובד', 'שיניים', 'קדחת השחת', 'אלרגיה', 'אסתמה', 'אקזמה',
        'שינה', 'מתח', 'חרדה', 'דיכאון', 'מצב רוח', 'זיכרון', 'דמנציה', 'טרשת נפוצה', 'ערפל מוחי',
        'סרטן', 'כימותרפיה', 'תמיכה אונקולוגית', 'תופעות לוואי', 'דלקת מפרקים', 'מפרקים', 'בריחת סידן', 'אוסטאופורוזיס', 'עצמות', 'שרירים', 'אובדן שריר',
        'עייפות', 'פיברומיאלגיה', 'הזדקנות עור', 'קמטים', 'ויטמין D', 'נוגדי חמצון'
      ],
      en: [
        'shiitake', 'shitake', 'fragrant mushroom', 'black forest mushroom', 'xianggu', 'lentinus edodes', 'AHCC', 'lentinan', 'beta glucan',
        'immune', 'immunity', 'winter illness', 'cold', 'flu', 'viral infection', 'HPV', 'genital warts', 'herpes', 'candida',
        'cholesterol', 'triglycerides', 'blood pressure', 'hypertension', 'diabetes', 'blood sugar', 'obesity', 'fatty liver', 'liver enzymes',
        'colitis', 'crohn', 'IBS', 'gut bacteria', 'microbiome', 'gum health', 'gingivitis', 'dental plaque', 'hay fever', 'allergy', 'asthma', 'eczema',
        'sleep', 'stress', 'anxiety', 'depression', 'mood', 'memory', 'dementia', 'multiple sclerosis', 'brain fog',
        'cancer', 'chemotherapy', 'cancer support', 'side effects', 'arthritis', 'joints', 'osteoporosis', 'bones', 'muscle loss',
        'fatigue', 'fibromyalgia', 'skin aging', 'wrinkles', 'vitamin D', 'antioxidant'
      ],
      es: ['hongo fragante', 'seta china', 'inmunidad', 'gripe', 'verrugas genitales', 'papiloma', 'colesterol', 'triglicéridos', 'presión arterial', 'azúcar en sangre', 'hígado graso', 'encías', 'alergia', 'sueño', 'huesos', 'músculo', 'quimioterapia', 'betaglucanos', 'vitamina D'],
      ru: ['сиитаке', 'шитаке', 'ароматный гриб', 'сянгу', 'иммунитет', 'грипп', 'ВПЧ', 'папиллома', 'бородавки', 'холестерин', 'триглицериды', 'давление', 'сахар в крови', 'жировая печень', 'дёсны', 'зубной налёт', 'аллергия', 'сон', 'кости', 'мышцы', 'химиотерапия', 'бета-глюканы', 'витамин D'],
      ar: ['شيتاكي', 'شيتاكيه', 'شيتاك', 'الفطر العطري', 'بيتا غلوكان'],
      fr: ['shiitaké', 'lentin du chêne', 'champignon parfumé', 'bêta-glucanes'],
      de: ['Shitake', 'Pasaniapilz', 'duftender Pilz', 'Beta-Glucane'],
      pt: ['cogumelo perfumado', 'shitake', 'betaglucanos'],
      it: ['fungo profumato', 'shitake', 'beta-glucani']
    }
  }
};

// The same use and dosage as the other mushrooms, plus one line on eating it.
export const USAGE = byLang(
  'ניתן לצרוך כתמצית נוזלית או קפסולות.\nמומלץ לקחת בבוקר על בטן ריקה, ולא לאכול כשעה-שעתיים לאחר מכן.\nאפשר גם לאכול אותה כמזון, מבושלת היטב.',
  'Can be consumed as a liquid extract or capsules.\nIt is recommended to take in the morning on an empty stomach.\nDo not eat for about an hour or two after that.\nIt can also be eaten as food, well cooked.',
  'Puede consumirse como extracto líquido o en cápsulas.\nSe recomienda tomar por la mañana con el estómago vacío.\nNo comer durante aproximadamente una o dos horas después.\nTambién se puede comer como alimento, bien cocinado.',
  'Можно употреблять в виде жидкого экстракта или капсул.\nРекомендуется принимать утром натощак.\nПосле этого не есть около часа-двух.\nЕго можно также есть как продукт, хорошо приготовленным.',
  'يمكن تناوله كمستخلص سائل أو كبسولات.\nيُفضَّل تناوله صباحًا على معدة فارغة.\nلا تأكل بعده لمدة ساعة إلى ساعتين.\nيمكن أيضًا أكله كطعام بعد طهيه جيدًا.',
  "Il se prend sous forme d'extrait liquide ou de gélules.\nDe préférence le matin, à jeun.\nNe mangez rien pendant une à deux heures ensuite.\nIl peut aussi se manger comme aliment, bien cuit.",
  'Als flüssiger Extrakt oder in Kapseln erhältlich.\nAm besten morgens auf nüchternen Magen nehmen.\nDanach ein bis zwei Stunden nichts essen.\nAuch als Lebensmittel geeignet, gut durchgegart.',
  'Pode ser tomado como extrato líquido ou em cápsulas.\nO ideal é tomar de manhã, em jejum.\nNão coma por uma ou duas horas depois.\nTambém pode ser comido como alimento, bem cozido.',
  'Si può prendere come estratto liquido o in capsule.\nMeglio al mattino, a stomaco vuoto.\nDopo, non mangiare per una o due ore.\nSi può anche mangiare come cibo, ben cotto.'
);

export const DOSAGE = byLang(
  'בקפסולות: 500–1500 מ"ג ביום.\nבתמצית: 1–3 מ"ל ביום.\n*המינון הוא כללי ויש להתאים אישית לפי איך שהגוף מגיב לפיטריה.',
  'In capsules: 500–1500 mg per day.\nIn extract: 1–3 ml per day.\n*The dosage is general and must be customized according to how the body reacts to the mushroom.',
  'En cápsulas: 500–1500 mg por día.\nEn extracto: 1–3 ml por día.\n*La dosis es general y debe personalizarse según cómo reacciona el cuerpo al hongo.',
  'В капсулах: 500–1500 мг в день.\nВ экстракте: 1–3 мл в день.\n*Дозировка является общей и должна подбираться в зависимости от реакции организма на гриб.',
  'في الكبسولات: 500–1500 ملغ يوميًا.\nفي المستخلص: 1–3 مل يوميًا.\n*الجرعة عامة، ويجب تعديلها حسب استجابة جسمك للفطر.',
  'En gélules : 500 à 1500 mg par jour.\nEn extrait : 1 à 3 ml par jour.\n*Ce dosage est général. Adaptez-le selon la réaction de votre corps au champignon.',
  'In Kapseln: 500–1500 mg pro Tag.\nAls Extrakt: 1–3 ml pro Tag.\n*Die Dosierung ist allgemein. Passe sie daran an, wie dein Körper auf den Pilz reagiert.',
  'Em cápsulas: 500–1500 mg por dia.\nEm extrato: 1–3 ml por dia.\n*A dose é geral. Ajuste conforme seu corpo reage ao cogumelo.',
  'In capsule: 500–1500 mg al giorno.\nIn estratto: 1–3 ml al giorno.\n*La dose è generale. Regolala in base a come il tuo corpo reagisce al fungo.'
);

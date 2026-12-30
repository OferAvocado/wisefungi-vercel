// Corrections the owner approved on 2026-12-30 for the interaction pages. Each one
// is tied to the exact English text it replaces, so an entry that was edited in the
// admin panel since then is left as it is.
const w = (he, en, es, ru, ar, fr, de, pt, it) => ({ he, en, es, ru, ar, fr, de, pt, it });

// was: how the old English explanation starts. to: the section it moves to.
export const FIXES = {
  reishi: [
    { name: 'Antiviral Medications (Acyclovir)', was: 'Potential for therapeutic synergy', remove: true },
    { name: 'Anticoagulants (warfarin / heparin etc.)', was: 'Reishi can increase bleeding risk', evidence: 'limited' },
    {
      name: 'CYP450 Enzyme Inhibitors (e.g., CYP3A4, CYP1A2, CYP2E1)', was: 'Reishi significantly inhibits', evidence: 'limited',
      why: w(
        'במעבדה ריישי עיכב אנזימים שמפרקים תרופות. לא ברור אם זה קורה גם בגוף. אם אתם נוטלים תרופה קבועה, שאלו רופא או רוקח.',
        'In the lab, Reishi inhibited enzymes that break down medications. It is not clear whether this also happens in the body. If you take a regular medication, ask a doctor or pharmacist.',
        'En laboratorio, el Reishi inhibió enzimas que descomponen medicamentos. No está claro si ocurre también en el cuerpo. Si tomas un medicamento de forma habitual, pregunta a un médico o farmacéutico.',
        'В лаборатории рейши подавлял ферменты, которые расщепляют лекарства. Неясно, происходит ли это в организме. Если вы постоянно принимаете лекарство, спросите врача или фармацевта.',
        'في المختبر ثبّط الريشي إنزيمات تفكك الأدوية. ليس واضحًا إن كان ذلك يحدث في الجسم أيضًا. إذا كنت تتناول دواءً بانتظام، فاسأل طبيبًا أو صيدليًا.',
        "En laboratoire, le reishi a freiné des enzymes qui dégradent les médicaments. On ne sait pas si cela se produit aussi dans le corps. Si vous prenez un médicament régulièrement, demandez à un médecin ou à un pharmacien.",
        'Im Labor hemmte Reishi Enzyme, die Medikamente abbauen. Ob das auch im Körper passiert, ist unklar. Wenn du regelmäßig ein Medikament nimmst, frag ärztlich oder in der Apotheke nach.',
        'Em laboratório, o Reishi inibiu enzimas que degradam remédios. Não está claro se isso também acontece no corpo. Se você toma um remédio de uso contínuo, pergunte a um médico ou farmacêutico.',
        "In laboratorio il Reishi ha inibito enzimi che degradano i farmaci. Non è chiaro se succeda anche nel corpo. Se prendi un farmaco regolarmente, chiedi a un medico o a un farmacista."
      )
    }
  ],
  lions_mane: [
    { name: "Acetylcholinesterase Inhibitors (Alzheimer's drugs like Donepezil)", was: "Lion's Mane exhibits mild inhibition", remove: true },
    { name: 'Antacids and Proton Pump Inhibitors (PPIs)', was: "Lion's Mane acts as a restorative", remove: true }
  ],
  cordyceps: [
    {
      name: 'Cyclosporine', was: 'Cordyceps helps reduce the kidney toxicity', to: 'use_caution', evidence: 'limited',
      why: w(
        'ציקלוספורין ניתן אחרי השתלה. אין לשלב אותו עם קורדיספס בלי אישור של צוות ההשתלה.',
        'Cyclosporine is given after a transplant. Do not combine it with Cordyceps without the approval of the transplant team.',
        'La ciclosporina se da después de un trasplante. No la combines con Cordyceps sin el visto bueno del equipo de trasplantes.',
        'Циклоспорин назначают после трансплантации. Не сочетайте его с кордицепсом без разрешения врачей, которые ведут вас после пересадки.',
        'يُعطى السيكلوسبورين بعد زراعة عضو. لا تجمعه مع الكورديسيبس من دون موافقة فريق الزراعة.',
        "La ciclosporine se donne après une greffe. Ne l'associez pas au cordyceps sans l'accord de l'équipe de greffe.",
        'Ciclosporin wird nach einer Transplantation gegeben. Kombiniere es nicht ohne Zustimmung des Transplantationsteams mit Cordyceps.',
        'A ciclosporina é usada depois de um transplante. Não combine com Cordyceps sem a aprovação da equipe de transplante.',
        "La ciclosporina si dà dopo un trapianto. Non combinarla con il Cordyceps senza l'approvazione dell'équipe del trapianto."
      )
    },
    {
      name: 'Myelogenous cancers', was: 'Animal studies showed proliferation', evidence: 'limited',
      why: w(
        'בבעלי חיים נצפה ריבוי של תאים שמהם נוצרים תאי דם אדומים, ולכן יש להימנע בסרטן דם מיאלואידי.',
        'In animals, the cells that turn into red blood cells multiplied, so avoid it with myeloid blood cancer.',
        'En animales se multiplicaron las células que dan origen a los glóbulos rojos, por eso debe evitarse con un cáncer de sangre mieloide.',
        'У животных размножались клетки, из которых образуются эритроциты, поэтому при миелоидном раке крови его следует избегать.',
        'لوحظ عند الحيوانات تكاثر الخلايا التي تتكوّن منها كريات الدم الحمراء، لذلك يجب تجنّبه في سرطان الدم النقوي.',
        "Chez l'animal, les cellules qui donnent les globules rouges se sont multipliées : il faut donc l'éviter en cas de cancer du sang myéloïde.",
        'Bei Tieren vermehrten sich Zellen, aus denen rote Blutkörperchen entstehen. Deshalb sollte man ihn bei myeloischem Blutkrebs meiden.',
        'Em animais, multiplicaram-se as células que dão origem aos glóbulos vermelhos, por isso deve ser evitado em câncer de sangue mieloide.',
        'Negli animali si sono moltiplicate le cellule da cui nascono i globuli rossi, quindi va evitato in caso di tumore del sangue mieloide.'
      )
    },
    { name: 'SSRIs / SNRIs / TCAs / MAOIs / Benzodiazepines / Antipsychotics / ADHD stimulants / Sedating antihistamines', was: '', cut: 4,
      add: {
        name: w('נוגדי דיכאון (SSRI / SNRI / TCA)', 'Antidepressants (SSRI / SNRI / TCA)', 'Antidepresivos (ISRS / IRSN / ATC)', 'Антидепрессанты (СИОЗС / СИОЗСН / ТЦА)', 'مضادات الاكتئاب (SSRI / SNRI / ثلاثية الحلقات)', 'Antidépresseurs (ISRS / IRSN / tricycliques)', 'Antidepressiva (SSRI / SNRI / Trizyklika)', 'Antidepressivos (ISRS / IRSN / tricíclicos)', 'Antidepressivi (SSRI / SNRI / triciclici)'),
        why: w(
          'דווח על דימום בשילוב של נוגדי דיכאון עם מין קרוב של קורדיספס. ספרו לרופא לפני שמשלבים, ואל תפסיקו תרופה על דעת עצמכם.',
          'Bleeding has been reported when antidepressants were combined with a related species of Cordyceps. Tell your doctor before combining them, and do not stop a medication on your own.',
          'Se ha comunicado sangrado al combinar antidepresivos con una especie cercana de Cordyceps. Díselo a tu médico antes de combinarlos y no dejes un medicamento por tu cuenta.',
          'Сообщалось о кровотечении при сочетании антидепрессантов с близким видом кордицепса. Сообщите врачу до начала приёма и не прекращайте лекарство самостоятельно.',
          'سُجّل نزيف عند الجمع بين مضادات الاكتئاب ونوع قريب من الكورديسيبس. أخبر طبيبك قبل الجمع بينهما، ولا توقف دواءً من تلقاء نفسك.',
          "Un saignement a été signalé lors de l'association d'antidépresseurs avec une espèce proche de cordyceps. Parlez-en à votre médecin avant de les associer, et n'arrêtez pas un médicament de vous-même.",
          'Bei der Kombination von Antidepressiva mit einer verwandten Cordyceps-Art wurde eine Blutung gemeldet. Sprich vor dem Kombinieren mit deiner Arztpraxis und setze kein Medikament selbst ab.',
          'Foi relatado sangramento na combinação de antidepressivos com uma espécie próxima de Cordyceps. Avise seu médico antes de combinar e não pare um remédio por conta própria.',
          'È stato segnalato un sanguinamento combinando antidepressivi con una specie vicina di Cordyceps. Parlane con il medico prima di combinarli e non sospendere un farmaco da solo.'
        ),
        evidence: 'limited'
      }
    }
  ],
  chaga: [
    { name: 'Vitamin C', was: 'Antioxidant/immune-support stack idea', remove: true },
    {
      name: 'Calcium and High-Dose Vitamin C', was: 'Chaga is very rich in oxalic acid', evidence: 'limited',
      rename: w('ויטמין C במינון גבוה', 'High-dose Vitamin C', 'Vitamina C en dosis altas', 'Витамин C в высоких дозах', 'فيتامين C بجرعة عالية', 'Vitamine C à haute dose', 'Hoch dosiertes Vitamin C', 'Vitamina C em dose alta', 'Vitamina C ad alte dosi'),
      why: w(
        "צ'אגה עשירה באוקסלט, והגוף הופך עודף של ויטמין C לאוקסלט. יחד העומס על הכליות גדל והן עלולות להיפגע.",
        'Chaga is rich in oxalate, and the body turns excess Vitamin C into oxalate. Together they add to the load on the kidneys and may harm them.',
        'El Chaga es rico en oxalato, y el cuerpo convierte el exceso de vitamina C en oxalato. Juntos aumentan la carga sobre los riñones y pueden dañarlos.',
        'Чага богата оксалатами, а избыток витамина C организм превращает в оксалаты. Вместе они увеличивают нагрузку на почки и могут их повредить.',
        'الشاغا غني بالأوكسالات، والجسم يحوّل الفائض من فيتامين C إلى أوكسالات. معًا يزداد الحمل على الكلى وقد تتضرر.',
        "Le chaga est riche en oxalate, et le corps transforme l'excès de vitamine C en oxalate. Ensemble, ils augmentent la charge sur les reins et peuvent les abîmer.",
        'Chaga enthält viel Oxalat, und der Körper wandelt überschüssiges Vitamin C in Oxalat um. Zusammen belasten sie die Nieren stärker und können ihnen schaden.',
        'O Chaga é rico em oxalato, e o corpo transforma o excesso de vitamina C em oxalato. Juntos, aumentam a carga sobre os rins e podem prejudicá-los.',
        "Il Chaga è ricco di ossalato, e il corpo trasforma la vitamina C in eccesso in ossalato. Insieme aumentano il carico sui reni e possono danneggiarli."
      )
    },
    {
      name: 'Coumadin / Warfarin', was: 'Chaga inhibits platelets independently', evidence: 'limited',
      why: w(
        "בבעלי חיים צ'אגה הפחיתה את הצטברות טסיות הדם. יחד עם קומדין הסיכון לדימום עלול לעלות, ולכן אין לשלב.",
        'In animals, Chaga reduced the clumping of blood platelets. Together with Coumadin the risk of bleeding may rise, so do not combine them.',
        'En animales, el Chaga redujo la agregación de las plaquetas. Junto con Coumadin puede aumentar el riesgo de sangrado, así que no los combines.',
        'У животных чага уменьшала слипание тромбоцитов. Вместе с Кумадином риск кровотечения может вырасти, поэтому не сочетайте их.',
        'عند الحيوانات قلّل الشاغا تكتّل الصفائح الدموية. مع الكومادين قد يزداد خطر النزيف، لذلك لا تجمع بينهما.',
        "Chez l'animal, le chaga a réduit l'agrégation des plaquettes. Avec la Coumadine, le risque de saignement peut augmenter : ne les associez pas.",
        'Bei Tieren verringerte Chaga das Verklumpen der Blutplättchen. Zusammen mit Coumadin kann das Blutungsrisiko steigen, deshalb nicht kombinieren.',
        'Em animais, o Chaga reduziu a agregação das plaquetas. Junto com o Coumadin, o risco de sangramento pode aumentar, por isso não combine.',
        "Negli animali il Chaga ha ridotto l'aggregazione delle piastrine. Insieme al Coumadin il rischio di sanguinamento può aumentare, quindi non combinarli."
      )
    }
  ],
  turkey_tail: [
    { name: 'Antibiotics', was: 'Turkey Tail enhances immune system activity', remove: true },
    {
      name: 'Immunosuppressive Biologics', was: 'Absolute contraindication', evidence: 'limited',
      why: w(
        'זנב התרנגול עשוי לעורר את מערכת החיסון, ולכן יש חשש תיאורטי שיפחית את ההשפעה של תרופות שמדכאות אותה. אין לשלב בלי הרופא המטפל.',
        'Turkey Tail may stimulate the immune system, so in theory it could reduce the effect of drugs that suppress it. Do not combine them without your doctor.',
        'La Cola de Pavo puede estimular el sistema inmunitario, así que en teoría podría reducir el efecto de los fármacos que lo suprimen. No los combines sin tu médico.',
        'Траметес может стимулировать иммунную систему, поэтому теоретически он способен ослабить действие препаратов, которые её подавляют. Не сочетайте их без лечащего врача.',
        'قد ينشّط ذيل الديك الرومي جهاز المناعة، لذلك يمكن نظريًا أن يقلل تأثير الأدوية التي تثبّطه. لا تجمع بينهما من دون الطبيب المعالج.',
        "La queue de dinde peut stimuler le système immunitaire : en théorie, elle pourrait réduire l'effet des médicaments qui le freinent. Ne les associez pas sans votre médecin.",
        'Die Schmetterlingstramete kann das Immunsystem anregen und könnte deshalb theoretisch die Wirkung von Mitteln abschwächen, die es unterdrücken. Nicht ohne deine Arztpraxis kombinieren.',
        'A Cauda de Peru pode estimular o sistema imunológico, por isso, em teoria, poderia reduzir o efeito dos remédios que o suprimem. Não combine sem o seu médico.',
        "La Coda di tacchino può stimolare il sistema immunitario, quindi in teoria potrebbe ridurre l'effetto dei farmaci che lo sopprimono. Non combinarli senza il tuo medico."
      )
    },
    {
      name: 'Chemotherapy (Fluorouracil / 5-FU derivatives)', was: 'Significant synergy', to: 'use_caution', evidence: 'limited',
      why: w(
        'המידע על השילוב הזה נוגע לתרופה PSK שניתנה בפיקוח רפואי, ולא לתוסף של זנב התרנגול. לשלב רק באישור האונקולוג.',
        'What is known about this combination concerns PSK, a medicine given under medical supervision, and not a Turkey Tail supplement. Combine only with the oncologist\'s approval.',
        'Lo que se sabe de esta combinación se refiere al PSK, un medicamento con supervisión médica, y no a un suplemento de Cola de Pavo. Combinar solo con el visto bueno del oncólogo.',
        'Сведения об этом сочетании относятся к PSK, лекарству под наблюдением врача, а не к добавке с траметесом. Сочетать только с разрешения онколога.',
        'المعروف عن هذا الجمع يخص PSK، وهو دواء أُعطي بإشراف طبي، وليس مكمّل ذيل الديك الرومي. لا تجمع بينهما إلا بموافقة طبيب الأورام.',
        "Ce que l'on sait de cette association concerne le PSK, un médicament donné sous suivi médical, et non un complément de queue de dinde. À associer seulement avec l'accord de l'oncologue.",
        'Was über diese Kombination bekannt ist, betrifft PSK, ein Medikament unter ärztlicher Aufsicht, und kein Präparat aus der Schmetterlingstramete. Nur mit Zustimmung der onkologischen Praxis kombinieren.',
        'O que se sabe sobre essa combinação se refere ao PSK, um remédio dado com supervisão médica, e não a um suplemento de Cauda de Peru. Combine só com aprovação do oncologista.',
        "Ciò che si sa di questa combinazione riguarda il PSK, un farmaco dato sotto controllo medico, e non un integratore di Coda di tacchino. Combinare solo con l'approvazione dell'oncologo."
      )
    }
  ],
  tremella: [
    { name: 'Statins (Cholesterol-lowering medications)', was: 'Safe combination', remove: true },
    {
      name: 'Radiation Therapy / Radiotherapy', was: 'Helps protect the bone marrow', to: 'use_caution', evidence: 'limited',
      why: w(
        'לא ידוע איך טרמלה משפיעה על הטיפול בהקרנות. לשלב רק באישור האונקולוג.',
        'It is not known how Tremella affects radiotherapy. Combine only with the oncologist\'s approval.',
        'No se sabe cómo afecta la Tremella a la radioterapia. Combinar solo con el visto bueno del oncólogo.',
        'Неизвестно, как тремелла влияет на лучевую терапию. Сочетать только с разрешения онколога.',
        'ليس معروفًا كيف يؤثر التريميلا في العلاج الإشعاعي. لا تجمع بينهما إلا بموافقة طبيب الأورام.',
        "On ne sait pas comment la tremella agit sur la radiothérapie. À associer seulement avec l'accord de l'oncologue.",
        'Wie sich Tremella auf die Strahlentherapie auswirkt, ist nicht bekannt. Nur mit Zustimmung der onkologischen Praxis kombinieren.',
        'Não se sabe como a Tremella afeta a radioterapia. Combine só com aprovação do oncologista.',
        "Non si sa come la Tremella influisca sulla radioterapia. Combinare solo con l'approvazione dell'oncologo."
      )
    }
  ]
};

export function applyFixes(slug, data) {
  if (!data || !FIXES[slug]) return data;
  const out = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, Array.isArray(v) ? [...v] : v]));
  const cats = Object.keys(out).filter((k) => Array.isArray(out[k]));
  for (const fix of FIXES[slug]) {
    for (const cat of cats) {
      const i = out[cat].findIndex((x) => x.name?.en === fix.name && (x.why?.en || '').startsWith(fix.was));
      if (i < 0) continue;
      const old = out[cat][i];
      if (fix.remove) { out[cat].splice(i, 1); break; }
      const name = fix.cut ? Object.fromEntries(Object.entries(old.name).map(([l, n]) => [l, n.split(' / ').slice(fix.cut).join(' / ')])) : fix.rename || old.name;
      const item = { ...old, name, why: fix.why || old.why, ...(fix.evidence && { evidence: fix.evidence }) };
      if (fix.to && fix.to !== cat) {
        out[cat].splice(i, 1);
        out[fix.to] = [...(out[fix.to] || []), item];
      } else out[cat][i] = item;
      if (fix.add) out.use_caution = [...(out.use_caution || []), fix.add];
      break;
    }
  }
  return out;
}

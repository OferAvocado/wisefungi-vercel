// What is known about combining maitake and shiitake with medicines and supplements.
// Same shape as the "int_<slug>" rows of the database.
const w = (he, en, es, ru, ar, fr, de, pt, it) => ({ he, en, es, ru, ar, fr, de, pt, it });

// ---------- names used by both ----------
const ANTICOAGULANTS = w("נוגדי קרישה (וורפרין / הפרין וכד')", 'Anticoagulants (warfarin / heparin etc.)', 'Anticoagulantes (warfarina / heparina, etc.)', 'Антикоагулянты (варфарин / гепарин и др.)', 'مضادات التخثر (الوارفارين / الهيبارين وغيرها)', 'Anticoagulants (warfarine / héparine, etc.)', 'Gerinnungshemmer (Warfarin / Heparin usw.)', 'Anticoagulantes (varfarina / heparina etc.)', 'Anticoagulanti (warfarin / eparina ecc.)');
const IMMUNOSUPPRESSANTS = w('מדכאי חיסון (טקרולימוס / ציקלוספורין)', 'Immunosuppressants (tacrolimus / cyclosporine)', 'Inmunosupresores (tacrolimus / ciclosporina)', 'Иммунодепрессанты (такролимус / циклоспорин)', 'مثبطات المناعة (تاكروليموس / سيكلوسبورين)', 'Immunosuppresseurs (tacrolimus / ciclosporine)', 'Immunsuppressiva (Tacrolimus / Ciclosporin)', 'Imunossupressores (tacrolimo / ciclosporina)', 'Immunosoppressori (tacrolimus / ciclosporina)');
const ANTIDIABETICS = w('תרופות לסוכרת (אינסולין / מטפורמין)', 'Antidiabetic drugs (insulin / metformin)', 'Antidiabéticos (insulina / metformina)', 'Противодиабетические препараты (инсулин / метформин)', 'أدوية السكري (الأنسولين / الميتفورمين)', 'Antidiabétiques (insuline / metformine)', 'Diabetesmedikamente (Insulin / Metformin)', 'Antidiabéticos (insulina / metformina)', 'Antidiabetici (insulina / metformina)');
const ANTIHYPERTENSIVES = w('תרופות להורדת לחץ דם', 'Antihypertensives (blood pressure medications)', 'Antihipertensivos (medicamentos para la presión arterial)', 'Антигипертензивные препараты', 'خافضات الضغط (أدوية ضغط الدم)', 'Antihypertenseurs (médicaments de la tension)', 'Blutdrucksenker (Antihypertensiva)', 'Anti-hipertensivos (remédios para pressão)', 'Antipertensivi (farmaci per la pressione)');
const CHEMOTHERAPY = w('תרופות כימותרפיה', 'Chemotherapy / cytotoxic agents', 'Agentes de quimioterapia / citotóxicos', 'Химиотерапевтические препараты', 'العلاج الكيميائي / الأدوية السامة للخلايا', 'Chimiothérapie / agents cytotoxiques', 'Chemotherapie / zytotoxische Wirkstoffe', 'Quimioterapia / agentes citotóxicos', 'Chemioterapia / agenti citotossici');
const SURGERY = w('לפני ניתוח', 'Before surgery', 'Antes de cirugía', 'Перед операцией', 'قبل العملية الجراحية', 'Avant une opération', 'Vor einer Operation', 'Antes de cirurgia', 'Prima di un intervento');
const PROBIOTICS = w('פרוביוטיקה', 'Probiotics', 'Probióticos', 'Пробиотики', 'البروبيوتيك', 'Probiotiques', 'Probiotika', 'Probióticos', 'Probiotici');

// ---------- no known interaction ----------
const NONE = w('לא אושרו נתוני אינטראקציה ספציפיים.', 'No specific interaction data confirmed.', 'No se confirmaron datos específicos.', 'Данных не подтверждено.', 'لا توجد بيانات مؤكدة عن تداخلات.', "Aucune donnée d'interaction confirmée.", 'Keine bestätigten Daten zu Wechselwirkungen.', 'Nenhum dado de interação confirmado.', 'Nessun dato confermato sulle interazioni.');
const none = (...names) => ({ name: w(...names), why: NONE });
const MINERALS = none("מינרלים (סידן, מגנזיום, ברזל, אבץ וכד')", 'Minerals (Calcium, Magnesium, Iron, Zinc, etc.)', 'Minerales (calcio, magnesio, hierro, zinc, etc.)', 'Минералы (кальций, магний, железо, цинк и др.)', 'المعادن (الكالسيوم والمغنيسيوم والحديد والزنك وغيرها)', 'Minéraux (calcium, magnésium, fer, zinc, etc.)', 'Mineralstoffe (Kalzium, Magnesium, Eisen, Zink usw.)', 'Minerais (cálcio, magnésio, ferro, zinco etc.)', 'Minerali (calcio, magnesio, ferro, zinco ecc.)');
const STIMULANTS = none('CBD / קנאביס / אלכוהול / קפאין / ניקוטין', 'CBD / Cannabis / Alcohol / Caffeine / Nicotine', 'CBD / Cannabis / Alcohol / Cafeína / Nicotina', 'CBD / каннабис / алкоголь / кофеин / никотин', 'CBD / القنّب / الكحول / الكافيين / النيكوتين', 'CBD / Cannabis / Alcool / Caféine / Nicotine', 'CBD / Cannabis / Alkohol / Koffein / Nikotin', 'CBD / Cannabis / Álcool / Cafeína / Nicotina', 'CBD / Cannabis / Alcol / Caffeina / Nicotina');
const PSYCHEDELICS = none('פסילוציבין / LSD / MDMA / קטמין', 'Psilocybin / LSD / MDMA / Ketamine', 'Psilocibina / LSD / MDMA / Ketamina', 'Псилоцибин / ЛСД / МДМА / Кетамин', 'السيلوسيبين / LSD / MDMA / الكيتامين', 'Psilocybine / LSD / MDMA / Kétamine', 'Psilocybin / LSD / MDMA / Ketamin', 'Psilocibina / LSD / MDMA / Cetamina', 'Psilocibina / LSD / MDMA / Ketamina');
const PSYCHIATRIC = none('SSRIs / SNRIs / TCAs / MAOIs / בנזודיאזפינים / תרופות אנטיפסיכוטיות / תרופות לADHD', 'SSRIs / SNRIs / TCAs / MAOIs / Benzodiazepines / Antipsychotics / ADHD stimulants', 'ISRS / IRSN / ATC / IMAO / Benzodiacepinas / Antipsicóticos / Estimulantes TDAH', 'СИОЗС / СИОЗСН / ТЦА / ИМАО / бензодиазепины / антипсихотики / стимуляторы СДВГ', 'SSRI / SNRI / مضادات الاكتئاب ثلاثية الحلقات / MAOI / البنزوديازيبينات / مضادات الذهان / منشّطات ADHD', 'ISRS / IRSN / Antidépresseurs tricycliques / IMAO / Benzodiazépines / Antipsychotiques / Stimulants du TDAH', 'SSRI / SNRI / Trizyklika / MAO-Hemmer / Benzodiazepine / Antipsychotika / ADHS-Stimulanzien', 'ISRS / IRSN / Antidepressivos tricíclicos / IMAO / Benzodiazepínicos / Antipsicóticos / Estimulantes para TDAH', "SSRI / SNRI / Antidepressivi triciclici / IMAO / Benzodiazepine / Antipsicotici / Stimolanti per l'ADHD");
const THYROID = none('תרופות לבלוטת התריס', 'Thyroid medications', 'Medicamentos para la tiroides', 'Препараты для щитовидной железы', 'أدوية الغدة الدرقية', 'Médicaments pour la thyroïde', 'Schilddrüsenmedikamente', 'Remédios para a tireoide', 'Farmaci per la tiroide');

const maitake = {
  do_not_combine: [
    {
      name: ANTICOAGULANTS, evidence: 'limited',
      why: w(
        'דווח על אדם שנטל וורפרין וערך הקרישה שלו (INR) עלה אחרי שהוסיף מאיטקה. אין לשלב בלי הרופא המטפל ובלי בדיקות קרישה.',
        'A person taking warfarin was reported to have a higher INR (a clotting test) after adding maitake. Do not combine them without your doctor and regular clotting tests.',
        'Se comunicó el caso de una persona que tomaba warfarina y a la que le subió el INR (una prueba de coagulación) al añadir maitake. No los combines sin tu médico y sin controles de coagulación.',
        'Сообщалось о человеке, у которого на фоне варфарина вырос МНО (показатель свёртываемости) после добавления майтаке. Не сочетайте их без лечащего врача и контроля свёртываемости.',
        'سُجّلت حالة شخص يتناول الوارفارين ارتفع لديه مؤشر التخثر (INR) بعد إضافة المايتاكي. لا تجمع بينهما من دون طبيبك وفحوص تخثر منتظمة.',
        "Chez une personne sous warfarine, l'INR (un test de coagulation) a augmenté après l'ajout de maitake. Ne les associez pas sans votre médecin et sans contrôles de la coagulation.",
        'Bei einer Person, die Warfarin nahm, stieg der INR-Wert (ein Gerinnungstest), nachdem Maitake dazukam. Nicht ohne deine Arztpraxis und regelmäßige Gerinnungskontrollen kombinieren.',
        'Foi relatado o caso de uma pessoa que tomava varfarina e teve aumento do INR (um exame de coagulação) depois de acrescentar maitake. Não combine sem o seu médico e sem exames de coagulação.',
        "È stato segnalato il caso di una persona che prendeva warfarin e il cui INR (un test della coagulazione) è salito dopo l'aggiunta di maitake. Non combinarli senza il tuo medico e senza controlli della coagulazione."
      )
    },
    {
      name: IMMUNOSUPPRESSANTS, evidence: 'theoretical',
      why: w(
        'מאיטקה עשויה לעורר את מערכת החיסון, ולכן יש חשש תיאורטי שתפחית את ההשפעה של תרופות שמדכאות אותה. אין לשלב בלי הרופא המטפל.',
        'Maitake may stimulate the immune system, so in theory it could reduce the effect of drugs that suppress it. Do not combine them without your doctor.',
        'El maitake puede estimular el sistema inmunitario, así que en teoría podría reducir el efecto de los fármacos que lo suprimen. No los combines sin tu médico.',
        'Майтаке может стимулировать иммунную систему, поэтому теоретически он способен ослабить действие препаратов, которые её подавляют. Не сочетайте их без лечащего врача.',
        'قد ينشّط المايتاكي جهاز المناعة، لذلك يمكن نظريًا أن يقلل تأثير الأدوية التي تثبّطه. لا تجمع بينهما من دون الطبيب المعالج.',
        "Le maitake peut stimuler le système immunitaire : en théorie, il pourrait réduire l'effet des médicaments qui le freinent. Ne les associez pas sans votre médecin.",
        'Maitake kann das Immunsystem anregen und könnte deshalb theoretisch die Wirkung von Mitteln abschwächen, die es unterdrücken. Nicht ohne deine Arztpraxis kombinieren.',
        'O maitake pode estimular o sistema imunológico, por isso, em teoria, poderia reduzir o efeito dos remédios que o suprimem. Não combine sem o seu médico.',
        "Il maitake può stimolare il sistema immunitario, quindi in teoria potrebbe ridurre l'effetto dei farmaci che lo sopprimono. Non combinarli senza il tuo medico."
      )
    }
  ],
  use_caution: [
    {
      name: ANTIDIABETICS, evidence: 'limited',
      why: w(
        'מאיטקה עלולה להוריד את רמת הסוכר, ויחד עם תרופה היא עלולה לרדת יותר מדי. דברו עם הרופא ובדקו את רמת הסוכר לעיתים קרובות יותר.',
        'Maitake may lower blood sugar, and together with medication it may drop too low. Talk to your doctor and check your blood sugar more often.',
        'El maitake puede bajar el azúcar en sangre y, junto con un medicamento, puede bajar demasiado. Habla con tu médico y mide el azúcar más a menudo.',
        'Майтаке может снижать сахар в крови, а вместе с лекарством он может упасть слишком низко. Поговорите с врачом и чаще проверяйте сахар.',
        'قد يخفض المايتاكي سكر الدم، ومع الدواء قد ينخفض أكثر من اللازم. تحدّث مع طبيبك وافحص السكر على فترات أقرب.',
        'Le maitake peut faire baisser la glycémie et, avec un médicament, elle peut descendre trop bas. Parlez-en à votre médecin et contrôlez votre glycémie plus souvent.',
        'Maitake kann den Blutzucker senken, und zusammen mit einem Medikament kann er zu stark sinken. Sprich mit deiner Arztpraxis und miss deinen Blutzucker häufiger.',
        'O maitake pode baixar o açúcar no sangue e, junto com um remédio, ele pode cair demais. Fale com seu médico e meça o açúcar com mais frequência.',
        'Il maitake può abbassare la glicemia e, insieme a un farmaco, questa può scendere troppo. Parlane con il medico e misura la glicemia più spesso.'
      )
    },
    {
      name: w('תרופות נוגדות טסיות (אספירין / קלופידוגרל)', 'Antiplatelets (aspirin / clopidogrel)', 'Antiplaquetarios (aspirina / clopidogrel)', 'Антиагреганты (аспирин / клопидогрел)', 'مضادات الصفائح (الأسبرين / الكلوبيدوغريل)', 'Antiplaquettaires (aspirine / clopidogrel)', 'Thrombozytenhemmer (Aspirin / Clopidogrel)', 'Antiplaquetários (aspirina / clopidogrel)', 'Antiaggreganti (aspirina / clopidogrel)'),
      evidence: 'theoretical',
      why: w(
        'אין מידע ישיר על השילוב. בגלל הדיווח על וורפרין ייתכן שהסיכון לדימום יעלה, ולכן כדאי לשאול רופא או רוקח.',
        'There is no direct information on this combination. Because of the report on warfarin, the risk of bleeding may rise, so ask a doctor or pharmacist.',
        'No hay información directa sobre esta combinación. Por el caso descrito con warfarina, el riesgo de sangrado podría aumentar, así que pregunta a un médico o farmacéutico.',
        'Прямых данных об этом сочетании нет. Из-за сообщения о варфарине риск кровотечения может вырасти, поэтому спросите врача или фармацевта.',
        'لا توجد معلومات مباشرة عن هذا الجمع. بسبب الحالة المسجّلة مع الوارفارين قد يزداد خطر النزيف، لذلك اسأل طبيبًا أو صيدليًا.',
        "Il n'y a pas d'information directe sur cette association. À cause du cas signalé avec la warfarine, le risque de saignement pourrait augmenter : demandez à un médecin ou à un pharmacien.",
        'Zu dieser Kombination gibt es keine direkten Daten. Wegen des gemeldeten Falls mit Warfarin könnte das Blutungsrisiko steigen. Frag ärztlich oder in der Apotheke nach.',
        'Não há informação direta sobre essa combinação. Por causa do caso relatado com varfarina, o risco de sangramento pode aumentar, então pergunte a um médico ou farmacêutico.',
        'Non ci sono informazioni dirette su questa combinazione. Per il caso segnalato con il warfarin il rischio di sanguinamento potrebbe aumentare, quindi chiedi a un medico o a un farmacista.'
      )
    },
    {
      name: ANTIHYPERTENSIVES, evidence: 'limited',
      why: w(
        'בבעלי חיים מאיטקה הורידה את לחץ הדם. יחד עם תרופה הוא עלול לרדת יותר מדי, ולכן כדאי לעקוב אחריו ולעדכן את הרופא.',
        'In animals, maitake lowered blood pressure. Together with medication it may drop too low, so monitor it and tell your doctor.',
        'En animales, el maitake bajó la presión arterial. Junto con un medicamento puede bajar demasiado, así que contrólala y avisa a tu médico.',
        'У животных майтаке снижал давление. Вместе с лекарством оно может упасть слишком низко, поэтому следите за ним и сообщите врачу.',
        'عند الحيوانات خفض المايتاكي ضغط الدم. مع الدواء قد ينخفض أكثر من اللازم، لذلك راقبه وأخبر طبيبك.',
        "Chez l'animal, le maitake a fait baisser la tension. Avec un médicament, elle peut descendre trop bas : surveillez-la et prévenez votre médecin.",
        'Bei Tieren senkte Maitake den Blutdruck. Zusammen mit einem Medikament kann er zu stark sinken. Miss ihn regelmäßig und sag deiner Arztpraxis Bescheid.',
        'Em animais, o maitake baixou a pressão. Junto com um remédio, ela pode cair demais, por isso acompanhe e avise seu médico.',
        'Negli animali il maitake ha abbassato la pressione. Insieme a un farmaco può scendere troppo, quindi tienila sotto controllo e avvisa il medico.'
      )
    },
    {
      name: CHEMOTHERAPY, evidence: 'limited',
      why: w(
        'תמצית מרוכזת של מאיטקה נבדקה לצד טיפול בסרטן, אבל רק בפיקוח רפואי. לשלב רק באישור האונקולוג.',
        "A concentrated maitake extract was tested alongside cancer treatment, but only under medical supervision. Combine only with the oncologist's approval.",
        'Un extracto concentrado de maitake se probó junto al tratamiento del cáncer, pero solo con supervisión médica. Combinar solo con el visto bueno del oncólogo.',
        'Концентрированный экстракт майтаке проверяли вместе с лечением рака, но только под наблюдением врачей. Сочетать только с разрешения онколога.',
        'جُرّب مستخلص مركّز من المايتاكي إلى جانب علاج السرطان، لكن بإشراف طبي فقط. لا تجمع بينهما إلا بموافقة طبيب الأورام.',
        "Un extrait concentré de maitake a été testé en parallèle d'un traitement du cancer, mais seulement sous suivi médical. À associer seulement avec l'accord de l'oncologue.",
        'Ein konzentrierter Maitake-Extrakt wurde begleitend zur Krebsbehandlung getestet, aber nur unter ärztlicher Aufsicht. Nur mit Zustimmung der onkologischen Praxis kombinieren.',
        'Um extrato concentrado de maitake foi testado junto com o tratamento do câncer, mas só com supervisão médica. Combine só com aprovação do oncologista.',
        "Un estratto concentrato di maitake è stato provato accanto alla cura del tumore, ma solo sotto controllo medico. Combinare solo con l'approvazione dell'oncologo."
      )
    },
    {
      name: SURGERY, evidence: 'theoretical',
      why: w(
        'להפסיק שבועיים לפני ניתוח או עקירת שן ולעדכן את הרופא, בגלל חשש לדימום ולשינוי ברמת הסוכר.',
        'Stop two weeks before surgery or a tooth extraction and tell the doctor, because of concern about bleeding and changes in blood sugar.',
        'Déjalo dos semanas antes de una cirugía o de una extracción dental y avisa al médico, por el posible sangrado y los cambios en el azúcar.',
        'Прекратите приём за две недели до операции или удаления зуба и сообщите врачу: возможны кровотечение и изменения уровня сахара.',
        'توقّف عن تناوله قبل العملية الجراحية أو خلع السن بأسبوعين وأخبر الطبيب، خشية النزيف وتغيّر مستوى السكر.',
        'Arrêtez deux semaines avant une opération ou une extraction dentaire et prévenez le médecin, à cause du risque de saignement et de variation de la glycémie.',
        'Setze Maitake zwei Wochen vor einer Operation oder dem Ziehen eines Zahns ab und sag in der Praxis Bescheid: Blutungen und Schwankungen des Blutzuckers sind möglich.',
        'Pare duas semanas antes de uma cirurgia ou extração de dente e avise o médico, por causa do risco de sangramento e de mudança no açúcar.',
        "Smetti due settimane prima di un intervento o dell'estrazione di un dente e avvisa il medico, per il rischio di sanguinamento e di variazioni della glicemia."
      )
    },
    {
      name: w('ברברין', 'Berberine', 'Berberina', 'Берберин', 'البربرين', 'Berbérine', 'Berberin', 'Berberina', 'Berberina'),
      evidence: 'theoretical',
      why: w(
        'גם ברברין עשוי להוריד את רמת הסוכר. יחד ההשפעה עלולה להצטבר, ולכן כדאי לעקוב אחרי הסוכר.',
        'Berberine may also lower blood sugar. Together the effect may add up, so keep an eye on your blood sugar.',
        'La berberina también puede bajar el azúcar. Juntos, el efecto puede sumarse, así que vigila el nivel de azúcar.',
        'Берберин тоже может снижать сахар. Вместе эффект может сложиться, поэтому следите за уровнем сахара.',
        'قد يخفض البربرين السكر أيضًا. معًا قد يتراكم التأثير، لذلك راقب مستوى السكر.',
        "La berbérine peut aussi faire baisser la glycémie. Ensemble, les effets peuvent s'additionner : surveillez votre glycémie.",
        'Auch Berberin kann den Blutzucker senken. Zusammen kann sich die Wirkung summieren, behalte deshalb deinen Blutzucker im Blick.',
        'A berberina também pode baixar o açúcar. Juntos, o efeito pode se somar, por isso acompanhe o nível de açúcar.',
        "Anche la berberina può abbassare la glicemia. Insieme l'effetto può sommarsi, quindi tieni d'occhio la glicemia."
      )
    },
    {
      name: w("ג'ינסנג אסייתי (פנאקס ג'ינסנג)", 'Asian ginseng (Panax ginseng)', 'Ginseng asiático (Panax ginseng)', 'Женьшень азиатский (Panax ginseng)', 'الجنسنغ الآسيوي (Panax ginseng)', 'Ginseng asiatique (Panax ginseng)', 'Asiatischer Ginseng (Panax ginseng)', 'Ginseng asiático (Panax ginseng)', 'Ginseng asiatico (Panax ginseng)'),
      evidence: 'theoretical',
      why: w(
        "ג'ינסנג עלול להשפיע על רמת הסוכר ועל הקרישה. יחד עם מאיטקה ההשפעה עלולה להצטבר.",
        'Ginseng may affect blood sugar and clotting. Together with maitake the effect may add up.',
        'El ginseng puede influir en el azúcar y en la coagulación. Junto con el maitake, el efecto puede sumarse.',
        'Женьшень может влиять на сахар и свёртываемость крови. Вместе с майтаке эффект может сложиться.',
        'قد يؤثر الجنسنغ في السكر والتخثر. مع المايتاكي قد يتراكم التأثير.',
        "Le ginseng peut agir sur la glycémie et la coagulation. Avec le maitake, les effets peuvent s'additionner.",
        'Ginseng kann Blutzucker und Blutgerinnung beeinflussen. Zusammen mit Maitake kann sich die Wirkung summieren.',
        'O ginseng pode afetar o açúcar e a coagulação. Junto com o maitake, o efeito pode se somar.',
        "Il ginseng può influire sulla glicemia e sulla coagulazione. Insieme al maitake l'effetto può sommarsi."
      )
    }
  ],
  potential_synergy: [
    {
      name: w('שיטאקי', 'Shiitake', 'Shiitake', 'Шиитаке', 'الشيتاكي', 'Shiitake', 'Shiitake', 'Shiitake', 'Shiitake'),
      evidence: 'limited',
      why: w(
        'בעכברים שתי הפטריות יחד הפעילו את מערכת החיסון יותר מכל אחת מהן לבד. לא נבדק באנשים.',
        'In mice, the two mushrooms together activated the immune system more than each one alone. Not tested in people.',
        'En ratones, los dos hongos juntos activaron el sistema inmunitario más que cada uno por separado. No se ha probado en personas.',
        'У мышей два гриба вместе активировали иммунную систему сильнее, чем каждый по отдельности. На людях не проверено.',
        'عند الفئران نشّط الفطران معًا جهاز المناعة أكثر من كل واحد على حدة. لم يُجرَّب ذلك عند البشر.',
        "Chez la souris, les deux champignons ensemble ont activé le système immunitaire plus que chacun séparément. Non testé chez l'humain.",
        'Bei Mäusen regten beide Pilze zusammen das Immunsystem stärker an als jeder für sich. Beim Menschen nicht getestet.',
        'Em camundongos, os dois cogumelos juntos ativaram o sistema imunológico mais do que cada um sozinho. Não foi testado em pessoas.',
        'Nei topi i due funghi insieme hanno attivato il sistema immunitario più di ciascuno da solo. Non provato sulle persone.'
      )
    },
    {
      name: w('ויטמין C', 'Vitamin C', 'Vitamina C', 'Витамин C', 'فيتامين C', 'Vitamine C', 'Vitamin C', 'Vitamina C', 'Vitamina C'),
      evidence: 'theoretical',
      why: w(
        'שילוב נפוץ בתוספים לתמיכה בחיסון. נבדק רק במעבדה, ולא באנשים.',
        'A common pairing in immune support supplements. Tested only in the lab, not in people.',
        'Una combinación habitual en suplementos para las defensas. Solo se ha probado en laboratorio, no en personas.',
        'Частое сочетание в добавках для поддержки иммунитета. Проверено только в лаборатории, не на людях.',
        'جمع شائع في مكمّلات دعم المناعة. جُرّب في المختبر فقط، وليس عند البشر.',
        "Une association courante dans les compléments pour l'immunité. Testée seulement en laboratoire, pas chez l'humain.",
        'Eine häufige Kombination in Präparaten für das Immunsystem. Nur im Labor getestet, nicht am Menschen.',
        'Combinação comum em suplementos para a imunidade. Testada só em laboratório, não em pessoas.',
        'Un abbinamento comune negli integratori per le difese. Provato solo in laboratorio, non sulle persone.'
      )
    },
    {
      name: w('קלומיפן (תרופה לעידוד ביוץ)', 'Clomiphene (ovulation medicine)', 'Clomifeno (medicamento para la ovulación)', 'Кломифен (препарат для стимуляции овуляции)', 'الكلوميفين (دواء لتحفيز الإباضة)', "Clomifène (médicament qui stimule l'ovulation)", 'Clomifen (Medikament zur Auslösung des Eisprungs)', 'Clomifeno (remédio para estimular a ovulação)', "Clomifene (farmaco che stimola l'ovulazione)"),
      evidence: 'limited',
      why: w(
        'אצל מעט נשים עם שחלות פוליציסטיות, תוספת של מאיטקה לתרופה עזרה לביוץ. לשלב רק עם הרופא המטפל.',
        'In a small number of women with polycystic ovary syndrome, adding maitake to the medicine helped with ovulation. Combine only with your doctor.',
        'En unas pocas mujeres con síndrome de ovario poliquístico, añadir maitake al medicamento ayudó a la ovulación. Combinar solo con tu médico.',
        'У небольшого числа женщин с поликистозом яичников добавление майтаке к лекарству помогло овуляции. Сочетать только вместе с лечащим врачом.',
        'عند عدد قليل من النساء المصابات بتكيّس المبايض، ساعدت إضافة المايتاكي إلى الدواء على الإباضة. لا تجمع بينهما إلا مع طبيبك.',
        "Chez un petit nombre de femmes ayant un syndrome des ovaires polykystiques, ajouter du maitake au médicament a aidé l'ovulation. À associer seulement avec votre médecin.",
        'Bei wenigen Frauen mit polyzystischem Ovarsyndrom half Maitake zusätzlich zum Medikament beim Eisprung. Nur gemeinsam mit deiner Arztpraxis kombinieren.',
        'Em poucas mulheres com síndrome dos ovários policísticos, acrescentar maitake ao remédio ajudou na ovulação. Combine só com o seu médico.',
        "In poche donne con sindrome dell'ovaio policistico, aggiungere il maitake al farmaco ha aiutato l'ovulazione. Combinare solo con il tuo medico."
      )
    },
    {
      name: w('אשוואגנדה', 'Ashwagandha', 'Ashwagandha', 'Ашваганда', 'الأشواغاندا', 'Ashwagandha', 'Ashwagandha', 'Ashwagandha', 'Ashwagandha'),
      evidence: 'limited',
      why: w(
        'בעכברים תחת לחץ השילוב הוריד הורמון של לחץ ועזר למערכת החיסון להתאושש. לא נבדק באנשים.',
        'In mice under stress, the combination lowered a stress hormone and helped the immune system recover. Not tested in people.',
        'En ratones sometidos a estrés, la combinación bajó una hormona del estrés y ayudó al sistema inmunitario a recuperarse. No se ha probado en personas.',
        'У мышей в состоянии стресса сочетание снижало гормон стресса и помогало иммунной системе восстановиться. На людях не проверено.',
        'عند فئران تحت الضغط خفض هذا الجمع هرمونًا للتوتر وساعد جهاز المناعة على التعافي. لم يُجرَّب ذلك عند البشر.',
        "Chez des souris stressées, l'association a fait baisser une hormone du stress et aidé le système immunitaire à récupérer. Non testé chez l'humain.",
        'Bei gestressten Mäusen senkte die Kombination ein Stresshormon und half dem Immunsystem, sich zu erholen. Beim Menschen nicht getestet.',
        'Em camundongos sob estresse, a combinação baixou um hormônio do estresse e ajudou o sistema imunológico a se recuperar. Não foi testado em pessoas.',
        'Nei topi sotto stress la combinazione ha abbassato un ormone dello stress e aiutato il sistema immunitario a riprendersi. Non provato sulle persone.'
      )
    },
    {
      name: PROBIOTICS, evidence: 'theoretical',
      why: w(
        'הסיבים והביתא-גלוקנים של מאיטקה עשויים להזין חיידקי מעי מועילים. השילוב לא נבדק באנשים.',
        "Maitake's fiber and beta-glucans may feed helpful gut bacteria. The combination has not been tested in people.",
        'La fibra y los betaglucanos del maitake pueden alimentar bacterias intestinales beneficiosas. La combinación no se ha probado en personas.',
        'Клетчатка и бета-глюканы майтаке могут питать полезные кишечные бактерии. Сочетание на людях не проверено.',
        'قد تغذّي ألياف المايتاكي والبيتا-غلوكان الموجودة فيه بكتيريا الأمعاء النافعة. لم يُجرَّب هذا الجمع عند البشر.',
        "Les fibres et les bêta-glucanes du maitake peuvent nourrir les bonnes bactéries de l'intestin. L'association n'a pas été testée chez l'humain.",
        'Die Ballaststoffe und Beta-Glucane von Maitake können nützliche Darmbakterien ernähren. Die Kombination wurde beim Menschen nicht getestet.',
        'As fibras e os betaglucanos do maitake podem alimentar bactérias boas do intestino. A combinação não foi testada em pessoas.',
        'Le fibre e i beta-glucani del maitake possono nutrire i batteri intestinali buoni. La combinazione non è stata provata sulle persone.'
      )
    }
  ],
  insufficient: [
    none('ויטמינים A, B1-B12, D, E, K', 'Vitamins A, B1-B12, D, E, K', 'Vitaminas A, B1-B12, D, E, K', 'Витамины A, B1-B12, D, E, K', 'فيتامينات A، B1-B12، D، E، K', 'Vitamines A, B1-B12, D, E, K', 'Vitamine A, B1-B12, D, E, K', 'Vitaminas A, B1-B12, D, E, K', 'Vitamine A, B1-B12, D, E, K'),
    MINERALS,
    STIMULANTS,
    PSYCHEDELICS,
    none('פרצטמול / איבופרופן / נפרוקסן / קודאין / טרמדול / אוקסיקודון / מורפין', 'Paracetamol / Ibuprofen / Naproxen / Codeine / Tramadol / Oxycodone / Morphine', 'Paracetamol / Ibuprofeno / Naproxeno / Codeína / Tramadol / Oxicodona / Morfina', 'Парацетамол / ибупрофен / напроксен / кодеин / трамадол / оксикодон / морфин', 'الباراسيتامول / الإيبوبروفين / النابروكسين / الكوديين / الترامادول / الأوكسيكودون / المورفين', 'Paracétamol / Ibuprofène / Naproxène / Codéine / Tramadol / Oxycodone / Morphine', 'Paracetamol / Ibuprofen / Naproxen / Codein / Tramadol / Oxycodon / Morphin', 'Paracetamol / Ibuprofeno / Naproxeno / Codeína / Tramadol / Oxicodona / Morfina', 'Paracetamolo / Ibuprofene / Naprossene / Codeina / Tramadolo / Ossicodone / Morfina'),
    PSYCHIATRIC,
    THYROID,
    none('אומגה-3, CoQ10, NAC, בקופה, רודיולה, L-תיאנין, מלטונין, גינקו בילובה, קוורצטין', 'Omega-3, CoQ10, NAC, Bacopa, Rhodiola, L-theanine, Melatonin, Ginkgo biloba, Quercetin', 'Omega-3, CoQ10, NAC, Bacopa, Rhodiola, L-teanina, Melatonina, Ginkgo biloba, Quercetina', 'Омега-3, CoQ10, NAC, бакопа, родиола, L-теанин, мелатонин, гинкго билоба, кверцетин', 'أوميغا 3، CoQ10، NAC، الباكوبا، الروديولا، إل-ثيانين، الميلاتونين، الجنكة بيلوبا، الكيرسيتين', 'Oméga-3, CoQ10, NAC, Bacopa, Rhodiola, L-théanine, Mélatonine, Ginkgo biloba, Quercétine', 'Omega-3, Coenzym Q10, NAC, Bacopa, Rhodiola, L-Theanin, Melatonin, Ginkgo biloba, Quercetin', 'Ômega-3, CoQ10, NAC, Bacopa, Rhodiola, L-teanina, Melatonina, Ginkgo biloba, Quercetina', 'Omega-3, CoQ10, NAC, Bacopa, Rodiola, L-teanina, Melatonina, Ginkgo biloba, Quercetina')
  ]
};

const shiitake = {
  do_not_combine: [
    {
      name: IMMUNOSUPPRESSANTS, evidence: 'theoretical',
      why: w(
        'שיטאקי עשויה לעורר את מערכת החיסון, ולכן יש חשש תיאורטי שתפחית את ההשפעה של תרופות שמדכאות אותה. אין לשלב בלי הרופא המטפל.',
        'Shiitake may stimulate the immune system, so in theory it could reduce the effect of drugs that suppress it. Do not combine them without your doctor.',
        'El shiitake puede estimular el sistema inmunitario, así que en teoría podría reducir el efecto de los fármacos que lo suprimen. No los combines sin tu médico.',
        'Шиитаке может стимулировать иммунную систему, поэтому теоретически он способен ослабить действие препаратов, которые её подавляют. Не сочетайте их без лечащего врача.',
        'قد ينشّط الشيتاكي جهاز المناعة، لذلك يمكن نظريًا أن يقلل تأثير الأدوية التي تثبّطه. لا تجمع بينهما من دون الطبيب المعالج.',
        "Le shiitake peut stimuler le système immunitaire : en théorie, il pourrait réduire l'effet des médicaments qui le freinent. Ne les associez pas sans votre médecin.",
        'Shiitake kann das Immunsystem anregen und könnte deshalb theoretisch die Wirkung von Mitteln abschwächen, die es unterdrücken. Nicht ohne deine Arztpraxis kombinieren.',
        'O shiitake pode estimular o sistema imunológico, por isso, em teoria, poderia reduzir o efeito dos remédios que o suprimem. Não combine sem o seu médico.',
        "Lo shiitake può stimolare il sistema immunitario, quindi in teoria potrebbe ridurre l'effetto dei farmaci che lo sopprimono. Non combinarli senza il tuo medico."
      )
    }
  ],
  use_caution: [
    {
      name: CHEMOTHERAPY, evidence: 'clinical',
      why: w(
        'לנטינן, חומר שמפיקים משיטאקי, ניתן בזריקה לצד כימותרפיה. הוא לא תמיד עזר, ועם תרופה אחת (S-1) הטיפול אפילו נכשל מוקדם יותר. לשלב רק באישור האונקולוג.',
        "Lentinan, a substance made from shiitake, has been given by injection alongside chemotherapy. It did not always help, and with one drug (S-1) the treatment even failed sooner. Combine only with the oncologist's approval.",
        'El lentinano, una sustancia que se obtiene del shiitake, se ha dado en inyección junto a la quimioterapia. No siempre ayudó y, con un fármaco (S-1), el tratamiento incluso fracasó antes. Combinar solo con el visto bueno del oncólogo.',
        'Лентинан, вещество из шиитаке, вводили в виде инъекций вместе с химиотерапией. Он помогал не всегда, а с одним препаратом (S-1) лечение даже раньше переставало помогать. Сочетать только с разрешения онколога.',
        'اللنتينان مادة تُستخرج من الشيتاكي وأُعطيت بالحقن إلى جانب العلاج الكيميائي. لم تساعد دائمًا، ومع أحد الأدوية (S-1) فشل العلاج حتى في وقت أبكر. لا تجمع بينهما إلا بموافقة طبيب الأورام.',
        "Le lentinane, une substance tirée du shiitake, a été injecté en parallèle de la chimiothérapie. Il n'a pas toujours aidé et, avec un médicament (S-1), le traitement a même échoué plus tôt. À associer seulement avec l'accord de l'oncologue.",
        'Lentinan, ein Stoff aus Shiitake, wurde begleitend zur Chemotherapie gespritzt. Es half nicht immer, und mit einem Mittel (S-1) versagte die Behandlung sogar früher. Nur mit Zustimmung der onkologischen Praxis kombinieren.',
        'O lentinano, uma substância extraída do shiitake, foi dado em injeção junto com a quimioterapia. Nem sempre ajudou e, com um remédio (S-1), o tratamento até falhou mais cedo. Combine só com aprovação do oncologista.',
        "Il lentinano, una sostanza ricavata dallo shiitake, è stato dato per iniezione accanto alla chemioterapia. Non sempre ha aiutato e, con un farmaco (S-1), la cura ha addirittura smesso di funzionare prima. Combinare solo con l'approvazione dell'oncologo."
      )
    },
    {
      name: w('מעכבי ארומטאז (לטרוזול)', 'Aromatase inhibitors (letrozole)', 'Inhibidores de la aromatasa (letrozol)', 'Ингибиторы ароматазы (летрозол)', 'مثبطات الأروماتاز (ليتروزول)', "Inhibiteurs de l'aromatase (létrozole)", 'Aromatasehemmer (Letrozol)', 'Inibidores da aromatase (letrozol)', "Inibitori dell'aromatasi (letrozolo)"),
      evidence: 'limited',
      why: w(
        'באחת משתי בדיקות בעכברים תמצית AHCC החלישה את ההשפעה של לטרוזול, תרופה לסרטן השד. לשלב רק באישור האונקולוג.',
        "In one of two tests in mice, AHCC extract weakened the effect of letrozole, a breast cancer medicine. Combine only with the oncologist's approval.",
        'En una de dos pruebas con ratones, el extracto AHCC debilitó el efecto del letrozol, un medicamento para el cáncer de mama. Combinar solo con el visto bueno del oncólogo.',
        'В одной из двух проверок на мышах экстракт AHCC ослабил действие летрозола, препарата от рака молочной железы. Сочетать только с разрешения онколога.',
        'في واحد من اختبارين على الفئران أضعف مستخلص AHCC تأثير الليتروزول، وهو دواء لسرطان الثدي. لا تجمع بينهما إلا بموافقة طبيب الأورام.',
        "Dans un test sur deux chez la souris, l'extrait AHCC a affaibli l'effet du létrozole, un médicament du cancer du sein. À associer seulement avec l'accord de l'oncologue.",
        'In einem von zwei Tests an Mäusen schwächte AHCC-Extrakt die Wirkung von Letrozol, einem Mittel gegen Brustkrebs. Nur mit Zustimmung der onkologischen Praxis kombinieren.',
        'Em um de dois testes em camundongos, o extrato AHCC enfraqueceu o efeito do letrozol, um remédio para câncer de mama. Combine só com aprovação do oncologista.',
        "In una di due prove sui topi l'estratto AHCC ha indebolito l'effetto del letrozolo, un farmaco per il tumore al seno. Combinare solo con l'approvazione dell'oncologo."
      )
    },
    {
      name: w('תרופות שהאנזים CYP2D6 מפרק', 'Medicines broken down by the CYP2D6 enzyme', 'Medicamentos que descompone la enzima CYP2D6', 'Лекарства, которые расщепляет фермент CYP2D6', 'أدوية يفككها إنزيم CYP2D6', "Médicaments dégradés par l'enzyme CYP2D6", 'Medikamente, die das Enzym CYP2D6 abbaut', 'Remédios degradados pela enzima CYP2D6', "Farmaci degradati dall'enzima CYP2D6"),
      evidence: 'limited',
      why: w(
        'במעבדה תמצית AHCC זירזה את האנזים הזה, ולכן היא עלולה להחליש תרופות שהוא מפרק. לא ברור אם זה קורה גם בגוף. אם אתם נוטלים תרופה קבועה, שאלו רופא או רוקח.',
        'In the lab, AHCC extract sped up this enzyme, so it may weaken medicines that the enzyme breaks down. It is not clear whether this also happens in the body. If you take a regular medication, ask a doctor or pharmacist.',
        'En laboratorio, el extracto AHCC aceleró esta enzima, por lo que puede debilitar los medicamentos que descompone. No está claro si ocurre también en el cuerpo. Si tomas un medicamento de forma habitual, pregunta a un médico o farmacéutico.',
        'В лаборатории экстракт AHCC ускорял этот фермент и поэтому может ослаблять лекарства, которые он расщепляет. Неясно, происходит ли это в организме. Если вы постоянно принимаете лекарство, спросите врача или фармацевта.',
        'في المختبر سرّع مستخلص AHCC هذا الإنزيم، لذلك قد يضعف الأدوية التي يفككها. ليس واضحًا إن كان ذلك يحدث في الجسم أيضًا. إذا كنت تتناول دواءً بانتظام، فاسأل طبيبًا أو صيدليًا.',
        "En laboratoire, l'extrait AHCC a accéléré cette enzyme : il pourrait donc affaiblir les médicaments qu'elle dégrade. On ne sait pas si cela se produit aussi dans le corps. Si vous prenez un médicament régulièrement, demandez à un médecin ou à un pharmacien.",
        'Im Labor beschleunigte AHCC-Extrakt dieses Enzym und könnte deshalb Medikamente abschwächen, die es abbaut. Ob das auch im Körper passiert, ist unklar. Wenn du regelmäßig ein Medikament nimmst, frag ärztlich oder in der Apotheke nach.',
        'Em laboratório, o extrato AHCC acelerou essa enzima e, por isso, pode enfraquecer os remédios que ela degrada. Não está claro se isso também acontece no corpo. Se você toma um remédio de uso contínuo, pergunte a um médico ou farmacêutico.',
        "In laboratorio l'estratto AHCC ha accelerato questo enzima, quindi potrebbe indebolire i farmaci che esso degrada. Non è chiaro se succeda anche nel corpo. Se prendi un farmaco regolarmente, chiedi a un medico o a un farmacista."
      )
    },
    {
      name: ANTICOAGULANTS, evidence: 'limited',
      why: w(
        'במעבדה נמצא בשיטאקי חומר שמפרק קרישי דם. יחד עם תרופה הסיכון לדימום עלול לעלות, ולכן כדאי לשאול את הרופא.',
        'In the lab, a substance that dissolves blood clots was found in shiitake. Together with medication the risk of bleeding may rise, so ask your doctor.',
        'En laboratorio se encontró en el shiitake una sustancia que disuelve coágulos. Junto con un medicamento puede aumentar el riesgo de sangrado, así que pregunta a tu médico.',
        'В лаборатории в шиитаке нашли вещество, которое растворяет сгустки крови. Вместе с лекарством риск кровотечения может вырасти, поэтому спросите врача.',
        'في المختبر وُجدت في الشيتاكي مادة تذيب جلطات الدم. مع الدواء قد يزداد خطر النزيف، لذلك اسأل طبيبك.',
        'En laboratoire, on a trouvé dans le shiitake une substance qui dissout les caillots. Avec un médicament, le risque de saignement peut augmenter : demandez à votre médecin.',
        'Im Labor fand man in Shiitake einen Stoff, der Blutgerinnsel auflöst. Zusammen mit einem Medikament kann das Blutungsrisiko steigen. Frag in deiner Arztpraxis nach.',
        'Em laboratório, foi encontrada no shiitake uma substância que dissolve coágulos. Junto com um remédio, o risco de sangramento pode aumentar, então pergunte ao seu médico.',
        'In laboratorio è stata trovata nello shiitake una sostanza che scioglie i coaguli. Insieme a un farmaco il rischio di sanguinamento può aumentare, quindi chiedi al tuo medico.'
      )
    },
    {
      name: ANTIDIABETICS, evidence: 'limited',
      why: w(
        'בבעלי חיים שיטאקי הורידה את רמת הסוכר. יחד עם תרופה הסוכר עלול לרדת יותר מדי, ולכן כדאי לעקוב אחריו ולעדכן את הרופא.',
        'In animals, shiitake lowered blood sugar. Together with medication it may drop too low, so monitor it and tell your doctor.',
        'En animales, el shiitake bajó el azúcar en sangre. Junto con un medicamento puede bajar demasiado, así que contrólalo y avisa a tu médico.',
        'У животных шиитаке снижал сахар в крови. Вместе с лекарством сахар может упасть слишком низко, поэтому следите за ним и сообщите врачу.',
        'عند الحيوانات خفض الشيتاكي سكر الدم. مع الدواء قد ينخفض أكثر من اللازم، لذلك راقبه وأخبر طبيبك.',
        "Chez l'animal, le shiitake a fait baisser la glycémie. Avec un médicament, elle peut descendre trop bas : surveillez-la et prévenez votre médecin.",
        'Bei Tieren senkte Shiitake den Blutzucker. Zusammen mit einem Medikament kann er zu stark sinken. Miss ihn regelmäßig und sag deiner Arztpraxis Bescheid.',
        'Em animais, o shiitake baixou o açúcar no sangue. Junto com um remédio, ele pode cair demais, por isso acompanhe e avise seu médico.',
        'Negli animali lo shiitake ha abbassato la glicemia. Insieme a un farmaco può scendere troppo, quindi tienila sotto controllo e avvisa il medico.'
      )
    },
    {
      name: ANTIHYPERTENSIVES, evidence: 'limited',
      why: w(
        'בבעלי חיים שיטאקי הורידה את לחץ הדם. יחד עם תרופה הוא עלול לרדת יותר מדי, ולכן כדאי לעקוב אחריו ולעדכן את הרופא.',
        'In animals, shiitake lowered blood pressure. Together with medication it may drop too low, so monitor it and tell your doctor.',
        'En animales, el shiitake bajó la presión arterial. Junto con un medicamento puede bajar demasiado, así que contrólala y avisa a tu médico.',
        'У животных шиитаке снижал давление. Вместе с лекарством оно может упасть слишком низко, поэтому следите за ним и сообщите врачу.',
        'عند الحيوانات خفض الشيتاكي ضغط الدم. مع الدواء قد ينخفض أكثر من اللازم، لذلك راقبه وأخبر طبيبك.',
        "Chez l'animal, le shiitake a fait baisser la tension. Avec un médicament, elle peut descendre trop bas : surveillez-la et prévenez votre médecin.",
        'Bei Tieren senkte Shiitake den Blutdruck. Zusammen mit einem Medikament kann er zu stark sinken. Miss ihn regelmäßig und sag deiner Arztpraxis Bescheid.',
        'Em animais, o shiitake baixou a pressão. Junto com um remédio, ela pode cair demais, por isso acompanhe e avise seu médico.',
        'Negli animali lo shiitake ha abbassato la pressione. Insieme a un farmaco può scendere troppo, quindi tienila sotto controllo e avvisa il medico.'
      )
    },
    {
      name: w('בלאומיצין', 'Bleomycin', 'Bleomicina', 'Блеомицин', 'البليوميسين', 'Bléomycine', 'Bleomycin', 'Bleomicina', 'Bleomicina'),
      evidence: 'limited',
      why: w(
        'התרופה הזו עלולה לגרום לפריחה בפסים שדומה לפריחה משיטאקי לא מבושלת. אם מופיעה פריחה כזו, ספרו לרופא גם על התרופה וגם על הפטרייה.',
        'This medicine can cause a striped rash that looks like the one from undercooked shiitake. If such a rash appears, tell the doctor about both the medicine and the mushroom.',
        'Este medicamento puede causar un sarpullido en rayas parecido al del shiitake poco cocinado. Si aparece, cuéntale al médico tanto lo del medicamento como lo del hongo.',
        'Это лекарство может вызвать полосатую сыпь, похожую на сыпь от недоваренного шиитаке. Если она появилась, расскажите врачу и о лекарстве, и о грибе.',
        'قد يسبب هذا الدواء طفحًا على شكل خطوط يشبه طفح الشيتاكي غير المطهو جيدًا. إذا ظهر، فأخبر الطبيب عن الدواء وعن الفطر معًا.',
        'Ce médicament peut provoquer une éruption en stries qui ressemble à celle du shiitake mal cuit. Si elle apparaît, parlez au médecin du médicament et du champignon.',
        'Dieses Mittel kann einen streifigen Ausschlag verursachen, der dem von nicht durchgegartem Shiitake ähnelt. Wenn er auftritt, erzähl in der Praxis vom Medikament und vom Pilz.',
        'Esse remédio pode causar uma erupção em listras parecida com a do shiitake mal cozido. Se ela aparecer, conte ao médico sobre o remédio e sobre o cogumelo.',
        'Questo farmaco può causare uno sfogo a strisce simile a quello dello shiitake poco cotto. Se compare, parla al medico sia del farmaco sia del fungo.'
      )
    },
    {
      name: SURGERY, evidence: 'theoretical',
      why: w(
        'להפסיק שבועיים לפני ניתוח או עקירת שן ולעדכן את הרופא, בגלל חשש לדימום.',
        'Stop two weeks before surgery or a tooth extraction and tell the doctor, because of concern about bleeding.',
        'Déjalo dos semanas antes de una cirugía o de una extracción dental y avisa al médico, por el posible sangrado.',
        'Прекратите приём за две недели до операции или удаления зуба и сообщите врачу: возможно кровотечение.',
        'توقّف عن تناوله قبل العملية الجراحية أو خلع السن بأسبوعين وأخبر الطبيب، خشية النزيف.',
        'Arrêtez deux semaines avant une opération ou une extraction dentaire et prévenez le médecin, à cause du risque de saignement.',
        'Setze Shiitake zwei Wochen vor einer Operation oder dem Ziehen eines Zahns ab und sag in der Praxis Bescheid, weil Blutungen möglich sind.',
        'Pare duas semanas antes de uma cirurgia ou extração de dente e avise o médico, por causa do risco de sangramento.',
        "Smetti due settimane prima di un intervento o dell'estrazione di un dente e avvisa il medico, per il rischio di sanguinamento."
      )
    }
  ],
  potential_synergy: [
    {
      name: w('מאיטקה', 'Maitake', 'Maitake', 'Майтаке', 'المايتاكي', 'Maitake', 'Maitake', 'Maitake', 'Maitake'),
      evidence: 'limited',
      why: maitake.potential_synergy[0].why
    },
    {
      name: w('חיסון נגד שפעת', 'Flu vaccine', 'Vacuna contra la gripe', 'Прививка от гриппа', 'لقاح الإنفلونزا', 'Vaccin contre la grippe', 'Grippeimpfung', 'Vacina contra a gripe', "Vaccino contro l'influenza"),
      evidence: 'limited',
      why: w(
        'אצל מבוגרים בריאים תמצית AHCC העלתה את הנוגדנים לזן אחד של שפעת אחרי החיסון. אצל בני 50 ומעלה ביתא-גלוקן משיטאקי לא שיפר את התגובה באופן ברור. שיטאקי היא לא תחליף לחיסון.',
        'In healthy adults, AHCC extract raised antibodies to one type of flu after the vaccine. In people aged 50 and over, beta-glucan from shiitake did not clearly improve the response. Shiitake does not replace the vaccine.',
        'En adultos sanos, el extracto AHCC aumentó los anticuerpos contra un tipo de gripe tras la vacuna. A partir de los 50 años, el betaglucano del shiitake no mejoró claramente la respuesta. El shiitake no sustituye a la vacuna.',
        'У здоровых взрослых экстракт AHCC повысил антитела к одному типу гриппа после прививки. У людей от 50 лет бета-глюкан шиитаке не дал явного улучшения. Шиитаке не заменяет прививку.',
        'عند بالغين أصحاء رفع مستخلص AHCC الأجسام المضادة لنوع واحد من الإنفلونزا بعد اللقاح. عند من بلغوا الخمسين فأكثر لم يحسّن البيتا-غلوكان من الشيتاكي الاستجابة بشكل واضح. الشيتاكي لا يغني عن اللقاح.',
        "Chez des adultes en bonne santé, l'extrait AHCC a augmenté les anticorps contre un type de grippe après le vaccin. À partir de 50 ans, le bêta-glucane du shiitake n'a pas nettement amélioré la réponse. Le shiitake ne remplace pas le vaccin.",
        'Bei gesunden Erwachsenen erhöhte AHCC-Extrakt nach der Impfung die Antikörper gegen einen Grippetyp. Ab 50 Jahren verbesserte Beta-Glucan aus Shiitake die Reaktion nicht klar. Shiitake ersetzt die Impfung nicht.',
        'Em adultos saudáveis, o extrato AHCC aumentou os anticorpos contra um tipo de gripe depois da vacina. A partir dos 50 anos, o betaglucano do shiitake não melhorou claramente a resposta. O shiitake não substitui a vacina.',
        "In adulti sani l'estratto AHCC ha aumentato gli anticorpi contro un tipo di influenza dopo il vaccino. Dai 50 anni in su il beta-glucano dello shiitake non ha migliorato chiaramente la risposta. Lo shiitake non sostituisce il vaccino."
      )
    },
    {
      name: w('ויטמין D', 'Vitamin D', 'Vitamina D', 'Витамин D', 'فيتامين D', 'Vitamine D', 'Vitamin D', 'Vitamina D', 'Vitamina D'),
      evidence: 'theoretical',
      why: w(
        'שיטאקי שנחשפה לשמש מכילה ויטמין D בעצמה, ומעט שמן בבישול עוזר לספוג אותו. אם אתם נוטלים גם תוסף, קחו את זה בחשבון.',
        'Shiitake that was exposed to the sun contains vitamin D itself, and a little oil in cooking helps absorb it. If you also take a supplement, take this into account.',
        'El shiitake expuesto al sol ya contiene vitamina D, y un poco de aceite al cocinar ayuda a absorberla. Si además tomas un suplemento, tenlo en cuenta.',
        'Шиитаке, побывавший на солнце, сам содержит витамин D, а немного масла при готовке помогает его усвоить. Если вы принимаете ещё и добавку, учитывайте это.',
        'الشيتاكي الذي تعرّض للشمس يحتوي على فيتامين D، والقليل من الزيت في الطهي يساعد على امتصاصه. إذا كنت تتناول مكمّلًا أيضًا، فخذ ذلك في الحسبان.',
        "Le shiitake exposé au soleil contient lui-même de la vitamine D, et un peu d'huile à la cuisson aide à l'absorber. Si vous prenez aussi un complément, tenez-en compte.",
        'Shiitake, der Sonne abbekommen hat, enthält selbst Vitamin D, und etwas Öl beim Kochen hilft bei der Aufnahme. Wenn du zusätzlich ein Präparat nimmst, berücksichtige das.',
        'O shiitake exposto ao sol já contém vitamina D, e um pouco de óleo no preparo ajuda a absorver. Se você também toma suplemento, leve isso em conta.',
        "Lo shiitake esposto al sole contiene già vitamina D, e un po' d'olio in cottura aiuta ad assorbirla. Se prendi anche un integratore, tienine conto."
      )
    },
    {
      name: PROBIOTICS, evidence: 'theoretical',
      why: w(
        'הסיבים של שיטאקי עשויים להזין חיידקי מעי מועילים. השילוב לא נבדק באנשים.',
        "Shiitake's fiber may feed helpful gut bacteria. The combination has not been tested in people.",
        'La fibra del shiitake puede alimentar bacterias intestinales beneficiosas. La combinación no se ha probado en personas.',
        'Клетчатка шиитаке может питать полезные кишечные бактерии. Сочетание на людях не проверено.',
        'قد تغذّي ألياف الشيتاكي بكتيريا الأمعاء النافعة. لم يُجرَّب هذا الجمع عند البشر.',
        "Les fibres du shiitake peuvent nourrir les bonnes bactéries de l'intestin. L'association n'a pas été testée chez l'humain.",
        'Die Ballaststoffe von Shiitake können nützliche Darmbakterien ernähren. Die Kombination wurde beim Menschen nicht getestet.',
        'As fibras do shiitake podem alimentar bactérias boas do intestino. A combinação não foi testada em pessoas.',
        'Le fibre dello shiitake possono nutrire i batteri intestinali buoni. La combinazione non è stata provata sulle persone.'
      )
    }
  ],
  insufficient: [
    {
      name: w('גבפנטין', 'Gabapentin', 'Gabapentina', 'Габапентин', 'غابابنتين', 'Gabapentine', 'Gabapentin', 'Gabapentina', 'Gabapentin'),
      why: w(
        'בבדיקה קטנה באנשים הכמות הכוללת של התרופה בדם לא השתנתה. אין מידע נוסף.',
        'In a small test in people, the total amount of the medicine in the blood did not change. There is no further information.',
        'En una pequeña prueba en personas, la cantidad total del medicamento en la sangre no cambió. No hay más información.',
        'В небольшой проверке на людях общее количество лекарства в крови не изменилось. Других данных нет.',
        'في اختبار صغير عند البشر لم تتغيّر الكمية الإجمالية للدواء في الدم. لا توجد معلومات أخرى.',
        "Dans un petit test chez l'humain, la quantité totale du médicament dans le sang n'a pas changé. Il n'y a pas d'autre information.",
        'In einem kleinen Test am Menschen änderte sich die Gesamtmenge des Medikaments im Blut nicht. Weitere Daten gibt es nicht.',
        'Em um pequeno teste em pessoas, a quantidade total do remédio no sangue não mudou. Não há mais informações.',
        "In una piccola prova sulle persone la quantità totale del farmaco nel sangue non è cambiata. Non ci sono altre informazioni."
      )
    },
    none('ויטמינים A, B1-B12, C, E, K', 'Vitamins A, B1-B12, C, E, K', 'Vitaminas A, B1-B12, C, E, K', 'Витамины A, B1-B12, C, E, K', 'فيتامينات A، B1-B12، C، E، K', 'Vitamines A, B1-B12, C, E, K', 'Vitamine A, B1-B12, C, E, K', 'Vitaminas A, B1-B12, C, E, K', 'Vitamine A, B1-B12, C, E, K'),
    MINERALS,
    STIMULANTS,
    PSYCHEDELICS,
    none('פרצטמול / איבופרופן / נפרוקסן / אספירין / קודאין / טרמדול / אוקסיקודון / מורפין', 'Paracetamol / Ibuprofen / Naproxen / Aspirin / Codeine / Tramadol / Oxycodone / Morphine', 'Paracetamol / Ibuprofeno / Naproxeno / Aspirina / Codeína / Tramadol / Oxicodona / Morfina', 'Парацетамол / ибупрофен / напроксен / аспирин / кодеин / трамадол / оксикодон / морфин', 'الباراسيتامول / الإيبوبروفين / النابروكسين / الأسبرين / الكوديين / الترامادول / الأوكسيكودون / المورفين', 'Paracétamol / Ibuprofène / Naproxène / Aspirine / Codéine / Tramadol / Oxycodone / Morphine', 'Paracetamol / Ibuprofen / Naproxen / Aspirin (ASS) / Codein / Tramadol / Oxycodon / Morphin', 'Paracetamol / Ibuprofeno / Naproxeno / Aspirina / Codeína / Tramadol / Oxicodona / Morfina', 'Paracetamolo / Ibuprofene / Naprossene / Aspirina / Codeina / Tramadolo / Ossicodone / Morfina'),
    PSYCHIATRIC,
    THYROID,
    none('אומגה-3, CoQ10, NAC, בקופה, רודיולה, L-תיאנין, מלטונין, אשוואגנדה, גינקו בילובה, ברברין, קוורצטין', 'Omega-3, CoQ10, NAC, Bacopa, Rhodiola, L-theanine, Melatonin, Ashwagandha, Ginkgo biloba, Berberine, Quercetin', 'Omega-3, CoQ10, NAC, Bacopa, Rhodiola, L-teanina, Melatonina, Ashwagandha, Ginkgo biloba, Berberina, Quercetina', 'Омега-3, CoQ10, NAC, бакопа, родиола, L-теанин, мелатонин, ашваганда, гинкго билоба, берберин, кверцетин', 'أوميغا 3، CoQ10، NAC، الباكوبا، الروديولا، إل-ثيانين، الميلاتونين، الأشواغاندا، الجنكة بيلوبا، البربرين، الكيرسيتين', 'Oméga-3, CoQ10, NAC, Bacopa, Rhodiola, L-théanine, Mélatonine, Ashwagandha, Ginkgo biloba, Berbérine, Quercétine', 'Omega-3, Coenzym Q10, NAC, Bacopa, Rhodiola, L-Theanin, Melatonin, Ashwagandha, Ginkgo biloba, Berberin, Quercetin', 'Ômega-3, CoQ10, NAC, Bacopa, Rhodiola, L-teanina, Melatonina, Ashwagandha, Ginkgo biloba, Berberina, Quercetina', 'Omega-3, CoQ10, NAC, Bacopa, Rodiola, L-teanina, Melatonina, Ashwagandha, Ginkgo biloba, Berberina, Quercetina')
  ]
};

export const INTERACTIONS = { maitake, shiitake };

// Search words of the mushroom pages in the site's nine languages.
//
// The database rows mix languages: the English, Spanish and Russian rows still hold
// Hebrew words, and the other five languages are made from the English row. Here each
// word is shown in the language of the page. One line is one idea:
//   he | en | es | ru | ar | fr | de | pt | it
// "/" separates words that are all shown, "~" marks a form that is only recognised.
// A word that is not in the table is left as it was saved, unless it is in Hebrew
// letters on a page in another language.
// Used by /api/fungi and scripts/prerender.mjs.
import { ALIASES, NAMES } from '../../src/seo/site.js';

const ORDER = ['he', 'en', 'es', 'ru', 'ar', 'fr', 'de', 'pt', 'it'];

const TABLE = `
ריכוז|concentration / focus|concentración / ~enfoque|концентрация / ~фокус|التركيز|concentration|Konzentration / Fokus|concentração / foco|concentrazione
קשב|attention|atención|внимание|الانتباه|attention|Aufmerksamkeit|atenção|attenzione
קושי בריכוז|trouble concentrating|dificultad para concentrarse|трудно сосредоточиться|صعوبة التركيز|difficulté à se concentrer|Konzentrationsprobleme|dificuldade de concentração|difficoltà di concentrazione
זיכרון|memory|memoria|память|الذاكرة|mémoire|Gedächtnis|memória|memoria
ירידה בזיכרון / פגיעה בזיכרון|memory loss / forgetfulness|pérdida de memoria / olvidos|ухудшение памяти / забывчивость|ضعف الذاكرة / النسيان|perte de mémoire / trous de mémoire|Gedächtnisverlust / Vergesslichkeit|perda de memória / esquecimento|perdita di memoria / dimenticanze
מוח|brain|cerebro|мозг|الدماغ|cerveau|Gehirn|cérebro|cervello
בריאות המוח|brain health|salud cerebral|здоровье мозга|صحة الدماغ|santé du cerveau|Gehirngesundheit|saúde do cérebro|salute del cervello
תפקוד מנטלי|mental performance|rendimiento mental|умственная работоспособность|الأداء الذهني|performance mentale|geistige Leistung|desempenho mental|prestazioni mentali
עייפות מנטלית|mental fatigue|cansancio mental|умственная усталость|الإرهاق الذهني|fatigue mentale|geistige Erschöpfung|cansaço mental|stanchezza mentale
ערפל מחשבתי / ערפל מוחי|brain fog|niebla mental|туман в голове|ضبابية الدماغ / ضباب الدماغ|brouillard mental|Gehirnnebel / Brain Fog|névoa mental|nebbia mentale / nebbia cognitiva
ADHD|ADHD|TDAH / ~ADHD|СДВГ / ~ADHD|فرط الحركة ونقص الانتباه|TDAH|ADHS|TDAH|ADHD / deficit di attenzione
אלצהיימר|Alzheimer's / ~alzheimer|Alzheimer|болезнь Альцгеймера|ألزهايمر|Alzheimer|Alzheimer|Alzheimer|Alzheimer
דמנציה|dementia|demencia|деменция|الخرف|démence|Demenz|demência|demenza
ירידה קוגניטיבית|cognitive decline|deterioro cognitivo|когнитивное снижение / ~снижение когнитивных функций|التراجع الإدراكي|déclin cognitif|nachlassende Denkleistung|declínio cognitivo|declino cognitivo
פרקינסון|Parkinson's / ~parkinson|Parkinson|болезнь Паркинсона|باركنسون|Parkinson|Parkinson|Parkinson|Parkinson
טרשת נפוצה|multiple sclerosis|esclerosis múltiple|рассеянный склероз|التصلب المتعدد|sclérose en plaques|Multiple Sklerose / MS|esclerose múltipla|sclerosi multipla
ניוון עצבי / מחלות נוירודגנרטיביות|neurodegenerative diseases|enfermedades neurodegenerativas|нейродегенеративные заболевания|أمراض التنكس العصبي|maladies neurodégénératives|neurodegenerative Erkrankungen|doenças neurodegenerativas|malattie neurodegenerative
נוירופתיה|neuropathy|neuropatía|нейропатия|اعتلال الأعصاب|neuropathie|Neuropathie|neuropatia|neuropatia
כאב עצבי|nerve pain|dolor neuropático|невралгия / боль в нервах|ألم الأعصاب|douleur nerveuse|Nervenschmerzen|dor nos nervos|dolore ai nervi
עקצוצים|tingling|hormigueo|покалывание|تنميل|fourmillements|Kribbeln|formigamento|formicolio
רגישות יתר|hypersensitivity|hipersensibilidad|повышенная чувствительность|فرط الحساسية|hypersensibilité|Überempfindlichkeit|hipersensibilidade|ipersensibilità
שיקום עצבי|nerve regeneration|regeneración nerviosa|восстановление нервов|تجدد الأعصاب|régénération nerveuse|Nervenregeneration|regeneração dos nervos|rigenerazione dei nervi
NGF|nerve growth factor / NGF / ~nerve growth factor (ngf)|factor de crecimiento nervioso / NGF / ~factor de crecimiento nervioso (ngf)|фактор роста нервов / NGF / ~фактор роста нервов (ngf)|عامل نمو الأعصاب / NGF|facteur de croissance nerveuse / NGF|Nervenwachstumsfaktor / NGF|fator de crescimento nervoso / NGF|fattore di crescita nervoso / NGF
רעידות|tremor|temblores|тремор / дрожь|الرعاش|tremblements|Zittern / Tremor|tremores|tremori
חרדה|anxiety|ansiedad|тревога|القلق|anxiété|Angst|ansiedade|ansia
חרדה ומתח|anxiety and stress|ansiedad y estrés|тревога и стресс|القلق والتوتر|anxiété et stress|Angst und Stress|ansiedade e estresse|ansia e stress
התקפי חרדה|panic attacks / ~anxiety attacks / ~panic|ataques de pánico|панические атаки|نوبات الهلع|crises de panique / crises d'angoisse|Panikattacken|ataques de pânico / crises de ansiedade|attacchi di panico
לחץ / מתח|stress|estrés|стресс|التوتر|stress|Stress|estresse|stress
רגיעה|relaxation / calm|relajación / calma|расслабление / спокойствие|الاسترخاء / الهدوء|détente / calme|Entspannung / Ruhe|relaxamento / calma|rilassamento / calma
איזון|balance|equilibrio|баланс|التوازن|équilibre|Gleichgewicht|equilíbrio|equilibrio
שגרת ערב|evening routine|rutina de noche|вечерний ритуал|روتين المساء|routine du soir|Abendroutine|rotina da noite|routine serale
דיכאון|depression|depresión|депрессия|الاكتئاب|dépression|Depression|depressão|depressione
מצב רוח|mood|estado de ánimo|настроение|المزاج|humeur|Stimmung|humor|umore
PTSD|PTSD|TEPT|ПТСР|اضطراب ما بعد الصدمة|stress post-traumatique / TSPT|PTBS|TEPT / estresse pós-traumático|PTSD / stress post-traumatico
טראומה|trauma|trauma|психологическая травма / ~травма|الصدمة النفسية|traumatisme|Trauma|trauma|trauma
שינה|sleep / ~improved sleep|sueño / dormir mejor / ~mejora del sueño|сон / ~улучшение сна|النوم|sommeil / mieux dormir|Schlaf / besser schlafen|sono / dormir melhor|sonno / dormire meglio
נדודי שינה / אינסומניה|insomnia|insomnio|бессонница|الأرق|insomnie|Schlaflosigkeit|insônia|insonnia
קושי להירדם|trouble falling asleep|dificultad para dormirse|трудно заснуть|صعوبة النوم|difficulté à s'endormir|Einschlafprobleme|dificuldade para dormir|difficoltà ad addormentarsi
שינה לא איכותית|poor sleep|mal sueño|плохой сон|نوم سيئ|mauvais sommeil|schlechter Schlaf|sono ruim|sonno scarso
הפרעות אכילה|eating disorders / ~eating disorder|trastornos alimentarios|расстройства пищевого поведения|اضطرابات الأكل|troubles alimentaires|Essstörungen|transtornos alimentares|disturbi alimentari
בולמוס|binge eating|atracones|переедание|نوبات الشراهة|hyperphagie / crises alimentaires|Essanfälle|compulsão alimentar|abbuffate
כאבי ראש|headaches|dolor de cabeza|головная боль|الصداع|maux de tête|Kopfschmerzen|dor de cabeça|mal di testa
מיגרנות|migraines|migraña|мигрень|الصداع النصفي / الشقيقة|migraine|Migräne|enxaqueca|emicrania
כאב כרוני|chronic pain|dolor crónico|хроническая боль|الألم المزمن|douleur chronique|chronische Schmerzen|dor crônica|dolore cronico
פיברומיאלגיה|fibromyalgia|fibromialgia|фибромиалгия|الفيبروميالغيا / الألم العضلي الليفي|fibromyalgie|Fibromyalgie|fibromialgia|fibromialgia
עייפות|fatigue / tiredness|fatiga / cansancio|усталость|التعب|fatigue|Müdigkeit|cansaço / fadiga|stanchezza / affaticamento
עייפות כרונית / CFS|chronic fatigue / CFS|fatiga crónica|хроническая усталость|التعب المزمن|fatigue chronique|chronische Erschöpfung / chronische Müdigkeit|fadiga crônica|stanchezza cronica
עייפות פיזית|physical fatigue|cansancio físico|физическая усталость|الإرهاق البدني|fatigue physique|körperliche Erschöpfung|cansaço físico|stanchezza fisica
חולשה|weakness|debilidad|слабость|الضعف|faiblesse|Schwäche|fraqueza|debolezza
אנרגיה|energy|energía|энергия|الطاقة|énergie|Energie|energia|energia
חוסר אנרגיה|low energy|falta de energía|упадок сил|نقص الطاقة|manque d'énergie|Energiemangel|falta de energia|mancanza di energia
חיוניות|vitality|vitalidad|бодрость|الحيوية|vitalité|Vitalität|vitalidade|vitalità
סיבולת|endurance / stamina|resistencia|выносливость|التحمل|endurance|Ausdauer|resistência|resistenza
ספורט|sports|deporte|спорт|الرياضة|sport|Sport|esporte|sport
ספורטאים|athletes|deportistas|спортсмены|الرياضيون|sportifs|Sportler|atletas|sportivi
ביצועים / ביצועים גופניים|athletic performance / ~performance|rendimiento deportivo / ~rendimiento|спортивные результаты / ~производительность|الأداء الرياضي|performance sportive|sportliche Leistung|desempenho esportivo|prestazioni sportive
כושר גופני|fitness|forma física|физическая форма|اللياقة البدنية|forme physique|Fitness|condicionamento físico|forma fisica
לפני אימון|pre-workout|antes de entrenar / ~pre-workout|перед тренировкой|قبل التمرين|avant l'entraînement / pre-workout|vor dem Training / Pre-Workout|pré-treino|pre-allenamento
ATP|ATP|ATP|АТФ|ATP|ATP|ATP|ATP|ATP
מיטוכונדריה|mitochondria|mitocondrias|митохондрии|الميتوكوندريا|mitochondries|Mitochondrien|mitocôndrias|mitocondri
אדפטוגן|adaptogen|adaptógeno|адаптоген|مُكيّف / أدابتوجين|adaptogène|Adaptogen|adaptógeno|adattogeno
חשק מיני / ליבידו|libido / sex drive|libido / deseo sexual|либидо / сексуальное влечение|الرغبة الجنسية|libido / désir sexuel|Libido / sexuelle Lust|libido / desejo sexual|libido / desiderio sessuale
חשק מיני נמוך|low libido|libido baja|снижение либидо|ضعف الرغبة الجنسية|baisse de libido|geringe Libido|libido baixa|calo della libido
בעיות זקפה / אימפוטנציה|erectile dysfunction / impotence / ~ed|disfunción eréctil / impotencia|эректильная дисфункция / импотенция|ضعف الانتصاب|troubles de l'érection / impuissance|Erektionsstörungen / Impotenz|disfunção erétil / impotência|disfunzione erettile / impotenza
בעיות שפיכה|ejaculation problems / ~ejaculation|problemas de eyaculación|проблемы с эякуляцией|مشاكل القذف|troubles de l'éjaculation|Ejakulationsprobleme|problemas de ejaculação|problemi di eiaculazione
שחלות פוליציסטיות / שחלות פוליציסטיות PCOS / PCOS|PCOS / polycystic ovary|ovario poliquístico / SOP|поликистоз яичников / СПКЯ|تكيس المبايض|ovaires polykystiques / SOPK|polyzystische Ovarien / PCO-Syndrom|ovários policísticos / SOP|ovaio policistico / PCOS
ביוץ|ovulation|ovulación|овуляция|الإباضة|ovulation|Eisprung|ovulação|ovulazione
אנדומטריוזיס|endometriosis|endometriosis|эндометриоз|بطانة الرحم المهاجرة|endométriose|Endometriose|endometriose|endometriosi
גיל המעבר|menopause|menopausia|менопауза / климакс|سن اليأس / انقطاع الطمث|ménopause|Wechseljahre|menopausa|menopausa
גלי חום|hot flashes|sofocos|приливы|الهبات الساخنة|bouffées de chaleur|Hitzewallungen|ondas de calor|vampate di calore
הזעת יתר|excessive sweating / hyperhidrosis|sudoración excesiva / hiperhidrosis|повышенная потливость / гипергидроз|التعرق الزائد|transpiration excessive / hyperhidrose|starkes Schwitzen / Hyperhidrose|suor excessivo / hiperidrose|sudorazione eccessiva / iperidrosi
ריאות|lungs|pulmones|лёгкие|الرئتان|poumons|Lunge|pulmões|polmoni
בריאות ריאות|lung health|salud pulmonar|здоровье лёгких|صحة الرئتين|santé des poumons|Lungengesundheit|saúde dos pulmões|salute dei polmoni
קשיי נשימה|breathing difficulties|dificultad para respirar|затруднённое дыхание|صعوبة التنفس|difficultés respiratoires|Atembeschwerden|dificuldade para respirar|difficoltà respiratorie
אסתמה|asthma|asma|астма|الربو|asthme|Asthma|asma|asma
כליות|kidneys / ~kidney|riñones|почки|الكلى|reins|Nieren|rins|reni
חיסון|immune system / ~immune / ~immune boost / ~vaccination|sistema inmunitario / ~inmune / ~refuerzo inmune|иммунная система / ~иммунный / ~укрепление иммунитета|جهاز المناعة|système immunitaire|Immunsystem|sistema imunológico|sistema immunitario
מערכת חיסון|immunity|inmunidad / defensas|иммунитет|المناعة|immunité / défenses|Abwehrkräfte|imunidade|difese immunitarie
חיזוק חיסון|strengthen immunity|reforzar las defensas|укрепить иммунитет|تقوية المناعة|renforcer l'immunité|Immunsystem stärken|aumentar a imunidade|rinforzare le difese
חולשה חיסונית / חיסון חלש / בעיות חיסון|weak immune system / ~immune deficiency|defensas bajas / ~inmunodeficiencia|слабый иммунитет / ~иммунодефицит|ضعف المناعة|immunité faible|schwaches Immunsystem|imunidade baixa|difese basse
אימונומודולציה|immunomodulation|inmunomodulación|иммуномодуляция|تعديل المناعة|immunomodulation|Immunmodulation|imunomodulação|immunomodulazione
מחלות אוטואימוניות|autoimmune diseases|enfermedades autoinmunes|аутоиммунные заболевания|أمراض المناعة الذاتية|maladies auto-immunes|Autoimmunerkrankungen|doenças autoimunes|malattie autoimmuni
זיהום|infection|infección|инфекция|العدوى|infection|Infektion|infecção|infezione
זיהומים חוזרים|recurrent infections / ~infections|infecciones recurrentes|частые инфекции|العدوى المتكررة|infections à répétition|wiederkehrende Infekte|infecções recorrentes|infezioni ricorrenti
ויראלי / זיהום ויראלי|viral infection|infección viral / virus|вирусная инфекция / вирус|عدوى فيروسية / فيروس|infection virale / virus|Virusinfektion / Virus|infecção viral / vírus|infezione virale / virus
מחלות חורף / זיהומי חורף|winter illnesses / ~winter illness|enfermedades de invierno|зимние простуды|أمراض الشتاء|maladies d'hiver|Winterkrankheiten|doenças de inverno|malanni invernali
צינון|cold|resfriado|простуда|الزكام / نزلة برد|rhume|Erkältung|resfriado|raffreddore
נזלת|runny nose|secreción nasal|насморк|سيلان الأنف|nez qui coule|Schnupfen|nariz escorrendo / coriza|naso che cola
שפעת|flu|gripe|грипп|الإنفلونزا|grippe|Grippe|gripe|influenza
חום|fever|fiebre|температура / жар|الحمى|fièvre|Fieber|febre|febbre
HPV / וירוס הפפילומה / פפילומה|HPV|VPH / papiloma / ~hpv|ВПЧ / папиллома / ~hpv|فيروس الورم الحليمي / HPV|HPV / papillomavirus|HPV / Papillomviren|HPV / papilomavírus|HPV / papilloma virus
יבלות / קונדילומה|genital warts|verrugas genitales|остроконечные кондиломы / бородавки|الثآليل التناسلية|verrues génitales / condylomes|Genitalwarzen / Feigwarzen|verrugas genitais|verruche genitali / condilomi
הרפס|herpes|herpes|герпес|الهربس|herpès|Herpes|herpes|herpes
קנדידה|candida|cándida / candidiasis|кандида / молочница|المبيضات / الكانديدا|candidose / candida|Candida / Hefepilz|cândida / candidíase|candida
אלרגיה / אלרגיות|allergy / ~allergies|alergia|аллергия|الحساسية|allergie|Allergie|alergia|allergia
קדחת השחת|hay fever / seasonal allergies|fiebre del heno / alergias estacionales / ~alergia estacional|поллиноз / сезонная аллергия|حمى القش / الحساسية الموسمية|rhume des foins / allergies saisonnières|Heuschnupfen / saisonale Allergien|febre do feno / alergias sazonais|febbre da fieno / allergie stagionali
נזלת אלרגית|allergic rhinitis / ~rhinitis|rinitis|ринит|التهاب الأنف|rhinite|allergischer Schnupfen|rinite|rinite
דלקת|inflammation|inflamación|воспаление|الالتهاب|inflammation|Entzündung|inflamação|infiammazione
דלקת כרונית|chronic inflammation|inflamación crónica|хроническое воспаление|الالتهاب المزمن|inflammation chronique|chronische Entzündung|inflamação crônica|infiammazione cronica
סרטן|cancer|cáncer|рак|السرطان|cancer|Krebs|câncer|cancro / tumore
כימותרפיה|chemotherapy|quimioterapia|химиотерапия|العلاج الكيميائي|chimiothérapie|Chemotherapie|quimioterapia|chemioterapia
תמיכה אונקולוגית|support during cancer treatment / ~cancer support|apoyo durante el tratamiento del cáncer|поддержка при лечении рака|الدعم أثناء علاج السرطان|soutien pendant un traitement du cancer|Unterstützung bei Krebsbehandlung|apoio durante o tratamento do câncer|supporto durante le cure oncologiche
תופעות לוואי|side effects|efectos secundarios|побочные эффекты|الآثار الجانبية|effets secondaires|Nebenwirkungen|efeitos colaterais|effetti collaterali
נוגד חמצון / נוגדי חמצון|antioxidant / ~antioxidants|antioxidante|антиоксидант|مضاد للأكسدة / مضادات الأكسدة|antioxydant|Antioxidans / Antioxidantien|antioxidante|antiossidante
סטרס חמצוני|oxidative stress|estrés oxidativo|окислительный стресс|الإجهاد التأكسدي|stress oxydatif|oxidativer Stress|estresse oxidativo|stress ossidativo
הגנה תאית|cell protection|protección celular|защита клеток|حماية الخلايا|protection des cellules|Zellschutz|proteção das células|protezione delle cellule
אנטי אייג'ינג|anti-aging|antienvejecimiento|антивозрастной уход / ~антивозрастной эффект|مكافحة الشيخوخة|anti-âge|Anti-Aging|antienvelhecimento / anti-idade|antietà
הזדקנות / הזדקנות מוקדמת|aging / premature aging|envejecimiento / envejecimiento prematuro|старение / раннее старение|الشيخوخة / الشيخوخة المبكرة|vieillissement / vieillissement prématuré|Altern / vorzeitige Alterung|envelhecimento / envelhecimento precoce|invecchiamento / invecchiamento precoce
ביתא גלוקן / בטא גלוקן|beta-glucan / ~beta glucan|betaglucanos|бета-глюканы|بيتا غلوكان|bêta-glucanes|Beta-Glucane|betaglucanos|beta-glucani
ויטמין D|vitamin D|vitamina D|витамин D|فيتامين د|vitamine D|Vitamin D|vitamina D|vitamina D
סוכר בדם|blood sugar|azúcar en sangre / glucosa|сахар в крови|سكر الدم|glycémie / sucre dans le sang|Blutzucker|açúcar no sangue / glicemia|glicemia / zucchero nel sangue
סוכרת|diabetes|diabetes|диабет|السكري|diabète|Diabetes|diabetes|diabete
סוכרת סוג 2|type 2 diabetes|diabetes tipo 2|диабет 2 типа|السكري من النوع الثاني|diabète de type 2|Typ-2-Diabetes|diabetes tipo 2|diabete di tipo 2
תנגודת לאינסולין|insulin resistance|resistencia a la insulina|инсулинорезистентность|مقاومة الأنسولين|résistance à l'insuline|Insulinresistenz|resistência à insulina|insulino-resistenza / resistenza all'insulina
לחץ דם|blood pressure / high blood pressure / ~hypertension|presión arterial / hipertensión|давление / гипертония|ضغط الدم / ارتفاع ضغط الدم|tension artérielle / hypertension|Blutdruck / Bluthochdruck|pressão arterial / pressão alta|pressione sanguigna / pressione alta
כולסטרול|cholesterol|colesterol|холестерин|الكوليسترول|cholestérol|Cholesterin|colesterol|colesterolo
טריגליצרידים / שומנים בדם|triglycerides / blood fats|triglicéridos / grasas en sangre|триглицериды / жиры в крови|الدهون الثلاثية / دهون الدم|triglycérides / graisses dans le sang|Triglyceride / Blutfette|triglicerídeos / gorduras no sangue|trigliceridi / grassi nel sangue
השמנה|obesity|obesidad / sobrepeso|ожирение / лишний вес|السمنة|obésité / surpoids|Übergewicht|obesidade / sobrepeso|obesità / sovrappeso
כבד שומני|fatty liver|hígado graso|жировая болезнь печени / ~жировая печень|الكبد الدهني|maladie du foie gras / stéatose hépatique|Fettleber|gordura no fígado|fegato grasso
אנזימי כבד|liver enzymes|enzimas hepáticas|ферменты печени|إنزيمات الكبد|enzymes du foie|Leberwerte|enzimas do fígado|enzimi del fegato
מעיים|gut|intestino|кишечник|الأمعاء|intestin|Darm|intestino|intestino
בריאות המעי|gut health|salud intestinal|здоровье кишечника|صحة الأمعاء|santé intestinale|Darmgesundheit|saúde intestinal|salute intestinale
פלורה / מיקרוביום / חיידקי מעי|gut flora / gut microbiome / ~microbiome / ~gut bacteria|flora intestinal / microbiota intestinal / ~microbioma intestinal|микрофлора кишечника / микробиом / ~кишечный микробиом|بكتيريا الأمعاء / ميكروبيوم الأمعاء|flore intestinale / microbiote intestinal|Darmflora / Darmmikrobiom|flora intestinal / microbiota intestinal|flora intestinale / microbiota intestinale
עיכול|digestion|digestión|пищеварение|الهضم|digestion|Verdauung|digestão|digestione
IBS / מעי רגיז|irritable bowel / IBS / ~irritable bowel syndrome (ibs)|intestino irritable / SII / colon irritable / ~síndrome del intestino irritable (sii)|синдром раздражённого кишечника / СРК|القولون العصبي / متلازمة القولون العصبي|côlon irritable / syndrome de l'intestin irritable|Reizdarm / Reizdarmsyndrom|intestino irritável / síndrome do intestino irritável|colon irritabile / intestino irritabile
מעי דליף|leaky gut|intestino permeable|дырявый кишечник / повышенная проницаемость кишечника|الأمعاء المتسربة|intestin perméable|durchlässiger Darm / Leaky Gut|intestino permeável|intestino permeabile
קרוהן|Crohn's disease / ~crohn|enfermedad de Crohn|болезнь Крона|داء كرون|maladie de Crohn|Morbus Crohn|doença de Crohn|morbo di Crohn
קוליטיס / קוליטיס כיבית|ulcerative colitis / colitis|colitis ulcerosa|язвенный колит|التهاب القولون التقرحي|rectocolite hémorragique / colite ulcéreuse|Colitis ulcerosa|colite ulcerativa|colite ulcerosa
דלקות מעי|bowel inflammation|inflamación intestinal|воспаление кишечника|التهاب الأمعاء|inflammation de l'intestin|Darmentzündung|inflamação intestinal|infiammazione intestinale
צליאק|celiac disease / ~celiac|celiaquía / celíaco|целиакия|الداء البطني / السيلياك|maladie cœliaque / cœliaque|Zöliakie|doença celíaca|celiachia
גלוטן|gluten|gluten|глютен|الغلوتين|gluten|Gluten|glúten|glutine
לקטוז / רגישות ללקטוז|lactose / lactose intolerance|lactosa / intolerancia a la lactosa|лактоза / непереносимость лактозы|اللاكتوز / عدم تحمل اللاكتوز|lactose / intolérance au lactose|Laktose / Laktoseintoleranz|lactose / intolerância à lactose|lattosio / intolleranza al lattosio
מוצרי חלב|dairy|lácteos|молочные продукты|منتجات الألبان|produits laitiers|Milchprodukte|laticínios|latticini
שלשולים|diarrhea|diarrea|диарея / понос|الإسهال|diarrhée|Durchfall|diarreia|diarrea
עצירות|constipation|estreñimiento|запор|الإمساك|constipation|Verstopfung|prisão de ventre|stitichezza
כאבי בטן|stomach ache|dolor de barriga / dolor abdominal|боль в животе|ألم البطن|mal de ventre|Bauchschmerzen|dor de barriga|mal di pancia
גזים|gas / bloating|gases / hinchazón|газы / вздутие|الغازات / الانتفاخ|gaz / ballonnements|Blähungen|gases / inchaço na barriga|gas intestinale / gonfiore
טחורים|hemorrhoids|hemorroides / almorranas|геморрой|البواسير|hémorroïdes|Hämorrhoiden|hemorroidas|emorroidi
חניכיים|gum health / gingivitis|encías / gingivitis|дёсны / гингивит|اللثة / التهاب اللثة|gencives / gingivite|Zahnfleisch / Zahnfleischentzündung|gengiva / gengivite|gengive / gengivite
רובד / שיניים|dental plaque / teeth|placa dental / dientes|зубной налёт / зубы|لويحة الأسنان / الأسنان|plaque dentaire / dents|Zahnbelag / Zähne|placa dental / dentes|placca dentale / denti
עור|skin|piel|кожа|البشرة / الجلد|peau|Haut|pele|pelle
בריאות העור / שיפור עור / הגנת עור|skin health / skin care|salud de la piel / cuidado de la piel|здоровье кожи / уход за кожей|صحة البشرة / العناية بالبشرة|santé de la peau / soin de la peau|Hautgesundheit / Hautpflege|saúde da pele / cuidados com a pele|salute della pelle / cura della pelle
לחות / הידרציה|hydration / moisture|hidratación / ~humedad|увлажнение / ~влага / ~гидратация|الترطيب|hydratation|Feuchtigkeit|hidratação|idratazione
עור יבש / יובש כרוני|dry skin / ~chronic dry skin|piel seca / ~piel seca crónica|сухая кожа / ~хроническая сухость кожи|جفاف البشرة|peau sèche|trockene Haut|pele seca|pelle secca
קמטים|wrinkles / ~wrinkles and loss of elasticity|arrugas / ~arrugas y pérdida de elasticidad|морщины / ~морщины и потеря упругости|التجاعيد|rides|Falten|rugas|rughe
זוהר עור|glowing skin / ~glow|piel luminosa|сияние кожи|نضارة البشرة|éclat de la peau|strahlende Haut|pele luminosa|pelle luminosa
עור קהה חסר זוהר|dull skin|piel apagada|тусклая кожа|بشرة باهتة|teint terne|fahle Haut|pele sem brilho|pelle spenta
עור בוגר / הזדקנות עור|mature skin / skin aging|piel madura / envejecimiento de la piel|зрелая кожа / старение кожи|البشرة الناضجة / شيخوخة البشرة|peau mature / vieillissement de la peau|reife Haut / Hautalterung|pele madura / envelhecimento da pele|pelle matura / invecchiamento della pelle
קולגן|collagen / ~collagen production|colágeno / ~producción de colágeno|коллаген / ~выработка коллагена|الكولاجين|collagène|Kollagen|colágeno|collagene
חומצה היאלורונית|hyaluronic acid|ácido hialurónico|гиалуроновая кислота|حمض الهيالورونيك|acide hyaluronique|Hyaluronsäure|ácido hialurônico|acido ialuronico
יופי|beauty|belleza|красота|الجمال|beauté|Schönheit|beleza|bellezza
נשירת שיער / הקרחה / נשירת שיער (הקרחה)|hair loss / baldness / ~alopecia|caída del cabello / calvicie / ~alopecia|выпадение волос / облысение|تساقط الشعر / الصلع|chute de cheveux / calvitie|Haarausfall / Glatze|queda de cabelo / calvície|caduta dei capelli / calvizie
אקזמה|eczema|eccema|экзема|الإكزيما|eczéma|Ekzem|eczema|eczema
פסוריאזיס|psoriasis|psoriasis|псориаз|الصدفية|psoriasis|Schuppenflechte / Psoriasis|psoríase|psoriasi
סקלרודרמה|scleroderma|esclerodermia|склеродермия|تصلب الجلد|sclérodermie|Sklerodermie|esclerodermia|sclerodermia
ראייה / בעיות ראייה|vision / vision problems|vista / problemas de visión|зрение / проблемы со зрением|البصر / مشاكل النظر|vue / troubles de la vue|Sehkraft / Sehprobleme|visão / problemas de visão|vista / problemi di vista
עיניים|eyes|ojos|глаза|العيون|yeux|Augen|olhos|occhi
מפרקים|joints|articulaciones|суставы|المفاصل|articulations|Gelenke|articulações|articolazioni
כאבי מפרקים|joint pain|dolor articular / dolor en las articulaciones|боль в суставах|آلام المفاصل|douleurs articulaires|Gelenkschmerzen|dor nas articulações|dolori articolari
נוקשות מפרקים|stiff joints|rigidez articular|скованность суставов|تيبس المفاصل|raideur articulaire|steife Gelenke|rigidez nas articulações|rigidità articolare
דלקת מפרקים|arthritis|artritis|артрит|التهاب المفاصل|arthrite|Arthritis|artrite|artrite
בריחת סידן / אוסטאופורוזיס|osteoporosis|osteoporosis|остеопороз|هشاشة العظام|ostéoporose|Osteoporose|osteoporose|osteoporosi
עצמות|bones|huesos|кости|العظام|os|Knochen|ossos|ossa
שרירים / אובדן שריר|muscles / muscle loss|músculo / pérdida de masa muscular|мышцы / потеря мышечной массы|العضلات / فقدان العضلات|muscles / fonte musculaire|Muskeln / Muskelabbau|músculos / perda de massa muscular|muscoli / perdita di massa muscolare
PSK|PSK|PSK|PSK|PSK|PSK|PSK|PSK|PSK
PSP|PSP|PSP|PSP|PSP|PSP|PSP|PSP|PSP
AHCC|AHCC|AHCC|AHCC|AHCC|AHCC|AHCC|AHCC|AHCC
לנטינן|lentinan|lentinano|лентинан|اللينتينان|lentinane|Lentinan|lentinano|lentinano
הפטרייה הרוקדת / פטרייה רוקדת|dancing mushroom|hongo danzante|танцующий гриб|الفطر الراقص|champignon dansant|tanzender Pilz|cogumelo dançante|fungo danzante
תרנגולת היער|hen of the woods|gallina del bosque|гриб-баран|دجاجة الغابة|poule des bois|Klapperschwamm|galinha-do-bosque|grifone
הפטרייה הריחנית|fragrant mushroom|hongo fragante|ароматный гриб|الفطر العطري|champignon parfumé|duftender Pilz|cogumelo perfumado|fungo profumato
פטריית היער השחור|black forest mushroom|hongo negro chino|чёрный лесной гриб|فطر الغابة السوداء|champignon noir forestier|Chinesischer schwarzer Pilz|cogumelo negro chinês|fungo nero della foresta
`;

// Names people also use for each mushroom. The site's own name comes first.
const NAME_FORMS = {
  reishi: { he: ['גנודרמה'], en: ['lingzhi'], es: ['lingzhi'], ru: ['линчжи'], ar: ['لينغزي'], fr: ['lingzhi'], de: ['Glänzender Lackporling', 'Ling Zhi'], pt: ['lingzhi', 'cogumelo rei'], it: ['lingzhi'] },
  lions_mane: { he: ['הריסיום'], en: ['yamabushitake'], es: ['hericium'], ru: ['львиная грива'], ar: ['فطر عرف الأسد'], fr: ['crinière de lion'], de: ['Löwenmähne', 'Affenkopfpilz'], pt: ['hericium'], it: ['hericium'] },
  cordyceps: {},
  chaga: { de: ['Schiefer Schillerporling'], fr: ['polypore oblique'], ar: ['فطر الشاغا'] },
  turkey_tail: { he: ['טרמטס'], en: ['yun zhi', 'coriolus'], es: ['coriolus'], ru: ['индюшачий хвост', 'кориолус'], ar: ['ذيل الرومي'], fr: ['tramète versicolore', 'coriolus'], de: ['Coriolus', 'Truthahnschwanz'], pt: ['coriolus'], it: ['coriolus'] },
  tremella: { he: ['פטריית השלג'], en: ['snow mushroom', 'silver ear'], es: ['hongo de nieve', 'oreja de plata'], ru: ['снежный гриб', 'серебряное ухо'], ar: ['فطر الثلج'], fr: ['champignon de neige', "oreille d'argent"], de: ['Silberohr', 'Schneepilz'], pt: ['cogumelo da neve', 'orelha de prata'], it: ['fungo della neve', "orecchio d'argento"] },
  maitake: {},
  shiitake: {}
};
export const mushroomNames = (slug, lang) => [NAMES[lang][slug], ...(NAME_FORMS[slug]?.[lang] || [])].filter(Boolean);

const key = (word) => word.trim().toLowerCase().replace(/’/g, "'");
const hebrew = /[\u0590-\u05FF]/;

// concept: { lang: [words] }, and for each language: word -> { concept, shown }
const LOOKUP = Object.fromEntries(ORDER.map((l) => [l, new Map()]));
const learn = (concept, lang, word, shown) => { if (!LOOKUP[lang].has(key(word))) LOOKUP[lang].set(key(word), { concept, shown }); };
for (const line of TABLE.trim().split('\n')) {
  const concept = {};
  line.split('|').forEach((cell, i) => {
    const forms = cell.split(' / ').map((x) => x.trim());
    concept[ORDER[i]] = forms.filter((x) => !x.startsWith('~'));
    for (const f of forms) learn(concept, ORDER[i], f.replace(/^~/, ''), !f.startsWith('~'));
  });
}
for (const slug of Object.keys(NAME_FORMS)) {
  const concept = Object.fromEntries(ORDER.map((l) => [l, mushroomNames(slug, l)]));
  for (const l of ORDER) for (const word of concept[l]) learn(concept, l, word, true);
}

const find = (word, langs) => langs.map((l) => LOOKUP[l].get(key(word))).find(Boolean)?.concept;
const unique = (words) => [...new Map(words.map((w) => [key(w), w])).values()];

// The words of `to` for one word of `from`, or null when the table does not have it.
export const knownKeyword = (word, from, to) => find(word, [from, 'en', 'he'])?.[to] ?? null;

// The search words of a page, in its own language. `from` is the language of the list.
export function localizeKeywords(lang, list, from = lang) {
  if (lang === 'he') return list;
  return unique(list.flatMap((word) => {
    if (from === lang && LOOKUP[lang].get(key(word))?.shown) return [word];
    return knownKeyword(word, from, lang) ?? (hebrew.test(word) ? [] : [word]);
  }));
}

// The last step for a page: its search words in its language, and next to them, in
// search_aliases, the Hebrew and English ones and the mushroom's other names. Those are
// never shown, they only let a search in another language find the page.
export const withKeywords = (lang, fungi, from = lang) => Object.fromEntries(Object.entries(fungi).map(([slug, m]) => {
  if (!Array.isArray(m.keywords)) return [slug, m];
  const keywords = localizeKeywords(lang, m.keywords, from);
  const shown = new Set(keywords.map(key));
  const others = m.keywords.flatMap((w) => { const c = find(w, [from, 'en', 'he']); return c ? [...c.he, ...c.en] : /^שילוב עם /.test(w) ? [] : [w]; });
  const aliases = unique([...others, ...(NAMES[lang][slug] ? mushroomNames(slug, lang) : []), ...(ALIASES[slug] || [])]);
  return [slug, { ...m, keywords, search_aliases: aliases.filter((w) => !shown.has(key(w))) }];
}));

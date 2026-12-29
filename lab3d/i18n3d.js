/* extra strings for the 3D bench (merged into I18N from the main lab) */
(function () {
  const X = {
    en: { 'x.sub': 'Prototype · everything is done with your hands: pick up, carry, hold, tap', 'x.reset': 'New experiment', 'x.loading': 'Loading 3D bench…',
      'x.hint': 'Drag objects to pick them up; hold over a beaker to pour. Drag empty space to look around, scroll or pinch to zoom.',
      'x.title': 'Acid meets alkali', 'x.goal': 'Beaker A holds 40 mL of 0.5 M hydrochloric acid. Beakers B and C are clean and empty. Follow the pH with an indicator as you add sodium hydroxide, weigh what you make, and keep your glassware clean.',
      'x.steps': 'Add exactly 3 drops of universal indicator to beaker A.|Pour sodium hydroxide slowly and stir with the glass rod. Stop when the solution is green (pH ≈ 7).|Switch on the balance, put empty beaker B on it and press TARE. Pour half of A into B and read the mass.|Dissolve a spatula of sodium chloride in water in beaker C and weigh it.|Empty a beaker into the sink, rinse it twice with the wash bottle and check the rinse water with the pH electrode.',
      'x.ph': 'pH meter', 'x.temp': 'Temperature', 'x.bal': 'Balance', 'x.nb': 'Lab notebook',
      'x.howTitle': 'How to handle the equipment', 'x.how': 'Pour: drag a bottle or beaker over another beaker and hold it there; it tilts, drips, then pours. Move away to stop.|Let go while pouring or pipetting: the bottle, beaker or pipette stays where it is. Then drag anywhere on the bench, up or down, to tilt or to fill/empty; tap empty space to put a bottle or beaker back. This leaves your other hand free to hold the phone.|Tap water: tap the blue handle on the tap to turn the water on, hold a beaker under it to fill it, tap again to stop.|Edge of the screen: carry an object to the edge of the bench view and the view slides along.|Exact drops: let go of a dropper over a beaker so it rests in the mouth, then tap the rubber bulb once for each drop.|Rinse: tip the beaker out over the sink (about 0.4 mL always stays on the walls), squirt in water from the wash bottle, swirl by moving the beaker, tip out again.|Weigh: tap ON/OFF, put a beaker on the pan, tap TARE to zero it, then add the substance.|Solid: dip the spatula into the jar to load it, hold it over a beaker to let the crystals fall.',
      'x.hcl': 'Hydrochloric acid 0.5 M', 'x.hcl01': 'Hydrochloric acid 0.10 M', 'x.hcl001': 'Hydrochloric acid 0.010 M', 'x.acetic01': 'Acetic acid 0.10 M', 'x.naoh': 'Sodium hydroxide 0.5 M', 'x.na2co3': 'Sodium carbonate 1 M', 'x.water': 'Distilled water', 'x.wash': 'Wash bottle', 'x.univ': 'Universal indicator', 'x.phph': 'Phenolphthalein', 'x.mo': 'Methyl orange',
      'x.electrode': 'pH electrode: dip it into a beaker', 'x.rod': 'Glass rod: put it in a beaker and move it to stir', 'x.beaker': 'Beaker', 'x.beakerHint': 'drag to move, pour or put on the balance', 'x.pourHint': 'hold over a beaker to pour', 'x.dropHint': 'hold over a beaker for drops, or let go there and tap the bulb',
      'x.tapBulb': 'Tap the rubber bulb for one drop · drag to put the dropper back', 'x.tapMore': 'tap for one more', 'x.washHint': 'Wash bottle (distilled water): hold over a beaker to squirt',
      'x.spatulaHint': 'Spatula: dip into the NaCl jar, then hold over a beaker', 'x.spatulaLoaded': 'Spatula with {g} g NaCl: hold over a beaker',
      'x.balOn': 'ON/OFF', 'x.balTare': 'TARE: set the display to zero', 'x.balIsOn': 'Balance switched on.', 'x.balIsOff': 'Balance switched off.', 'x.tared': 'Balance tared: display set to 0.00 g.', 'x.balRead': 'Balance reads {m} g.',
      'x.warm': 'The beaker gets warmer: neutralisation releases heat (now {t} °C).', 'x.elIn': 'pH electrode placed in beaker {v}.', 'x.rodIn': 'Glass rod placed in beaker {v}.',
      'x.start': 'Beaker A: 40 mL of 0.5 M hydrochloric acid. Beakers B and C are clean and dry.', 'x.full': 'Beaker {v} is nearly full.', 'x.emptied': 'Beaker {v} emptied into the sink; about {f} mL of liquid stays on the walls.',
      'x.spatulaSpill': '{g} g of salt left on the spatula was thrown away (never return chemicals to the jar).', 'x.saltIn': '{g} g of sodium chloride added.' },
    ru: { 'x.sub': 'Прототип · всё делается руками: взять, перенести, держать, нажать', 'x.reset': 'Новый опыт', 'x.loading': 'Загрузка 3D-стола…',
      'x.hint': 'Перетаскивайте предметы, чтобы взять их; держите над стаканом, чтобы налить. Тяните по пустому месту, чтобы осмотреться; колёсико или щипок — масштаб.',
      'x.title': 'Кислота встречает щёлочь', 'x.goal': 'В стакане A 40 мл 0,5 М соляной кислоты. Стаканы B и C чистые и пустые. Следите за pH по индикатору при добавлении гидроксида натрия, взвесьте полученное и держите посуду чистой.',
      'x.steps': 'Добавьте в стакан A ровно 3 капли универсального индикатора.|Медленно наливайте гидроксид натрия и перемешивайте палочкой. Остановитесь, когда раствор станет зелёным (pH ≈ 7).|Включите весы, поставьте пустой стакан B и нажмите TARE. Перелейте половину A в B и снимите показание.|Растворите шпатель хлорида натрия в воде в стакане C и взвесьте.|Вылейте стакан в раковину, дважды ополосните его из промывалки и проверьте промывную воду pH-электродом.',
      'x.ph': 'pH-метр', 'x.temp': 'Температура', 'x.bal': 'Весы', 'x.nb': 'Лабораторный журнал',
      'x.howTitle': 'Как обращаться с оборудованием', 'x.how': 'Налить: поднесите склянку или стакан к другому стакану и держите; он наклоняется, капает, затем льёт. Отведите, чтобы остановиться.|Отпустите во время наливания или работы с пипеткой — склянка, стакан или пипетка останутся на месте. Затем тяните где угодно вверх или вниз, чтобы наклонить или набрать/выпустить; нажмите на пустое место, чтобы поставить склянку или стакан. Так вторая рука свободна.|Водопроводная вода: нажмите на синюю ручку крана, держите стакан под струёй, нажмите снова, чтобы закрыть.|Край экрана: поднесите предмет к краю вида — вид сдвинется.|Точные капли: отпустите пипетку над стаканом — она останется в горлышке; нажимайте на резиновую грушу по одному разу на каплю.|Ополоснуть: вылейте стакан в раковину (около 0,4 мл всегда остаётся на стенках), налейте воды из промывалки, покачайте стакан, снова вылейте.|Взвесить: нажмите ON/OFF, поставьте стакан на чашку, нажмите TARE для обнуления и добавьте вещество.|Твёрдое вещество: опустите шпатель в банку, затем держите его над стаканом, чтобы кристаллы ссыпались.',
      'x.hcl': 'Соляная кислота 0,5 М', 'x.hcl01': 'Соляная кислота 0,10 М', 'x.hcl001': 'Соляная кислота 0,010 М', 'x.acetic01': 'Уксусная кислота 0,10 М', 'x.naoh': 'Гидроксид натрия 0,5 М', 'x.na2co3': 'Карбонат натрия 1 М', 'x.water': 'Дистиллированная вода', 'x.wash': 'Промывалка', 'x.univ': 'Универсальный индикатор', 'x.phph': 'Фенолфталеин', 'x.mo': 'Метиловый оранжевый',
      'x.electrode': 'pH-электрод: опустите в стакан', 'x.rod': 'Стеклянная палочка: опустите в стакан и двигайте, чтобы перемешать', 'x.beaker': 'Стакан', 'x.beakerHint': 'перетащите, чтобы переставить, перелить или поставить на весы', 'x.pourHint': 'держите над стаканом, чтобы налить', 'x.dropHint': 'держите над стаканом для капель или отпустите там и нажимайте на грушу',
      'x.tapBulb': 'Нажмите на грушу — одна капля · перетащите, чтобы вернуть пипетку', 'x.tapMore': 'нажмите ещё', 'x.washHint': 'Промывалка (дистиллированная вода): держите над стаканом, чтобы брызнуть',
      'x.spatulaHint': 'Шпатель: опустите в банку с NaCl, затем держите над стаканом', 'x.spatulaLoaded': 'Шпатель с {g} г NaCl: держите над стаканом',
      'x.balOn': 'ON/OFF', 'x.balTare': 'TARE: обнулить показание', 'x.balIsOn': 'Весы включены.', 'x.balIsOff': 'Весы выключены.', 'x.tared': 'Весы обнулены: на дисплее 0,00 г.', 'x.balRead': 'Весы показывают {m} г.',
      'x.warm': 'Стакан нагревается: при нейтрализации выделяется тепло (сейчас {t} °C).', 'x.elIn': 'pH-электрод опущен в стакан {v}.', 'x.rodIn': 'Стеклянная палочка опущена в стакан {v}.',
      'x.start': 'Стакан A: 40 мл 0,5 М соляной кислоты. Стаканы B и C чистые и сухие.', 'x.full': 'Стакан {v} почти полон.', 'x.emptied': 'Стакан {v} вылит в раковину; на стенках остаётся около {f} мл жидкости.',
      'x.spatulaSpill': '{g} г соли со шпателя выброшено (реактивы никогда не возвращают в банку).', 'x.saltIn': 'Добавлено {g} г хлорида натрия.' },
    et: { 'x.sub': 'Prototüüp · kõik käib kätega: võta, kanna, hoia, puuduta', 'x.reset': 'Uus katse', 'x.loading': '3D-laua laadimine…',
      'x.hint': 'Lohista esemeid, et neid võtta; hoia keeduklaasi kohal, et valada. Lohista tühjas kohas, et ringi vaadata; keri või näpista suumimiseks.',
      'x.title': 'Hape kohtub leelisega', 'x.goal': 'Keeduklaasis A on 40 mL 0,5 M vesinikkloriidhapet. Keeduklaasid B ja C on puhtad ja tühjad. Jälgi indikaatoriga pH-d naatriumhüdroksiidi lisamisel, kaalu saadud lahust ja hoia nõud puhtad.',
      'x.steps': 'Lisa keeduklaasi A täpselt 3 tilka universaalindikaatorit.|Vala naatriumhüdroksiidi aeglaselt ja sega klaaspulgaga. Lõpeta, kui lahus on roheline (pH ≈ 7).|Lülita kaal sisse, pane tühi keeduklaas B kaalule ja vajuta TARE. Vala pool A-st B-sse ja loe mass.|Lahusta spaatlitäis naatriumkloriidi vees keeduklaasis C ja kaalu see.|Tühjenda keeduklaas kraanikaussi, loputa seda kaks korda pesupudelist ja kontrolli loputusvett pH-elektroodiga.',
      'x.ph': 'pH-meeter', 'x.temp': 'Temperatuur', 'x.bal': 'Kaal', 'x.nb': 'Laboripäevik',
      'x.howTitle': 'Kuidas vahenditega töötada', 'x.how': 'Vala: vii pudel või keeduklaas teise keeduklaasi kohale ja hoia; see kaldub, tilgub, siis valab. Vii eemale, et lõpetada.|Lase valamise või pipeteerimise ajal lahti — pudel, keeduklaas või pipett jääb paigale. Siis lohista kus tahes üles või alla, et kallutada või täita/tühjendada; puuduta tühja kohta, et pudel või keeduklaas tagasi panna. Nii jääb teine käsi vabaks.|Kraanivesi: puuduta kraani sinist käepidet, hoia keeduklaasi joa all, puuduta uuesti, et sulgeda.|Ekraani serv: vii ese vaate servale ja vaade liigub kaasa.|Täpsed tilgad: lase tilguti keeduklaasi kohal lahti — see jääb ava kohale; puuduta kummiballooni iga tilga jaoks üks kord.|Loputa: kalla keeduklaas kraanikaussi tühjaks (umbes 0,4 mL jääb alati seintele), pritsi pesupudelist vett sisse, loksuta keeduklaasi liigutades, kalla uuesti tühjaks.|Kaalu: puuduta ON/OFF, pane keeduklaas kaalutassile, puuduta TARE nullimiseks ja lisa aine.|Tahke aine: kasta spaatel purki, siis hoia seda keeduklaasi kohal, et kristallid kukuksid.',
      'x.hcl': 'Vesinikkloriidhape 0,5 M', 'x.hcl01': 'Vesinikkloriidhape 0,10 M', 'x.hcl001': 'Vesinikkloriidhape 0,010 M', 'x.acetic01': 'Äädikhape 0,10 M', 'x.naoh': 'Naatriumhüdroksiid 0,5 M', 'x.na2co3': 'Naatriumkarbonaat 1 M', 'x.water': 'Destilleeritud vesi', 'x.wash': 'Pesupudel', 'x.univ': 'Universaalindikaator', 'x.phph': 'Fenoolftaleiin', 'x.mo': 'Metüüloranž',
      'x.electrode': 'pH-elektrood: kasta keeduklaasi', 'x.rod': 'Klaaspulk: pane keeduklaasi ja liiguta segamiseks', 'x.beaker': 'Keeduklaas', 'x.beakerHint': 'lohista, et tõsta, valada või kaalule panna', 'x.pourHint': 'hoia keeduklaasi kohal, et valada', 'x.dropHint': 'hoia keeduklaasi kohal tilkade jaoks või lase seal lahti ja puuduta ballooni',
      'x.tapBulb': 'Puuduta kummiballooni — üks tilk · lohista, et tilguti tagasi panna', 'x.tapMore': 'puuduta veel', 'x.washHint': 'Pesupudel (destilleeritud vesi): hoia keeduklaasi kohal, et pritsida',
      'x.spatulaHint': 'Spaatel: kasta NaCl purki, siis hoia keeduklaasi kohal', 'x.spatulaLoaded': 'Spaatlil on {g} g NaCl: hoia keeduklaasi kohal',
      'x.balOn': 'ON/OFF', 'x.balTare': 'TARE: nulli näit', 'x.balIsOn': 'Kaal sisse lülitatud.', 'x.balIsOff': 'Kaal välja lülitatud.', 'x.tared': 'Kaal nullitud: ekraanil 0,00 g.', 'x.balRead': 'Kaal näitab {m} g.',
      'x.warm': 'Keeduklaas soojeneb: neutralisatsioonil eraldub soojust (praegu {t} °C).', 'x.elIn': 'pH-elektrood pandi keeduklaasi {v}.', 'x.rodIn': 'Klaaspulk pandi keeduklaasi {v}.',
      'x.start': 'Keeduklaas A: 40 mL 0,5 M vesinikkloriidhapet. Keeduklaasid B ja C on puhtad ja kuivad.', 'x.full': 'Keeduklaas {v} on peaaegu täis.', 'x.emptied': 'Keeduklaas {v} tühjendati kraanikaussi; seintele jääb umbes {f} mL vedelikku.',
      'x.spatulaSpill': 'Spaatlile jäänud {g} g soola visati ära (kemikaale ei panda kunagi purki tagasi).', 'x.saltIn': 'Lisati {g} g naatriumkloriidi.' },
  };
  const V3X = {"en": {"x.how": "Pour: bring a bottle or beaker over another beaker; it tilts to just short of pouring. Keep holding and drag down to tilt further, drag up to tilt back. The liquid stays level and pours only once it reaches the lip; turned mouth-down, the container empties. While you pour, the view moves closer (Auto-zoom) and the tilt and amount poured show at the top; on a touch screen the object floats just above your finger.|Let go while pouring or pipetting: the bottle, beaker or pipette stays where it is. Then drag anywhere on the bench, up or down, to tilt or to fill/empty; tap empty space to put a bottle or beaker back. This leaves your other hand free to hold the phone.|Tap water: tap the blue handle on the tap to turn the water on, hold a beaker under it to fill it, tap again to stop.|Edge of the screen: carry an object to the edge of the bench view and the view slides along.|Exact drops: let go of a dropper over a beaker so it rests in the mouth, then tap the rubber bulb once for each drop.|Rinse: tip the beaker out over the sink (about 0.4 mL always stays on the walls), squirt in water from the wash bottle, swirl by moving the beaker, tip out again.|Weigh: tap ON/OFF, put a beaker on the pan, tap TARE to zero it, then add the substance.|Solid: dip the spatula into the jar to load it, hold it over a beaker to let the crystals fall.|Put down: everything stays where you let go of it.|View: drag empty space to rotate, or choose Move and drag to slide the bench sideways (right-drag, two fingers or the arrow keys do this too). Scroll, pinch or + and − zoom towards the pointer. Double-tap any spot to look closely at it; pH meter shows its display up close.", "x.hint": "Drag objects to pick them up; over a beaker, drag down to tilt and pour. Drag empty space to rotate, right-drag or two fingers to move sideways, double-tap to look closer.", "x.pourHint": "bring over a beaker, then drag down to tilt", "x.tiltHint": "drag down to tilt more · drag up to tilt back", "x.bottleEmpty": "empty", "x.bottleEmptied": "The bottle of {b} is empty.", "x.vRotate": "Rotate", "x.vRotateT": "Dragging empty space turns the view", "x.vMove": "Move", "x.vMoveT": "Dragging empty space slides the view sideways", "x.vIn": "Zoom in", "x.vOut": "Zoom out", "x.vMeter": "pH meter", "x.vMeterT": "Look at the pH meter display", "x.vReset": "Whole bench", "x.vResetT": "Back to the starting view"}, "ru": {"x.how": "Налить: поднесите склянку или стакан к другому стакану — он наклонится почти до начала налива. Не отпуская, тяните вниз, чтобы наклонить сильнее, вверх — чтобы вернуть. Уровень жидкости остаётся горизонтальным, она льётся, только когда доходит до края; перевёрнутая горлышком вниз посуда опорожняется. Во время наливания вид приближается (Автозум), а наклон и налитый объём видны вверху; на сенсорном экране предмет держится чуть выше пальца.|Отпустите во время наливания или работы с пипеткой — склянка, стакан или пипетка останутся на месте. Затем тяните где угодно вверх или вниз, чтобы наклонить или набрать/выпустить; нажмите на пустое место, чтобы поставить склянку или стакан. Так вторая рука свободна.|Водопроводная вода: нажмите на синюю ручку крана, держите стакан под струёй, нажмите снова, чтобы закрыть.|Край экрана: поднесите предмет к краю вида — вид сдвинется.|Точные капли: отпустите пипетку над стаканом — она останется в горлышке; нажимайте на резиновую грушу по одному разу на каплю.|Ополоснуть: вылейте стакан в раковину (около 0,4 мл всегда остаётся на стенках), налейте воды из промывалки, покачайте стакан, снова вылейте.|Взвесить: нажмите ON/OFF, поставьте стакан на чашку, нажмите TARE для обнуления и добавьте вещество.|Твёрдое вещество: опустите шпатель в банку, затем держите его над стаканом, чтобы кристаллы ссыпались.|Поставить: всё остаётся там, где вы отпустили.|Вид: тяните по пустому месту, чтобы вращать, или выберите «Сдвиг» и тяните, чтобы сдвинуть стол вбок (то же делают правая кнопка мыши, два пальца и стрелки). Колёсико, щипок или + и − приближают к указателю. Двойное касание — рассмотреть место вблизи; «pH-метр» показывает дисплей крупно.", "x.hint": "Перетаскивайте предметы, чтобы взять их; над стаканом тяните вниз, чтобы наклонить и налить. Тяните по пустому месту — вращение, правой кнопкой или двумя пальцами — сдвиг, двойное касание — приблизить.", "x.pourHint": "поднесите к стакану и тяните вниз, чтобы наклонить", "x.tiltHint": "тяните вниз — наклонить сильнее · вверх — вернуть", "x.bottleEmpty": "пусто", "x.bottleEmptied": "Склянка «{b}» пуста.", "x.vRotate": "Вращать", "x.vRotateT": "Перетаскивание по пустому месту поворачивает вид", "x.vMove": "Сдвиг", "x.vMoveT": "Перетаскивание по пустому месту сдвигает вид", "x.vIn": "Приблизить", "x.vOut": "Отдалить", "x.vMeter": "pH-метр", "x.vMeterT": "Посмотреть на дисплей pH-метра", "x.vReset": "Весь стол", "x.vResetT": "Вернуться к исходному виду"}, "et": {"x.how": "Vala: vii pudel või keeduklaas teise keeduklaasi kohale — see kaldub peaaegu valamiseni. Hoia edasi ja lohista alla, et kallutada rohkem, üles, et tagasi tõsta. Vedeliku pind jääb horisontaalseks ja see voolab alles siis, kui jõuab servani; ava allapoole pööratud anum tühjeneb. Valamise ajal tuleb vaade lähemale (Automaatsuum) ning kalle ja valatud kogus on näha üleval; puuteekraanil hõljub ese veidi sõrme kohal.|Lase valamise või pipeteerimise ajal lahti — pudel, keeduklaas või pipett jääb paigale. Siis lohista kus tahes üles või alla, et kallutada või täita/tühjendada; puuduta tühja kohta, et pudel või keeduklaas tagasi panna. Nii jääb teine käsi vabaks.|Kraanivesi: puuduta kraani sinist käepidet, hoia keeduklaasi joa all, puuduta uuesti, et sulgeda.|Ekraani serv: vii ese vaate servale ja vaade liigub kaasa.|Täpsed tilgad: lase tilguti keeduklaasi kohal lahti — see jääb ava kohale; puuduta kummiballooni iga tilga jaoks üks kord.|Loputa: kalla keeduklaas kraanikaussi tühjaks (umbes 0,4 mL jääb alati seintele), pritsi pesupudelist vett sisse, loksuta keeduklaasi liigutades, kalla uuesti tühjaks.|Kaalu: puuduta ON/OFF, pane keeduklaas kaalutassile, puuduta TARE nullimiseks ja lisa aine.|Tahke aine: kasta spaatel purki, siis hoia seda keeduklaasi kohal, et kristallid kukuksid.|Maha panek: kõik jääb sinna, kus selle lahti lased.|Vaade: lohista tühjas kohas pööramiseks või vali „Nihuta“ ja lohista, et lauda külje suunas liigutada (sama teevad parem hiirenupp, kaks sõrme ja nooleklahvid). Keri, näpista või + ja − suumivad kursori suunas. Topeltpuudutus toob koha lähedale; „pH-meeter“ näitab ekraani lähedalt.", "x.hint": "Lohista esemeid, et neid võtta; keeduklaasi kohal lohista alla, et kallutada ja valada. Tühjas kohas lohistamine pöörab, parem nupp või kaks sõrme nihutavad, topeltpuudutus toob lähemale.", "x.pourHint": "vii keeduklaasi kohale ja lohista alla, et kallutada", "x.tiltHint": "lohista alla — kalluta rohkem · üles — tagasi", "x.bottleEmpty": "tühi", "x.bottleEmptied": "Pudel „{b}“ on tühi.", "x.vRotate": "Pööra", "x.vRotateT": "Tühjas kohas lohistamine pöörab vaadet", "x.vMove": "Nihuta", "x.vMoveT": "Tühjas kohas lohistamine nihutab vaadet", "x.vIn": "Suumi sisse", "x.vOut": "Suumi välja", "x.vMeter": "pH-meeter", "x.vMeterT": "Vaata pH-meetri ekraani", "x.vReset": "Kogu laud", "x.vResetT": "Tagasi algvaatesse"}};
  for (const l in V3X) Object.assign(X[l], V3X[l]);
  const V4X = {"en": {"x.steps": "Add exactly 3 drops of universal indicator to beaker A.|Add sodium hydroxide: pour slowly, or measure exact volumes with a pipette, and stir with the glass rod. Stop when the solution is green (pH ≈ 7).|Switch on the balance, put empty beaker B on it and press TARE. Pour half of A into B and read the mass.|Dissolve a spatula of sodium chloride in water in beaker C and weigh it.|Empty a beaker into the sink, rinse it twice with the wash bottle, switch on the pH meter and check the rinse water with the electrode.", "x.hint": "Drag objects to pick them up; over a beaker, drag down to tilt and pour. Drag empty space to rotate, right-drag or two fingers to move sideways, double-tap to look closer. Tap ? and then any object to learn what it is.", "x.how": "Pour: bring a bottle or beaker over another beaker; it tilts to just short of pouring. Keep holding and drag down to tilt further, drag up to tilt back. The liquid stays level and pours only once it reaches the lip; turned mouth-down, the container empties. While you pour, the view moves closer (Auto-zoom) and the tilt and amount poured show at the top; on a touch screen the object floats just above your finger.|Pipettes: carry a pipette into a reagent bottle or beaker and keep holding. Drag up to draw liquid in, drag down to let it out; the note above the pipette shows the volume inside. Carry it to another beaker and drag down to deliver. Let go inside a beaker and the pipette stands there.|Let go while pouring or pipetting: the bottle, beaker or pipette stays where it is. Then drag anywhere on the bench, up or down, to tilt or to fill/empty; tap empty space to put a bottle or beaker back. This leaves your other hand free to hold the phone.|Tap water: tap the blue handle on the tap to turn the water on, hold a beaker under it to fill it, tap again to stop.|Edge of the screen: carry an object to the edge of the bench view and the view slides along.|Exact drops: let go of a dropper over a beaker so it rests in the mouth, then tap the rubber bulb once for each drop.|pH meter: tap the red ON/OFF key on the meter, wait for the self-test, then dip the electrode into a beaker.|Rinse: tip the beaker out over the sink (about 0.4 mL always stays on the walls), squirt in water from the wash bottle, swirl by moving the beaker, tip out again.|Weigh: tap ON/OFF, put a beaker on the pan, tap TARE to zero it, then add the substance.|Solid: dip the spatula into the jar to load it, hold it over a beaker to let the crystals fall.|Put down: everything stays where you let go of it.|View: drag empty space to rotate, or choose Move and drag to slide the bench sideways (right-drag, two fingers or the arrow keys do this too). Scroll, pinch or + and − zoom towards the pointer. Double-tap any spot to look closely at it; pH meter shows its display up close.|Swirl and mix: shake the phone, or wiggle the held object quickly from side to side (works with a mouse and on a whiteboard too). Tipping the phone sideways while pouring tilts the bottle further, where the phone allows it.|Go to: the buttons above the bench fly to the work area, reagents, balance, pH meter or sink; Whole bench returns to the start view.|Closet and shelf: the buttons above the bench turn the view to the glassware closet on the left wall or the chemical shelf on the right wall. Tap an item to put it on the bench; tap its yellow label to put it back (glassware must be empty first).|Help: tap ? above the bench, then tap anything on the bench.", "x.meterKey": "pH meter ON/OFF key: tap to switch on or off", "x.meterIsOn": "pH meter switched on.", "x.meterIsOff": "pH meter switched off.", "x.p3": "Graduated transfer pipette, 3 mL", "x.p10": "Graduated pipette, 10 mL, with pump", "x.pipHint": "carry into a bottle or beaker, drag up to fill, drag down to empty", "x.pipDrag": "drag up to fill · drag down to empty", "x.backToBottle": "Liquid was returned to a reagent bottle. Never put anything back into a stock bottle: it may contaminate the reagent.", "x.dirtyPipette": "A used pipette was dipped into the bottle of {b}. Use a clean pipette for each reagent, or rinse it first.", "x.pipSpill": "A pipette with {a} of liquid was laid on the bench and the liquid ran out.", "x.helpBtn": "What is this? Tap, then tap an object", "x.helpPick": "Tap anything on the bench", "x.close": "Close", "x.stOn": "It is on.", "x.stOff": "It is off.", "x.h.beaker.t": "Beaker {v} · 250 mL", "x.h.beaker.b": "Holds {ml} mL now. The scale on the side is only approximate (±5 %); for exact volumes use a pipette.|Drag it to move it, put it on the balance or pour from it into another beaker or the sink. Moving it gently swirls the contents.", "x.h.bottle.t": "{n} ({f})", "x.h.bottle.b": "Reagent bottle, about {ml} mL left. Corrosive: wear goggles and pour over the bench, never towards a person.|Bring it over a beaker and drag down to tilt and pour. For an exact volume draw it up with a clean pipette instead. Never pour anything back into the bottle.", "x.h.bottleW.t": "Water (H₂O)", "x.h.bottleW.b": "Bottle of water, about {ml} mL left. Use it to dilute solutions or to dissolve solids.|Bring it over a beaker and drag down to tilt and pour.", "x.h.dropper.t": "{n}", "x.h.dropper.b": "Dropper bottle of indicator. An indicator changes colour with pH, so a few drops show whether a solution is acidic, neutral or alkaline.|Hold the dropper over a beaker for a steady stream of drops, or let go of it there and tap the rubber bulb once for each drop. Each drop is 0.05 mL.", "x.h.wash.t": "Wash bottle (distilled water)", "x.h.wash.b": "Squeeze bottle of distilled water for rinsing glassware and electrodes.|Hold it over a beaker to squirt water in. To rinse: empty the beaker into the sink, squirt in some water, swirl, empty again.", "x.h.jar.t": "Sodium chloride, NaCl (s)", "x.h.jar.b": "Jar of solid sodium chloride (table salt), M = 58.44 g/mol.|Dip the spatula into the jar to load it. Salt left on the spatula is thrown away, never put back.", "x.h.spatula.t": "Spatula", "x.h.spatula.b": "Stainless steel spatula for solids; one load holds up to 1.6 g.|Dip it into the jar, then hold it over a beaker to let the crystals fall. Weigh the beaker before and after to know how much you added.", "x.h.balance.t": "Top-loading balance · 0.01 g", "x.h.balance.b": "{st} Reads to 0.01 g, up to 620 g.|Tap ON/OFF and wait for 0.00 g. Put a beaker on the pan and tap TARE to zero it, then add the substance: the display shows only what you added. A dot on the left means the reading is stable.", "x.h.meter.t": "pH meter", "x.h.meter.b": "{st} It measures pH with the electrode and shows the temperature too.|Tap the red ON/OFF key on its top, wait for the self-test, then dip the electrode into a beaker. Wait until the number stops changing. Rinse the electrode with distilled water between samples. The button pH meter at the top left gives a close view of the display.", "x.h.electrode.t": "pH electrode", "x.h.electrode.b": "Glass combination electrode connected to the pH meter. The thin glass bulb at the tip is fragile.|Drag it into a beaker so the bulb is under the liquid. Between uses keep it in the storage beaker.", "x.h.storage.t": "Electrode storage beaker", "x.h.storage.b": "Holds KCl storage solution that keeps the electrode bulb wet. Put the electrode back here when you finish.", "x.h.rod.t": "Glass rod", "x.h.rod.b": "For stirring. Drag it into a beaker and move it around to mix; let go and it leans against the wall. Rinse it before using it in another solution.", "x.h.rodholder.t": "Rod holder", "x.h.rodholder.b": "Small beaker where the glass rod stands when not in use. Let go of the rod near it to put it back.", "x.h.sink.t": "Sink", "x.h.sink.b": "Pour waste and rinse water here. Dilute acids and alkalis from this experiment may go down the sink with plenty of water.", "x.h.bench.t": "Lab bench", "x.h.bench.b": "Chemical-resistant worktop. Keep it dry and clear: wipe up spills at once and put equipment down where it cannot be knocked over.", "x.h.wall.t": "Tiled wall", "x.h.wall.b": "Drag empty space to rotate the view; use Move or two fingers to slide it sideways.", "x.h.p3.t": "Graduated transfer pipette · 3 mL", "x.h.p3.b": "Plastic pipette with a bulb, marked every 0.5 mL; read it to 0.1 mL. Holds {ml} now.|Carry it into a bottle or beaker and keep holding. Drag up to draw liquid in, drag down to let it out. Use a clean pipette for each reagent.", "x.h.p10.t": "Graduated pipette · 10 mL", "x.h.p10.b": "Glass measuring pipette with a pump, marked every 0.1 mL; read it to 0.05 mL. Use it when you need an exact volume. Holds {ml} now.|Carry it into a bottle or beaker and keep holding. Drag up to draw liquid in (the pump wheel turns), drag down to let it out. Read the volume at eye level on the note above the pipette."}, "ru": {"x.steps": "Добавьте в стакан A ровно 3 капли универсального индикатора.|Добавьте гидроксид натрия: наливайте медленно или отмеряйте точный объём пипеткой; перемешивайте палочкой. Остановитесь, когда раствор станет зелёным (pH ≈ 7).|Включите весы, поставьте пустой стакан B и нажмите TARE. Перелейте половину A в B и снимите показание.|Растворите шпатель хлорида натрия в воде в стакане C и взвесьте.|Вылейте стакан в раковину, дважды ополосните его из промывалки, включите pH-метр и проверьте промывную воду электродом.", "x.hint": "Перетаскивайте предметы, чтобы взять их; над стаканом тяните вниз, чтобы наклонить и налить. Тяните по пустому месту — вращение, правой кнопкой или двумя пальцами — сдвиг, двойное касание — приблизить. Нажмите ? и затем любой предмет, чтобы узнать, что это.", "x.how": "Налить: поднесите склянку или стакан к другому стакану — он наклонится почти до начала налива. Не отпуская, тяните вниз, чтобы наклонить сильнее, вверх — чтобы вернуть. Уровень жидкости остаётся горизонтальным, она льётся, только когда доходит до края; перевёрнутая горлышком вниз посуда опорожняется. Во время наливания вид приближается (Автозум), а наклон и налитый объём видны вверху; на сенсорном экране предмет держится чуть выше пальца.|Пипетки: внесите пипетку в склянку или стакан и не отпускайте. Тяните вверх, чтобы набрать жидкость, вниз — чтобы выпустить; подпись над пипеткой показывает объём. Перенесите её в другой стакан и тяните вниз, чтобы отдать жидкость. Отпущенная в стакане пипетка остаётся в нём.|Отпустите во время наливания или работы с пипеткой — склянка, стакан или пипетка останутся на месте. Затем тяните где угодно вверх или вниз, чтобы наклонить или набрать/выпустить; нажмите на пустое место, чтобы поставить склянку или стакан. Так вторая рука свободна.|Водопроводная вода: нажмите на синюю ручку крана, держите стакан под струёй, нажмите снова, чтобы закрыть.|Край экрана: поднесите предмет к краю вида — вид сдвинется.|Точные капли: отпустите пипетку-капельницу над стаканом — она останется в горлышке; нажимайте на резиновую грушу по одному разу на каплю.|pH-метр: нажмите красную клавишу ON/OFF на приборе, дождитесь самопроверки и опустите электрод в стакан.|Ополоснуть: вылейте стакан в раковину (около 0,4 мл всегда остаётся на стенках), налейте воды из промывалки, покачайте стакан, снова вылейте.|Взвесить: нажмите ON/OFF, поставьте стакан на чашку, нажмите TARE для обнуления и добавьте вещество.|Твёрдое вещество: опустите шпатель в банку, затем держите его над стаканом, чтобы кристаллы ссыпались.|Поставить: всё остаётся там, где вы отпустили.|Вид: тяните по пустому месту, чтобы вращать, или выберите «Сдвиг» и тяните, чтобы сдвинуть стол вбок (то же делают правая кнопка мыши, два пальца и стрелки). Колёсико, щипок или + и − приближают к указателю. Двойное касание — рассмотреть место вблизи; «pH-метр» показывает дисплей крупно.|Взболтать и перемешать: встряхните телефон или быстро подвигайте предмет из стороны в сторону (работает и с мышью, и на интерактивной доске). Наклон телефона вбок во время наливания наклоняет склянку сильнее, если телефон это позволяет.|Перейти: кнопки над столом переносят вид к рабочему месту, реактивам, весам, pH-метру или раковине; «Весь стол» возвращает исходный вид.|Шкаф и полка: кнопки над столом поворачивают вид к шкафу с посудой на левой стене или к полке реактивов на правой. Нажмите на предмет, чтобы поставить его на стол; нажмите на его жёлтую этикетку, чтобы убрать (посуда должна быть пустой).|Справка: нажмите ? над столом, затем любой предмет на столе.", "x.meterKey": "Клавиша ON/OFF pH-метра: нажмите, чтобы включить или выключить", "x.meterIsOn": "pH-метр включён.", "x.meterIsOff": "pH-метр выключен.", "x.p3": "Градуированная пипетка, 3 мл", "x.p10": "Градуированная пипетка 10 мл с дозатором", "x.pipHint": "внесите в склянку или стакан, тяните вверх — набрать, вниз — выпустить", "x.pipDrag": "вверх — набрать · вниз — выпустить", "x.backToBottle": "Жидкость вернули в склянку с реактивом. Никогда ничего не возвращайте в склянку: можно загрязнить реактив.", "x.dirtyPipette": "Использованную пипетку опустили в склянку «{b}». Берите для каждого реактива чистую пипетку или сначала ополосните её.", "x.pipSpill": "Пипетку с {a} жидкости положили на стол, и жидкость вытекла.", "x.helpBtn": "Что это? Нажмите, затем на предмет", "x.helpPick": "Нажмите на любой предмет на столе", "x.close": "Закрыть", "x.stOn": "Включён.", "x.stOff": "Выключен.", "x.h.beaker.t": "Стакан {v} · 250 мл", "x.h.beaker.b": "Сейчас в нём {ml} мл. Шкала на стенке приблизительная (±5 %); для точных объёмов используйте пипетку.|Перетащите, чтобы переставить, поставить на весы или перелить в другой стакан или раковину. При движении содержимое перемешивается.", "x.h.bottle.t": "{n} ({f})", "x.h.bottle.b": "Склянка с реактивом, осталось около {ml} мл. Едкое вещество: работайте в очках и наливайте над столом, не в сторону людей.|Поднесите к стакану и тяните вниз, чтобы наклонить и налить. Для точного объёма наберите его чистой пипеткой. Ничего не возвращайте в склянку.", "x.h.bottleW.t": "Вода (H₂O)", "x.h.bottleW.b": "Склянка с водой, осталось около {ml} мл. Для разбавления растворов и растворения веществ.|Поднесите к стакану и тяните вниз, чтобы наклонить и налить.", "x.h.dropper.t": "{n}", "x.h.dropper.b": "Капельница с индикатором. Индикатор меняет цвет в зависимости от pH: несколько капель показывают, кислый, нейтральный или щелочной раствор.|Держите пипетку над стаканом — капли пойдут одна за другой, или отпустите её там и нажимайте на грушу по разу на каплю. Одна капля — 0,05 мл.", "x.h.wash.t": "Промывалка (дистиллированная вода)", "x.h.wash.b": "Мягкая бутыль с дистиллированной водой для ополаскивания посуды и электродов.|Держите над стаканом, чтобы брызнуть воду. Ополаскивание: вылейте стакан в раковину, налейте немного воды, покачайте, снова вылейте.", "x.h.jar.t": "Хлорид натрия, NaCl (тв.)", "x.h.jar.b": "Банка с твёрдым хлоридом натрия (поваренной солью), M = 58,44 г/моль.|Опустите в банку шпатель, чтобы набрать соль. Остаток на шпателе выбрасывают, а не возвращают в банку.", "x.h.spatula.t": "Шпатель", "x.h.spatula.b": "Шпатель из нержавеющей стали для твёрдых веществ; за раз набирает до 1,6 г.|Опустите в банку, затем держите над стаканом, чтобы кристаллы ссыпались. Взвесьте стакан до и после, чтобы узнать массу добавленного.", "x.h.balance.t": "Технические весы · 0,01 г", "x.h.balance.b": "{st} Точность 0,01 г, предел 620 г.|Нажмите ON/OFF и дождитесь 0.00 g. Поставьте стакан на чашку и нажмите TARE, затем добавляйте вещество: на дисплее только добавленная масса. Точка слева — показание стабильно.", "x.h.meter.t": "pH-метр", "x.h.meter.b": "{st} Измеряет pH через электрод и показывает температуру.|Нажмите красную клавишу ON/OFF сверху, дождитесь самопроверки и опустите электрод в стакан. Дождитесь, пока число перестанет меняться. Между образцами ополаскивайте электрод дистиллированной водой. Кнопка «pH-метр» слева вверху показывает дисплей вблизи.", "x.h.electrode.t": "pH-электрод", "x.h.electrode.b": "Комбинированный стеклянный электрод, подключённый к pH-метру. Тонкий стеклянный шарик на конце хрупкий.|Перетащите в стакан, чтобы шарик был под жидкостью. Между измерениями держите его в стаканчике для хранения.", "x.h.storage.t": "Стаканчик для хранения электрода", "x.h.storage.b": "Раствор KCl не даёт шарику электрода высохнуть. Верните электрод сюда после работы.", "x.h.rod.t": "Стеклянная палочка", "x.h.rod.b": "Для перемешивания. Опустите в стакан и водите ею; отпущенная, она опирается о стенку. Ополосните перед использованием в другом растворе.", "x.h.rodholder.t": "Подставка для палочки", "x.h.rodholder.b": "Стаканчик, где стоит палочка, когда она не нужна. Отпустите палочку рядом, чтобы вернуть её.", "x.h.sink.t": "Раковина", "x.h.sink.b": "Сюда выливают отходы и промывную воду. Разбавленные кислоты и щёлочи из этого опыта можно сливать с большим количеством воды.", "x.h.bench.t": "Лабораторный стол", "x.h.bench.b": "Химически стойкая столешница. Держите её сухой и свободной: сразу вытирайте пролитое и ставьте посуду так, чтобы её нельзя было опрокинуть.", "x.h.wall.t": "Кафельная стена", "x.h.wall.b": "Тяните по пустому месту, чтобы вращать вид; «Сдвиг» или два пальца сдвигают его вбок.", "x.h.p3.t": "Градуированная пипетка · 3 мл", "x.h.p3.b": "Пластиковая пипетка с грушей, деления через 0,5 мл; отсчёт до 0,1 мл. Сейчас в ней {ml}.|Внесите в склянку или стакан и не отпускайте. Тяните вверх, чтобы набрать, вниз — чтобы выпустить. Для каждого реактива берите чистую пипетку.", "x.h.p10.t": "Градуированная пипетка · 10 мл", "x.h.p10.b": "Стеклянная мерная пипетка с дозатором, деления через 0,1 мл; отсчёт до 0,05 мл. Для точных объёмов. Сейчас в ней {ml}.|Внесите в склянку или стакан и не отпускайте. Тяните вверх, чтобы набрать (колёсико дозатора вращается), вниз — чтобы выпустить. Объём показан над пипеткой."}, "et": {"x.steps": "Lisa keeduklaasi A täpselt 3 tilka universaalindikaatorit.|Lisa naatriumhüdroksiidi: vala aeglaselt või mõõda täpne maht pipetiga ning sega klaaspulgaga. Lõpeta, kui lahus on roheline (pH ≈ 7).|Lülita kaal sisse, pane tühi keeduklaas B kaalule ja vajuta TARE. Vala pool A-st B-sse ja loe mass.|Lahusta spaatlitäis naatriumkloriidi vees keeduklaasis C ja kaalu see.|Tühjenda keeduklaas kraanikaussi, loputa seda kaks korda pesupudelist, lülita pH-meeter sisse ja kontrolli loputusvett elektroodiga.", "x.hint": "Lohista esemeid, et neid võtta; keeduklaasi kohal lohista alla, et kallutada ja valada. Tühjas kohas lohistamine pöörab, parem nupp või kaks sõrme nihutavad, topeltpuudutus toob lähemale. Puuduta ? ja siis mõnda eset, et teada saada, mis see on.", "x.how": "Vala: vii pudel või keeduklaas teise keeduklaasi kohale — see kaldub peaaegu valamiseni. Hoia edasi ja lohista alla, et kallutada rohkem, üles, et tagasi tõsta. Vedeliku pind jääb horisontaalseks ja see voolab alles siis, kui jõuab servani; ava allapoole pööratud anum tühjeneb. Valamise ajal tuleb vaade lähemale (Automaatsuum) ning kalle ja valatud kogus on näha üleval; puuteekraanil hõljub ese veidi sõrme kohal.|Pipetid: vii pipett reaktiivipudelisse või keeduklaasi ja hoia kinni. Lohista üles, et vedelikku sisse tõmmata, alla, et välja lasta; silt pipeti kohal näitab mahtu. Vii see teise keeduklaasi ja lohista alla, et vedelik välja lasta. Keeduklaasis lahti lastud pipett jääb sinna seisma.|Lase valamise või pipeteerimise ajal lahti — pudel, keeduklaas või pipett jääb paigale. Siis lohista kus tahes üles või alla, et kallutada või täita/tühjendada; puuduta tühja kohta, et pudel või keeduklaas tagasi panna. Nii jääb teine käsi vabaks.|Kraanivesi: puuduta kraani sinist käepidet, hoia keeduklaasi joa all, puuduta uuesti, et sulgeda.|Ekraani serv: vii ese vaate servale ja vaade liigub kaasa.|Täpsed tilgad: lase tilguti keeduklaasi kohal lahti — see jääb ava kohale; puuduta kummiballooni iga tilga jaoks üks kord.|pH-meeter: puuduta meetril punast ON/OFF klahvi, oota enesetesti lõppu ja kasta elektrood keeduklaasi.|Loputa: kalla keeduklaas kraanikaussi tühjaks (umbes 0,4 mL jääb alati seintele), pritsi pesupudelist vett sisse, loksuta keeduklaasi liigutades, kalla uuesti tühjaks.|Kaalu: puuduta ON/OFF, pane keeduklaas kaalutassile, puuduta TARE nullimiseks ja lisa aine.|Tahke aine: kasta spaatel purki, siis hoia seda keeduklaasi kohal, et kristallid kukuksid.|Maha panek: kõik jääb sinna, kus selle lahti lased.|Vaade: lohista tühjas kohas pööramiseks või vali „Nihuta“ ja lohista, et lauda külje suunas liigutada (sama teevad parem hiirenupp, kaks sõrme ja nooleklahvid). Keri, näpista või + ja − suumivad kursori suunas. Topeltpuudutus toob koha lähedale; „pH-meeter“ näitab ekraani lähedalt.|Loksuta ja sega: raputa telefoni või liiguta eset kiiresti küljelt küljele (töötab ka hiire ja interaktiivse tahvliga). Telefoni külgsuunas kallutamine valamise ajal kallutab pudelit rohkem, kui telefon seda võimaldab.|Mine: nupud laua kohal viivad vaate töökohale, reaktiividele, kaalule, pH-meetrile või kraanikausile; „Kogu laud“ toob tagasi algvaate.|Kapp ja riiul: nupud laua kohal pööravad vaate vasaku seina nõudekapile või parema seina kemikaaliriiulile. Puuduta eset, et see lauale panna; puuduta selle kollast silti, et tagasi panna (nõud peavad enne tühjad olema).|Abi: puuduta laua kohal ?, siis mõnda eset laual.", "x.meterKey": "pH-meetri ON/OFF klahv: puuduta sisse- või väljalülitamiseks", "x.meterIsOn": "pH-meeter lülitati sisse.", "x.meterIsOff": "pH-meeter lülitati välja.", "x.p3": "Gradueeritud pipett, 3 mL", "x.p10": "Gradueeritud pipett 10 mL pumbaga", "x.pipHint": "vii pudelisse või keeduklaasi, lohista üles täitmiseks, alla tühjendamiseks", "x.pipDrag": "üles — täida · alla — tühjenda", "x.backToBottle": "Vedelik pandi tagasi reaktiivipudelisse. Ära pane kunagi midagi varupudelisse tagasi: see võib reaktiivi rikkuda.", "x.dirtyPipette": "Kasutatud pipett kasteti pudelisse „{b}“. Kasuta iga reaktiivi jaoks puhast pipetti või loputa seda enne.", "x.pipSpill": "Pipett {a} vedelikuga pandi lauale ja vedelik voolas välja.", "x.helpBtn": "Mis see on? Puuduta, siis eset", "x.helpPick": "Puuduta mõnda eset laual", "x.close": "Sulge", "x.stOn": "See on sisse lülitatud.", "x.stOff": "See on välja lülitatud.", "x.h.beaker.t": "Keeduklaas {v} · 250 mL", "x.h.beaker.b": "Praegu on selles {ml} mL. Külje skaala on ligikaudne (±5 %); täpse mahu jaoks kasuta pipetti.|Lohista, et seda tõsta, kaalule panna või teise keeduklaasi või kraanikaussi valada. Liigutamine segab sisu.", "x.h.bottle.t": "{n} ({f})", "x.h.bottle.b": "Reaktiivipudel, alles umbes {ml} mL. Söövitav: kanna kaitseprille ja vala laua kohal, mitte inimeste suunas.|Vii keeduklaasi kohale ja lohista alla, et kallutada ja valada. Täpse mahu jaoks tõmba see puhta pipetiga. Ära vala midagi pudelisse tagasi.", "x.h.bottleW.t": "Vesi (H₂O)", "x.h.bottleW.b": "Veepudel, alles umbes {ml} mL. Lahuste lahjendamiseks ja ainete lahustamiseks.|Vii keeduklaasi kohale ja lohista alla, et kallutada ja valada.", "x.h.dropper.t": "{n}", "x.h.dropper.b": "Indikaatori tilgutipudel. Indikaator muudab värvi sõltuvalt pH-st: paar tilka näitab, kas lahus on happeline, neutraalne või aluseline.|Hoia tilgutit keeduklaasi kohal, et tilgad tuleksid järjest, või lase see seal lahti ja puuduta ballooni iga tilga jaoks. Üks tilk on 0,05 mL.", "x.h.wash.t": "Pesupudel (destilleeritud vesi)", "x.h.wash.b": "Pigistatav pudel destilleeritud veega nõude ja elektroodide loputamiseks.|Hoia keeduklaasi kohal, et vett sisse pritsida. Loputamine: kalla keeduklaas kraanikaussi, pritsi veidi vett, loksuta, kalla uuesti tühjaks.", "x.h.jar.t": "Naatriumkloriid, NaCl (t)", "x.h.jar.b": "Purk tahke naatriumkloriidiga (keedusool), M = 58,44 g/mol.|Kasta spaatel purki, et soola võtta. Spaatlile jäänud sool visatakse ära, mitte ei panda tagasi.", "x.h.spatula.t": "Spaatel", "x.h.spatula.b": "Roostevabast terasest spaatel tahkete ainete jaoks; korraga mahub kuni 1,6 g.|Kasta purki, siis hoia keeduklaasi kohal, et kristallid kukuksid. Kaalu keeduklaas enne ja pärast, et teada lisatud massi.", "x.h.balance.t": "Tehniline kaal · 0,01 g", "x.h.balance.b": "{st} Täpsus 0,01 g, kuni 620 g.|Puuduta ON/OFF ja oota 0.00 g. Pane keeduklaas kaalutassile ja puuduta TARE, siis lisa ainet: ekraan näitab ainult lisatud massi. Täpp vasakul tähendab, et näit on stabiilne.", "x.h.meter.t": "pH-meeter", "x.h.meter.b": "{st} Mõõdab elektroodiga pH-d ja näitab ka temperatuuri.|Puuduta peal punast ON/OFF klahvi, oota enesetesti lõppu ja kasta elektrood keeduklaasi. Oota, kuni number enam ei muutu. Loputa elektroodi proovide vahel destilleeritud veega. Nupp „pH-meeter“ vasakul üleval näitab ekraani lähedalt.", "x.h.electrode.t": "pH-elektrood", "x.h.electrode.b": "pH-meetriga ühendatud klaasist kombineeritud elektrood. Õhuke klaaskuul otsas on habras.|Lohista keeduklaasi nii, et kuul oleks vedeliku all. Mõõtmiste vahel hoia seda säilitusklaasis.", "x.h.storage.t": "Elektroodi säilitusklaas", "x.h.storage.b": "KCl-lahus hoiab elektroodi kuuli märjana. Pane elektrood pärast tööd siia tagasi.", "x.h.rod.t": "Klaaspulk", "x.h.rod.b": "Segamiseks. Pane keeduklaasi ja liiguta; lahti lastes toetub see seinale. Loputa enne teises lahuses kasutamist.", "x.h.rodholder.t": "Pulgahoidja", "x.h.rodholder.b": "Väike klaas, kus klaaspulk seisab, kui seda ei kasutata. Lase pulk selle lähedal lahti, et see tagasi panna.", "x.h.sink.t": "Kraanikauss", "x.h.sink.b": "Siia valatakse jäätmed ja loputusvesi. Selle katse lahjad happed ja alused võib valada kraanikaussi koos rohke veega.", "x.h.bench.t": "Laborilaud", "x.h.bench.b": "Kemikaalikindel tööpind. Hoia see kuiv ja vaba: pühi maha läinu kohe ära ja pane vahendid kohta, kus neid ümber ei lükata.", "x.h.wall.t": "Plaaditud sein", "x.h.wall.b": "Lohista tühjas kohas, et vaadet pöörata; „Nihuta“ või kaks sõrme liigutavad seda külje suunas.", "x.h.p3.t": "Gradueeritud pipett · 3 mL", "x.h.p3.b": "Balloniga plastpipett, jaotised iga 0,5 mL järel; loe 0,1 mL täpsusega. Praegu on selles {ml}.|Vii pudelisse või keeduklaasi ja hoia kinni. Lohista üles, et vedelikku tõmmata, alla, et välja lasta. Kasuta iga reaktiivi jaoks puhast pipetti.", "x.h.p10.t": "Gradueeritud pipett · 10 mL", "x.h.p10.b": "Pumbaga klaasist mõõtepipett, jaotised iga 0,1 mL järel; loe 0,05 mL täpsusega. Täpse mahu mõõtmiseks. Praegu on selles {ml}.|Vii pudelisse või keeduklaasi ja hoia kinni. Lohista üles, et vedelikku tõmmata (pumba ratas pöörleb), alla, et välja lasta. Maht on näha pipeti kohal."}};
  for (const l in V4X) Object.assign(X[l], V4X[l]);
  const V5X = {"en": {"x.pourStat": "Tilt {a}° · poured {ml} mL", "x.tiltHint": "drag down: tilt more · up: tilt back · sideways: stop", "x.pipDrag": "drag up: fill · down: empty · sideways: leave", "x.vAuto": "Auto-zoom", "x.vAutoT": "Move closer while pouring or pipetting"}, "ru": {"x.pourStat": "Наклон {a}° · налито {ml} мл", "x.tiltHint": "вниз — сильнее · вверх — назад · вбок — стоп", "x.pipDrag": "вверх — набрать · вниз — выпустить · вбок — убрать", "x.vAuto": "Автозум", "x.vAutoT": "Приближать вид при наливании и работе с пипеткой"}, "et": {"x.pourStat": "Kalle {a}° · valatud {ml} mL", "x.tiltHint": "alla — rohkem · üles — tagasi · külgsuunas — stopp", "x.pipDrag": "üles — täida · alla — tühjenda · külgsuunas — eemale", "x.vAuto": "Automaatsuum", "x.vAutoT": "Too vaade valamise ja pipeteerimise ajal lähemale"}};
  for (const l in V5X) Object.assign(X[l], V5X[l]);
  const V6X = {"en": {"x.pGo": "Go to", "x.pBench": "Whole bench", "x.pWork": "Work area", "x.pReag": "Reagents", "x.pBal": "Balance", "x.pPH": "pH meter", "x.pSink": "Sink", "x.shaken": "Beaker {v} was swirled.", "x.hint": "Drag objects to pick them up; over a beaker, drag down to tilt and pour (or tip your phone). Shake the phone or wiggle the object quickly from side to side to swirl. Tap ? and then any object to learn what it is."}, "ru": {"x.pGo": "Перейти", "x.pBench": "Весь стол", "x.pWork": "Рабочее место", "x.pReag": "Реактивы", "x.pBal": "Весы", "x.pPH": "pH-метр", "x.pSink": "Раковина", "x.shaken": "Стакан {v} взболтали.", "x.hint": "Перетаскивайте предметы, чтобы взять их; над стаканом тяните вниз, чтобы наклонить и налить (или наклоните телефон). Встряхните телефон или быстро подвигайте предмет из стороны в сторону, чтобы взболтать. Нажмите ? и затем любой предмет, чтобы узнать, что это."}, "et": {"x.pGo": "Mine", "x.pBench": "Kogu laud", "x.pWork": "Töökoht", "x.pReag": "Reaktiivid", "x.pBal": "Kaal", "x.pPH": "pH-meeter", "x.pSink": "Kraanikauss", "x.shaken": "Keeduklaasi {v} loksutati.", "x.hint": "Lohista esemeid, et neid võtta; keeduklaasi kohal lohista alla, et kallutada ja valada (või kalluta telefoni). Raputa telefoni või liiguta eset kiiresti küljelt küljele, et loksutada. Puuduta ? ja siis mõnda eset, et teada saada, mis see on."}};
  for (const l in V6X) Object.assign(X[l], V6X[l]);
  const V7X = {"en": {"x.dockHint": "drag anywhere: up/down to tilt · tap empty space to put it back", "x.pipDock": "drag anywhere: up fills · down empties · pick the pipette up to move it", "x.tapOn": "Tap handle: tap to turn the water on", "x.tapOff": "Tap handle: tap to turn the water off", "x.tapw": "Tap water", "x.noSensors": "This browser view does not pass on the phone’s motion sensors. Wiggle the object quickly from side to side to swirl, and drag up or down to tilt.", "x.h.tap.t": "Water tap", "x.h.tap.b": "Tap the blue handle to turn the water on or off.|Hold a beaker under the running tap to fill it with tap water. Move it to the side over the sink and it tips out. For rinsing chemicals use distilled water from the wash bottle.", "x.h.sink.b": "Pour waste and rinse water here. Dilute acids and alkalis from this experiment may go down the sink with plenty of water.|The tap: tap its blue handle to turn the water on or off, and hold a beaker under it to fill it.", "x.hint": "Drag objects to pick them up. Over a beaker, drag down to pour; let go and it keeps pouring at that angle, then drag anywhere to tilt more or less and tap empty space to put it back. Wiggle a held beaker quickly to swirl it. Tap ? and then any object to learn what it is."}, "ru": {"x.dockHint": "тяните где угодно: вверх/вниз — наклон · нажмите на пустое место, чтобы поставить", "x.pipDock": "тяните где угодно: вверх — набрать · вниз — выпустить · возьмите пипетку, чтобы перенести", "x.tapOn": "Ручка крана: нажмите, чтобы открыть воду", "x.tapOff": "Ручка крана: нажмите, чтобы закрыть воду", "x.tapw": "Водопроводная вода", "x.noSensors": "В этом окне браузера датчики движения телефона недоступны. Чтобы взболтать, быстро подвигайте предмет из стороны в сторону; для наклона тяните вверх или вниз.", "x.h.tap.t": "Водопроводный кран", "x.h.tap.b": "Нажмите на синюю ручку, чтобы открыть или закрыть воду.|Держите стакан под струёй, чтобы набрать водопроводную воду. Отведите его в сторону над раковиной — он выльется. Для ополаскивания от реактивов используйте дистиллированную воду из промывалки.", "x.h.sink.b": "Сюда выливают отходы и промывную воду. Разбавленные кислоты и щёлочи из этого опыта можно сливать с большим количеством воды.|Кран: нажмите на синюю ручку, чтобы открыть или закрыть воду, и держите под ним стакан, чтобы наполнить его.", "x.hint": "Перетаскивайте предметы, чтобы взять их. Над стаканом тяните вниз, чтобы налить; отпустите — наливание продолжится под тем же наклоном, тяните где угодно, чтобы изменить наклон, и нажмите на пустое место, чтобы поставить. Быстро подвигайте стакан из стороны в сторону, чтобы взболтать. Нажмите ? и затем предмет, чтобы узнать, что это."}, "et": {"x.dockHint": "lohista kus tahes: üles/alla kallutab · puuduta tühja kohta, et tagasi panna", "x.pipDock": "lohista kus tahes: üles täidab · alla tühjendab · võta pipett üles, et seda liigutada", "x.tapOn": "Kraani käepide: puuduta, et vesi lahti keerata", "x.tapOff": "Kraani käepide: puuduta, et vesi kinni keerata", "x.tapw": "Kraanivesi", "x.noSensors": "Selles brauseriaknas pole telefoni liikumisandurid kättesaadavad. Loksutamiseks liiguta eset kiiresti küljelt küljele, kallutamiseks lohista üles või alla.", "x.h.tap.t": "Veekraan", "x.h.tap.b": "Puuduta sinist käepidet, et vesi lahti või kinni keerata.|Hoia keeduklaasi joa all, et seda kraaniveega täita. Vii see kraanikausi kohal kõrvale ja see kallatakse tühjaks. Reaktiividest loputamiseks kasuta pesupudeli destilleeritud vett.", "x.h.sink.b": "Siia valatakse jäätmed ja loputusvesi. Selle katse lahjad happed ja alused võib valada kraanikaussi koos rohke veega.|Kraan: puuduta selle sinist käepidet, et vesi lahti või kinni keerata, ja hoia keeduklaasi selle all, et seda täita.", "x.hint": "Lohista esemeid, et neid võtta. Keeduklaasi kohal lohista alla, et valada; lase lahti ja valamine jätkub sama kaldega, lohista kus tahes, et kallet muuta, ja puuduta tühja kohta, et tagasi panna. Loksutamiseks liiguta keeduklaasi kiiresti küljelt küljele. Puuduta ? ja siis eset, et teada saada, mis see on."}};
  for (const l in V7X) Object.assign(X[l], V7X[l]);
  const V8X = {"en": {"x.reset": "Choose experiment", "x.pickTitle": "What would you like to do?", "x.freeTitle": "Free bench", "x.freeGoal": "An empty bench with the sink, balance, pH meter and wash bottle. Take glassware from the closet and chemicals from the shelf, and explore. Your notebook records what you see.", "x.safetyCap": "Safety rules", "x.freeSafety": "Take only what you need, and put things back when you finish.|Pour acids and alkalis slowly, over the bench, never towards anyone.|Use a clean pipette for each reagent; never pour anything back into a stock bottle.|Empty and rinse glassware before putting it back in the closet.|Read the labels: tap ? and then an object to learn what it is.", "x.freeStart": "Free bench. Take what you need from the closet and the chemical shelf.", "x.goalOpen": "Goal: a neutral solution (pH 6.5–7.5) with universal indicator, made from the acid and sodium hydroxide.", "x.goalOk": "Goal reached ✓", "x.goalDone": "Goal reached: beaker {v} holds a neutral solution.", "x.closetBtn": "Glassware", "x.shelfBtn": "Chemicals", "x.closet": "Closet: glassware and tools", "x.shelf": "Chemical shelf", "x.invHint": "Tap to put it on the bench; tap again to put it back.", "x.invOn": "on the bench · put back", "x.invTake": "take", "x.pbHeld": "Let go of it first.", "x.pbEmpty": "Empty {n} into the sink and rinse it before putting it back.", "x.pbDirty": "Beaker {v} was put back in the closet without rinsing.", "x.pbPip": "Empty the pipette into the sink first.", "x.pbSpat": "Get rid of the salt on the spatula first: tip it into a beaker, or let go of it over the jar.", "x.took": "Took: {n}.", "x.putBack": "Put back: {n}."}, "ru": {"x.reset": "Выбрать опыт", "x.pickTitle": "Что вы хотите сделать?", "x.freeTitle": "Свободный стол", "x.freeGoal": "Пустой стол с раковиной, весами, pH-метром и промывалкой. Возьмите посуду из шкафа и реактивы с полки и исследуйте. Журнал записывает ваши наблюдения.", "x.safetyCap": "Правила безопасности", "x.freeSafety": "Берите только нужное и убирайте после работы.|Наливайте кислоты и щёлочи медленно, над столом, никогда в сторону людей.|Для каждого реактива берите чистую пипетку; ничего не выливайте обратно в склянку.|Опорожните и ополосните посуду, прежде чем убрать её в шкаф.|Читайте этикетки: нажмите ? и затем предмет, чтобы узнать, что это.", "x.freeStart": "Свободный стол. Возьмите нужное из шкафа и с полки реактивов.", "x.goalOpen": "Цель: нейтральный раствор (pH 6,5–7,5) с универсальным индикатором, полученный из кислоты и гидроксида натрия.", "x.goalOk": "Цель достигнута ✓", "x.goalDone": "Цель достигнута: в стакане {v} нейтральный раствор.", "x.closetBtn": "Посуда", "x.shelfBtn": "Реактивы", "x.closet": "Шкаф: посуда и инструменты", "x.shelf": "Полка с реактивами", "x.invHint": "Нажмите, чтобы поставить на стол; нажмите снова, чтобы убрать.", "x.invOn": "на столе · убрать", "x.invTake": "взять", "x.pbHeld": "Сначала отпустите предмет.", "x.pbEmpty": "Вылейте {n} в раковину и ополосните, прежде чем убрать.", "x.pbDirty": "Стакан {v} убрали в шкаф неополоснутым.", "x.pbPip": "Сначала опорожните пипетку в раковину.", "x.pbSpat": "Сначала избавьтесь от соли на шпателе: высыпьте её в стакан или отпустите шпатель над банкой.", "x.took": "Взято: {n}.", "x.putBack": "Убрано: {n}."}, "et": {"x.reset": "Vali katse", "x.pickTitle": "Mida soovid teha?", "x.freeTitle": "Vaba laud", "x.freeGoal": "Tühi laud kraanikausi, kaalu, pH-meetri ja pesupudeliga. Võta kapist nõusid ja riiulilt kemikaale ning uuri. Märkmik salvestab, mida näed.", "x.safetyCap": "Ohutusreeglid", "x.freeSafety": "Võta ainult vajalik ja pane asjad lõpus tagasi.|Vala happeid ja aluseid aeglaselt, laua kohal, mitte kunagi kellegi poole.|Kasuta iga reaktiivi jaoks puhast pipetti; ära vala midagi varupudelisse tagasi.|Tühjenda ja loputa nõud, enne kui need kappi tagasi paned.|Loe silte: puuduta ? ja siis eset, et teada saada, mis see on.", "x.freeStart": "Vaba laud. Võta kapist ja kemikaaliriiulilt, mida vajad.", "x.goalOpen": "Eesmärk: neutraalne lahus (pH 6,5–7,5) universaalindikaatoriga, valmistatud happest ja naatriumhüdroksiidist.", "x.goalOk": "Eesmärk saavutatud ✓", "x.goalDone": "Eesmärk saavutatud: keeduklaasis {v} on neutraalne lahus.", "x.closetBtn": "Nõud", "x.shelfBtn": "Kemikaalid", "x.closet": "Kapp: nõud ja vahendid", "x.shelf": "Kemikaaliriiul", "x.invHint": "Puuduta, et lauale panna; puuduta uuesti, et tagasi panna.", "x.invOn": "laual · pane tagasi", "x.invTake": "võta", "x.pbHeld": "Lase see enne lahti.", "x.pbEmpty": "Tühjenda {n} kraanikaussi ja loputa enne tagasi panemist.", "x.pbDirty": "Keeduklaas {v} pandi kappi loputamata.", "x.pbPip": "Tühjenda pipett enne kraanikaussi.", "x.pbSpat": "Vabane enne spaatlil olevast soolast: puista see keeduklaasi või lase spaatel purgi kohal lahti.", "x.took": "Võetud: {n}.", "x.putBack": "Tagasi pandud: {n}."}};
  for (const l in V8X) Object.assign(X[l], V8X[l]);
  const V9X = {"en": {"x.tapTake": "tap to take it to the bench", "x.tapReturn": "tap the label to put it back", "x.tagRod": "Glass rod", "x.tagSpat": "Spatula", "x.shelfPill": "Tap an item to take it to the bench · tap a yellow label to put that item back · tap the button again to return", "x.h.closet.t": "Glassware closet", "x.h.closet.b": "Beakers, pipettes, the glass rod and the spatula live here.|Tap an item to put it on the bench. A yellow label with ↩ means the item is on the bench: tap the label to put it back (empty and rinse glassware first).", "x.h.shelf.t": "Chemical shelf", "x.h.shelf.b": "Reagent bottles, indicator dropper bottles and the salt jar.|Tap an item to put it on the bench. A yellow label with ↩ means it is on the bench: tap the label to put it back.", "x.closetBtn": "Closet", "x.shelfBtn": "Chemicals"}, "ru": {"x.tapTake": "нажмите, чтобы взять на стол", "x.tapReturn": "нажмите на этикетку, чтобы убрать", "x.tagRod": "Палочка", "x.tagSpat": "Шпатель", "x.shelfPill": "Нажмите на предмет, чтобы взять его на стол · жёлтая этикетка — убрать предмет обратно · нажмите кнопку ещё раз, чтобы вернуться", "x.h.closet.t": "Шкаф с посудой", "x.h.closet.b": "Здесь стаканы, пипетки, стеклянная палочка и шпатель.|Нажмите на предмет, чтобы поставить его на стол. Жёлтая этикетка с ↩ значит, что предмет на столе: нажмите на неё, чтобы убрать его (посуду сначала опорожните и ополосните).", "x.h.shelf.t": "Полка с реактивами", "x.h.shelf.b": "Склянки с реактивами, капельницы с индикаторами и банка с солью.|Нажмите на предмет, чтобы поставить его на стол. Жёлтая этикетка с ↩ значит, что он на столе: нажмите на неё, чтобы убрать.", "x.closetBtn": "Шкаф", "x.shelfBtn": "Реактивы"}, "et": {"x.tapTake": "puuduta, et lauale võtta", "x.tapReturn": "puuduta silti, et tagasi panna", "x.tagRod": "Klaaspulk", "x.tagSpat": "Spaatel", "x.shelfPill": "Puuduta eset, et see lauale võtta · kollane silt — pane see ese tagasi · puuduta nuppu uuesti, et naasta", "x.h.closet.t": "Nõudekapp", "x.h.closet.b": "Siin on keeduklaasid, pipetid, klaaspulk ja spaatel.|Puuduta eset, et see lauale panna. Kollane silt ↩-ga tähendab, et ese on laual: puuduta silti, et see tagasi panna (nõud enne tühjenda ja loputa).", "x.h.shelf.t": "Kemikaaliriiul", "x.h.shelf.b": "Reaktiivipudelid, indikaatorite tilgutipudelid ja soolapurk.|Puuduta eset, et see lauale panna. Kollane silt ↩-ga tähendab, et see on laual: puuduta silti, et see tagasi panna.", "x.closetBtn": "Kapp", "x.shelfBtn": "Kemikaalid"}};
  for (const l in V9X) Object.assign(X[l], V9X[l]);
  const V10X = {"en": {"x.sGlass": "Glassware", "x.s_acid": "Acids", "x.s_gen": "General", "x.s_ox": "Oxidisers · locked", "x.s_base": "Bases", "x.sGas": "Gas cylinders", "x.backBench": "← Bench", "x.lv_T": "Top shelf", "x.lv_M2": "Eye level", "x.lv_M1": "Lower middle", "x.lv_B": "Bottom shelf", "x.lvMS": "Middle school", "x.lvHS": "High school", "x.lvUni": "University", "x.notYet": "On display for now: it becomes usable in a later round.", "x.hz_corr": "corrosive", "x.hz_irr": "irritant", "x.hz_harm": "harmful", "x.hz_tox": "toxic", "x.hz_ox": "oxidiser", "x.hz_flam": "flammable", "x.hz_env": "harmful to aquatic life", "x.hz_water": "reacts with water", "x.hz_asph": "asphyxiant in closed rooms", "x.hz_press": "gas under pressure", "x.hz_none": "no major hazard", "x.grp_acid": "stored with acids", "x.grp_base": "stored with bases", "x.grp_gen": "general storage", "x.grp_ind": "indicators", "x.grp_met": "metals", "x.grp_org": "general organics", "x.grp_ox": "stored with oxidisers", "x.grp_tox": "locked box", "x.grp_flam": "flammables cabinet", "x.grp_wr": "dry sealed box", "x.gasNote": "Cylinders stand chained to the wall; hydrogen and oxygen are kept at opposite ends of the row.", "x.box_tox": "Locked box: toxic substances", "x.boxNote_tox": "Kept locked and handed out by the teacher:", "x.box_wr": "Sealed dry box", "x.boxNote_wr": "Reacts with water; kept dry and sealed:", "x.box_flam": "Flammables cabinet", "x.boxNote_flam": "Solvents and alcohols, kept away from flames and oxidisers:", "x.h.cab.t": "Chemical cabinet: {n}", "x.h.cab.b": "{g}|Tap a usable bottle to take it to the bench; tap its yellow label to put it back. Other bottles show what they are when tapped.", "x.cabNote_acid": "Acids are kept apart from bases, metals and flammables. Concentrated acids stand on the bottom shelf, never above eye level.", "x.cabNote_gen": "Salts, indicators, metals and general organic solids. Everyday solutions at eye level, large light jars on top.", "x.cabNote_ox": "Oxidisers are kept away from flammables. The locked box holds toxic substances; the sealed box holds a water-reactive reagent.", "x.cabNote_base": "Hydroxides and ammonia, kept apart from acids.", "x.h.closet.t": "Glassware closet", "x.h.closet.b": "Eye level holds what is used most; the bottom shelf big and heavy items; the top shelf large but light ones.|Tap a usable item to take it to the bench; tap its yellow label to put it back. Other items show what they are when tapped.", "x.h.flamcab.t": "Flammables cabinet", "x.h.flamcab.b": "Yellow fire-resistant cabinet under the bench for alcohols and solvents, away from flames and oxidisers.", "x.h.room.t": "Lab floor", "x.h.room.b": "Turn left to the glassware closet and right to the chemical cabinets and gas cylinders, or use the Closet and Chemicals buttons.", "x.shelfPill": "Tap a usable item to take it · tap a yellow label to put it back · tap anything else to see what it is"}, "ru": {"x.sGlass": "Посуда", "x.s_acid": "Кислоты", "x.s_gen": "Общее", "x.s_ox": "Окислители · под замком", "x.s_base": "Щёлочи", "x.sGas": "Газовые баллоны", "x.backBench": "← Стол", "x.lv_T": "Верхняя полка", "x.lv_M2": "На уровне глаз", "x.lv_M1": "Средняя нижняя", "x.lv_B": "Нижняя полка", "x.lvMS": "Основная школа", "x.lvHS": "Гимназия", "x.lvUni": "Университет", "x.notYet": "Пока только для просмотра: станет доступным на следующих этапах.", "x.hz_corr": "едкое", "x.hz_irr": "раздражающее", "x.hz_harm": "вредное", "x.hz_tox": "ядовитое", "x.hz_ox": "окислитель", "x.hz_flam": "горючее", "x.hz_env": "опасно для водных организмов", "x.hz_water": "реагирует с водой", "x.hz_asph": "удушающее в закрытом помещении", "x.hz_press": "газ под давлением", "x.hz_none": "без существенной опасности", "x.grp_acid": "хранится с кислотами", "x.grp_base": "хранится со щелочами", "x.grp_gen": "общее хранение", "x.grp_ind": "индикаторы", "x.grp_met": "металлы", "x.grp_org": "органика общего хранения", "x.grp_ox": "хранится с окислителями", "x.grp_tox": "запертый ящик", "x.grp_flam": "шкаф для горючих", "x.grp_wr": "сухой герметичный ящик", "x.gasNote": "Баллоны закреплены цепью у стены; водород и кислород стоят на разных концах ряда.", "x.box_tox": "Запертый ящик: ядовитые вещества", "x.boxNote_tox": "Хранятся под замком и выдаются учителем:", "x.box_wr": "Сухой герметичный ящик", "x.boxNote_wr": "Реагирует с водой; хранится сухим и закрытым:", "x.box_flam": "Шкаф для горючих веществ", "x.boxNote_flam": "Растворители и спирты, вдали от огня и окислителей:", "x.h.cab.t": "Шкаф реактивов: {n}", "x.h.cab.b": "{g}|Нажмите на доступную склянку, чтобы взять её на стол; нажмите на её жёлтую этикетку, чтобы убрать. Остальные склянки при нажатии показывают, что это.", "x.cabNote_acid": "Кислоты хранят отдельно от щелочей, металлов и горючих веществ. Концентрированные кислоты стоят на нижней полке, никогда выше уровня глаз.", "x.cabNote_gen": "Соли, индикаторы, металлы и органические твёрдые вещества. Ходовые растворы на уровне глаз, большие лёгкие банки наверху.", "x.cabNote_ox": "Окислители хранят вдали от горючих веществ. В запертом ящике ядовитые вещества, в герметичном — реактив, реагирующий с водой.", "x.cabNote_base": "Гидроксиды и аммиак, отдельно от кислот.", "x.h.closet.t": "Шкаф с посудой", "x.h.closet.b": "На уровне глаз то, что нужно чаще всего; внизу большие и тяжёлые предметы; наверху крупные, но лёгкие.|Нажмите на доступный предмет, чтобы взять его на стол; нажмите на его жёлтую этикетку, чтобы убрать. Остальные предметы при нажатии показывают, что это.", "x.h.flamcab.t": "Шкаф для горючих веществ", "x.h.flamcab.b": "Жёлтый огнестойкий шкаф под столом для спиртов и растворителей, вдали от огня и окислителей.", "x.h.room.t": "Пол лаборатории", "x.h.room.b": "Повернитесь налево к шкафу с посудой и направо к шкафам реактивов и газовым баллонам, или используйте кнопки «Шкаф» и «Реактивы».", "x.shelfPill": "Нажмите на доступный предмет, чтобы взять · жёлтая этикетка — убрать · нажмите на остальное, чтобы узнать, что это"}, "et": {"x.sGlass": "Nõud", "x.s_acid": "Happed", "x.s_gen": "Üldine", "x.s_ox": "Oksüdeerijad · lukus", "x.s_base": "Alused", "x.sGas": "Gaasiballoonid", "x.backBench": "← Laud", "x.lv_T": "Ülemine riiul", "x.lv_M2": "Silmade kõrgusel", "x.lv_M1": "Alumine keskmine", "x.lv_B": "Alumine riiul", "x.lvMS": "Põhikool", "x.lvHS": "Gümnaasium", "x.lvUni": "Ülikool", "x.notYet": "Praegu ainult vaatamiseks: kasutatavaks muutub see järgmistes etappides.", "x.hz_corr": "söövitav", "x.hz_irr": "ärritav", "x.hz_harm": "kahjulik", "x.hz_tox": "mürgine", "x.hz_ox": "oksüdeerija", "x.hz_flam": "tuleohtlik", "x.hz_env": "ohtlik veeorganismidele", "x.hz_water": "reageerib veega", "x.hz_asph": "lämmatav suletud ruumis", "x.hz_press": "surve all olev gaas", "x.hz_none": "olulise ohuta", "x.grp_acid": "hoitakse hapetega", "x.grp_base": "hoitakse alustega", "x.grp_gen": "üldhoiustus", "x.grp_ind": "indikaatorid", "x.grp_met": "metallid", "x.grp_org": "üldised orgaanilised ained", "x.grp_ox": "hoitakse oksüdeerijatega", "x.grp_tox": "lukustatud kast", "x.grp_flam": "tuleohtlike kapp", "x.grp_wr": "kuiv suletud kast", "x.gasNote": "Balloonid on keti abil seina külge kinnitatud; vesinik ja hapnik on rea vastasotstes.", "x.box_tox": "Lukustatud kast: mürgised ained", "x.boxNote_tox": "Hoitakse lukus ja annab õpetaja:", "x.box_wr": "Kuiv suletud kast", "x.boxNote_wr": "Reageerib veega; hoitakse kuivas ja suletult:", "x.box_flam": "Tuleohtlike ainete kapp", "x.boxNote_flam": "Lahustid ja alkoholid, tulest ja oksüdeerijatest eemal:", "x.h.cab.t": "Kemikaalikapp: {n}", "x.h.cab.b": "{g}|Puuduta kasutatavat pudelit, et see lauale võtta; puuduta selle kollast silti, et tagasi panna. Teised pudelid näitavad puudutamisel, mis need on.", "x.cabNote_acid": "Happeid hoitakse alustest, metallidest ja tuleohtlikest ainetest eraldi. Kontsentreeritud happed on alumisel riiulil, mitte kunagi üle silmade kõrguse.", "x.cabNote_gen": "Soolad, indikaatorid, metallid ja orgaanilised tahked ained. Igapäevased lahused silmade kõrgusel, suured kerged purgid üleval.", "x.cabNote_ox": "Oksüdeerijaid hoitakse tuleohtlikest ainetest eemal. Lukustatud kastis on mürgised ained, suletud kastis veega reageeriv reaktiiv.", "x.cabNote_base": "Hüdroksiidid ja ammoniaak, hapetest eraldi.", "x.h.closet.t": "Nõudekapp", "x.h.closet.b": "Silmade kõrgusel on kõige sagedamini vajalik; all suured ja rasked esemed; üleval suured, kuid kerged.|Puuduta kasutatavat eset, et see lauale võtta; puuduta selle kollast silti, et tagasi panna. Teised esemed näitavad puudutamisel, mis need on.", "x.h.flamcab.t": "Tuleohtlike ainete kapp", "x.h.flamcab.b": "Kollane tulekindel kapp laua all alkoholide ja lahustite jaoks, tulest ja oksüdeerijatest eemal.", "x.h.room.t": "Labori põrand", "x.h.room.b": "Pööra vasakule nõudekapi poole ja paremale kemikaalikappide ja gaasiballoonide poole või kasuta nuppe „Kapp“ ja „Kemikaalid“.", "x.shelfPill": "Puuduta kasutatavat eset, et see võtta · kollane silt — pane tagasi · puuduta muud, et näha, mis see on"}};
  for (const l in V10X) Object.assign(X[l], V10X[l]);
  const V11X = {"en": {"x.secL": "Left", "x.secM": "Middle", "x.secR": "Right"}, "ru": {"x.secL": "Слева", "x.secM": "Посередине", "x.secR": "Справа"}, "et": {"x.secL": "Vasakul", "x.secM": "Keskel", "x.secR": "Paremal"}};
  for (const l in V11X) Object.assign(X[l], V11X[l]);
  const V12X = {"en": {"x.pPT": "Periodic table", "x.ptTitle": "Periodic table · element cabinet", "x.ptSub": "Tap a door to open it, tap the sample to take it. Close the door and it is refilled.", "x.cat_am": "Alkali metals", "x.cat_ae": "Alkaline-earth metals", "x.cat_tm": "Transition metals", "x.cat_pt": "Post-transition metals", "x.cat_md": "Metalloids", "x.cat_nm": "Nonmetals", "x.cat_ha": "Halogens", "x.cat_ng": "Noble gases", "x.cat_la": "Lanthanides", "x.cat_ac": "Actinides", "x.cat_un": "Properties unknown", "x.st_s": "solid at 25 °C", "x.st_l": "liquid at 25 °C", "x.st_g": "gas at 25 °C", "x.st_u": "synthetic, only a few atoms ever made", "x.ptZ": "Atomic number {z} · atomic mass {m}", "x.ptCfg": "Electron configuration: {c}", "x.ptRadio": "Radioactive or synthetic: the compartment stays sealed and no sample is handed out.", "x.ptTake": "Tap the sample to take it to the bench.", "x.ptEmpty": "The sample is on the bench. Close the door and the compartment is refilled.", "x.ptBack": "tap to put it back", "x.ptOpen": "tap to open", "x.ptClose": "tap to close", "x.ptTooMany": "There are already 8 element samples on the bench: put some back first.", "x.h.ptable.t": "Element cabinet (periodic table)", "x.h.ptable.b": "Every element has its own compartment, arranged as in the periodic table. Each door shows the atomic number, symbol, name, atomic mass and electron configuration.|Tap a door to open it and tap the sample to take it. Close the door and the compartment is refilled. Tap a sample on the bench to put it back."}, "ru": {"x.pPT": "Таблица Менделеева", "x.ptTitle": "Периодическая таблица · шкаф элементов", "x.ptSub": "Нажмите на дверцу, чтобы открыть, и на образец, чтобы взять. Закройте дверцу — ячейка пополнится.", "x.cat_am": "Щелочные металлы", "x.cat_ae": "Щёлочноземельные металлы", "x.cat_tm": "Переходные металлы", "x.cat_pt": "Постпереходные металлы", "x.cat_md": "Полуметаллы", "x.cat_nm": "Неметаллы", "x.cat_ha": "Галогены", "x.cat_ng": "Благородные газы", "x.cat_la": "Лантаноиды", "x.cat_ac": "Актиноиды", "x.cat_un": "Свойства неизвестны", "x.st_s": "твёрдое при 25 °C", "x.st_l": "жидкость при 25 °C", "x.st_g": "газ при 25 °C", "x.st_u": "синтетический, получены лишь единичные атомы", "x.ptZ": "Порядковый номер {z} · атомная масса {m}", "x.ptCfg": "Электронная конфигурация: {c}", "x.ptRadio": "Радиоактивный или синтетический: ячейка запечатана, образец не выдаётся.", "x.ptTake": "Нажмите на образец, чтобы взять его на стол.", "x.ptEmpty": "Образец на столе. Закройте дверцу — ячейка пополнится.", "x.ptBack": "нажмите, чтобы вернуть", "x.ptOpen": "нажмите, чтобы открыть", "x.ptClose": "нажмите, чтобы закрыть", "x.ptTooMany": "На столе уже 8 образцов элементов: сначала верните часть.", "x.h.ptable.t": "Шкаф элементов (таблица Менделеева)", "x.h.ptable.b": "У каждого элемента своя ячейка, расположенная как в периодической таблице. На дверце — порядковый номер, символ, название, атомная масса и электронная конфигурация.|Нажмите на дверцу, чтобы открыть, и на образец, чтобы взять. Закройте дверцу — ячейка пополнится. Нажмите на образец на столе, чтобы вернуть его."}, "et": {"x.pPT": "Perioodilisustabel", "x.ptTitle": "Perioodilisustabel · elementide kapp", "x.ptSub": "Puuduta ust, et see avada, ja proovi, et see võtta. Sulge uks ja lahter täitub uuesti.", "x.cat_am": "Leelismetallid", "x.cat_ae": "Leelismuldmetallid", "x.cat_tm": "Siirdemetallid", "x.cat_pt": "Siirdejärgsed metallid", "x.cat_md": "Poolmetallid", "x.cat_nm": "Mittemetallid", "x.cat_ha": "Halogeenid", "x.cat_ng": "Väärisgaasid", "x.cat_la": "Lantanoidid", "x.cat_ac": "Aktinoidid", "x.cat_un": "Omadused teadmata", "x.st_s": "tahke 25 °C juures", "x.st_l": "vedel 25 °C juures", "x.st_g": "gaas 25 °C juures", "x.st_u": "sünteetiline, saadud vaid üksikud aatomid", "x.ptZ": "Järjenumber {z} · aatommass {m}", "x.ptCfg": "Elektronkonfiguratsioon: {c}", "x.ptRadio": "Radioaktiivne või sünteetiline: lahter on suletud ja proovi ei väljastata.", "x.ptTake": "Puuduta proovi, et see lauale võtta.", "x.ptEmpty": "Proov on laual. Sulge uks ja lahter täitub uuesti.", "x.ptBack": "puuduta, et tagasi panna", "x.ptOpen": "puuduta, et avada", "x.ptClose": "puuduta, et sulgeda", "x.ptTooMany": "Laual on juba 8 elemendi proovi: pane mõned enne tagasi.", "x.h.ptable.t": "Elementide kapp (perioodilisustabel)", "x.h.ptable.b": "Igal elemendil on oma lahter, paigutatud nagu perioodilisustabelis. Uksel on järjenumber, sümbol, nimi, aatommass ja elektronkonfiguratsioon.|Puuduta ust, et see avada, ja proovi, et see võtta. Sulge uks ja lahter täitub uuesti. Puuduta proovi laual, et see tagasi panna."}};
  for (const l in V12X) Object.assign(X[l], V12X[l]);
  const V13X = {"en": {"x.pt_all": "Whole table", "x.pt_p13": "Periods 1–3", "x.pt_p45": "Periods 4–5", "x.pt_p67": "Periods 6–7", "x.pt_f": "Lanthanides · actinides", "x.ptL": "◀ Left half", "x.ptR": "Right half ▶", "x.ptPan": "One finger or mouse: turn · pinch or scroll: zoom · two fingers or right mouse button: slide along the wall · tap a door to open it"}, "ru": {"x.pt_all": "Вся таблица", "x.pt_p13": "Периоды 1–3", "x.pt_p45": "Периоды 4–5", "x.pt_p67": "Периоды 6–7", "x.pt_f": "Лантаноиды · актиноиды", "x.ptL": "◀ Левая половина", "x.ptR": "Правая половина ▶", "x.ptPan": "Один палец или мышь: поворот · щипок или колёсико: масштаб · два пальца или правая кнопка мыши: сдвиг вдоль стены · нажмите на дверцу, чтобы открыть"}, "et": {"x.pt_all": "Kogu tabel", "x.pt_p13": "Perioodid 1–3", "x.pt_p45": "Perioodid 4–5", "x.pt_p67": "Perioodid 6–7", "x.pt_f": "Lantanoidid · aktinoidid", "x.ptL": "◀ Vasak pool", "x.ptR": "Parem pool ▶", "x.ptPan": "Üks sõrm või hiir: pööra · näpuliigutus või kerimine: suumi · kaks sõrme või hiire parem nupp: liigu mööda seina · puuduta ust, et see avada"}};
  for (const l in V13X) Object.assign(X[l], V13X[l]);
  const V14X = {"en": {"x.labsBtn": "Labs", "x.labsTitle": "Labs", "x.stepLevel": "1 · Level", "x.stepType": "2 · Type", "x.stepLab": "3 · Lab", "x.labCount": "{n} labs", "x.labReady": "Ready on the 3D bench", "x.labSoon": "In preparation", "x.labBack": "← Back", "x.freeCardSub": "Clear the bench and explore: take anything from the closet, the chemical cabinets and the element cabinet.", "x.reset": "Start over", "x.propTaken": "Now on the bench: carry it, set it down, tap it to put it back. It is ready for the experiments of later rounds.", "x.propTap": "Tap it to take it to the bench.", "x.propTooMany": "The bench already holds 8 items from the closets: put some back first.", "x.h.closet.b": "Eye level holds what is used most; the bottom shelf big and heavy items; the top shelf large but light ones.|Tap any item to take it to the bench; tap it on the bench, or its yellow label, to put it back.", "x.h.cab.b": "{g}|Tap any bottle or jar to take it to the bench; tap it on the bench, or its yellow label, to put it back.", "x.shelfPill": "Tap any item to take it to the bench · tap it there to put it back"}, "ru": {"x.labsBtn": "Работы", "x.labsTitle": "Лабораторные работы", "x.stepLevel": "1 · Уровень", "x.stepType": "2 · Тема", "x.stepLab": "3 · Работа", "x.labCount": "Работ: {n}", "x.labReady": "Готово на 3D-столе", "x.labSoon": "В подготовке", "x.labBack": "← Назад", "x.freeCardSub": "Очистить стол и исследовать: берите что угодно из шкафа с посудой, шкафов реактивов и шкафа элементов.", "x.reset": "Начать заново", "x.propTaken": "Теперь на столе: перенесите, поставьте, нажмите, чтобы вернуть. Будет использоваться в опытах следующих этапов.", "x.propTap": "Нажмите, чтобы взять на стол.", "x.propTooMany": "На столе уже 8 предметов из шкафов: сначала верните часть.", "x.h.closet.b": "На уровне глаз то, что нужно чаще всего; внизу большие и тяжёлые предметы; наверху крупные, но лёгкие.|Нажмите на любой предмет, чтобы взять его на стол; нажмите на него на столе или на жёлтую этикетку, чтобы вернуть.", "x.h.cab.b": "{g}|Нажмите на любую склянку или банку, чтобы взять её на стол; нажмите на неё на столе или на жёлтую этикетку, чтобы вернуть.", "x.shelfPill": "Нажмите на предмет, чтобы взять на стол · нажмите на столе, чтобы вернуть"}, "et": {"x.labsBtn": "Tööd", "x.labsTitle": "Laboritööd", "x.stepLevel": "1 · Tase", "x.stepType": "2 · Teema", "x.stepLab": "3 · Töö", "x.labCount": "Töid: {n}", "x.labReady": "Valmis 3D-laual", "x.labSoon": "Ettevalmistamisel", "x.labBack": "← Tagasi", "x.freeCardSub": "Tühjenda laud ja uuri: võta ükskõik mida nõudekapist, kemikaalikappidest ja elementide kapist.", "x.reset": "Alusta uuesti", "x.propTaken": "Nüüd laual: kanna, aseta maha, puuduta, et tagasi panna. Seda kasutatakse järgmiste etappide katsetes.", "x.propTap": "Puuduta, et see lauale võtta.", "x.propTooMany": "Laual on juba 8 eset kappidest: pane mõned enne tagasi.", "x.h.closet.b": "Silmade kõrgusel on kõige sagedamini vajalik; all suured ja rasked esemed; üleval suured, kuid kerged.|Puuduta ükskõik millist eset, et see lauale võtta; puuduta seda laual või selle kollast silti, et tagasi panna.", "x.h.cab.b": "{g}|Puuduta ükskõik millist pudelit või purki, et see lauale võtta; puuduta seda laual või selle kollast silti, et tagasi panna.", "x.shelfPill": "Puuduta eset, et see lauale võtta · puuduta seda laual, et tagasi panna"}};
  for (const l in V14X) Object.assign(X[l], V14X[l]);
  const V15X = {"en": {"x.thermo": "Digital thermometer {n}", "x.thIn": "Thermometer {n} is in beaker {v}.", "x.h.thermo.t": "Digital thermometer", "x.h.thermo.b": "Probe thermometer, −50…+300 °C, reads to 0.1 °C. Dip the probe into a beaker and wait a few seconds for the reading to settle.|Out of a liquid it shows the room temperature. Rinse the probe before moving it to another solution."}, "ru": {"x.thermo": "Цифровой термометр {n}", "x.thIn": "Термометр {n} в стакане {v}.", "x.h.thermo.t": "Цифровой термометр", "x.h.thermo.b": "Термометр со щупом, −50…+300 °C, точность 0,1 °C. Опустите щуп в стакан и подождите несколько секунд, пока показание установится.|Вне жидкости он показывает температуру воздуха. Ополосните щуп перед переносом в другой раствор."}, "et": {"x.thermo": "Digitaalne termomeeter {n}", "x.thIn": "Termomeeter {n} on keeduklaasis {v}.", "x.h.thermo.t": "Digitaalne termomeeter", "x.h.thermo.b": "Sondiga termomeeter, −50…+300 °C, täpsus 0,1 °C. Kasta sond keeduklaasi ja oota mõni sekund, kuni näit stabiliseerub.|Vedelikust väljas näitab see õhu temperatuuri. Loputa sondi enne teise lahusesse viimist."}};
  for (const l in V15X) Object.assign(X[l], V15X[l]);
  const V16X = {"en": {"x.pHood": "Fume cupboard", "x.hoodSign": "Fume cupboard", "x.hoodSashUp": "Sash: tap to raise", "x.hoodSashDown": "Sash: tap to lower", "x.hoodFanOn": "Extraction fan: tap to switch on", "x.hoodFanOff": "Extraction fan: tap to switch off", "x.hoodFanIsOn": "Fume cupboard fan on: air is drawn in through the sash opening.", "x.hoodFanIsOff": "Fume cupboard fan off.", "x.h.hood.t": "Fume cupboard", "x.h.hood.b": "Work with smelly, toxic or flammable vapours, burning and distillation here. The fan draws air in through the sash and out through the duct; the red streamer shows the airflow.|Switch the fan on before you start, keep the sash as low as you can, and work at least 15 cm behind it. In a later round experiments will run inside.", "x.ptInfo": "tap for information", "x.ptTooMany": "There are already 16 element jars on the bench. Start over clears the bench.", "x.form_oil": "Pieces kept under paraffin oil: the metal reacts with air and water.", "x.form_bottle": "Liquid in a stoppered glass bottle.", "x.form_wire": "Wire coil in a sealed jar.", "x.form_ribbon": "Ribbon coil in a sealed jar.", "x.form_granules": "Granules in a sealed jar.", "x.form_powder": "Powder in a sealed jar.", "x.form_crystals": "Crystals in a sealed jar; they slowly give off violet vapour.", "x.form_lump": "A lump in a sealed jar.", "x.form_gas": "Gas in a sealed glass jar."}, "ru": {"x.pHood": "Вытяжной шкаф", "x.hoodSign": "Вытяжной шкаф", "x.hoodSashUp": "Створка: нажмите, чтобы поднять", "x.hoodSashDown": "Створка: нажмите, чтобы опустить", "x.hoodFanOn": "Вентилятор: нажмите, чтобы включить", "x.hoodFanOff": "Вентилятор: нажмите, чтобы выключить", "x.hoodFanIsOn": "Вентилятор вытяжного шкафа включён: воздух втягивается через проём створки.", "x.hoodFanIsOff": "Вентилятор вытяжного шкафа выключен.", "x.h.hood.t": "Вытяжной шкаф", "x.h.hood.b": "Здесь работают с пахучими, ядовитыми или горючими парами, проводят сжигание и перегонку. Вентилятор втягивает воздух через створку и выводит его через воздуховод; красная ленточка показывает поток.|Включите вентилятор до начала работы, держите створку как можно ниже и работайте не ближе 15 см от неё. На следующих этапах опыты будут проводиться внутри.", "x.ptInfo": "нажмите для информации", "x.ptTooMany": "На столе уже 16 банок с элементами. «Начать заново» очищает стол.", "x.form_oil": "Кусочки хранятся под парафиновым маслом: металл реагирует с воздухом и водой.", "x.form_bottle": "Жидкость в склянке с притёртой пробкой.", "x.form_wire": "Моток проволоки в запаянной банке.", "x.form_ribbon": "Моток ленты в запаянной банке.", "x.form_granules": "Гранулы в запаянной банке.", "x.form_powder": "Порошок в запаянной банке.", "x.form_crystals": "Кристаллы в запаянной банке; понемногу выделяют фиолетовые пары.", "x.form_lump": "Кусок в запаянной банке.", "x.form_gas": "Газ в запаянной стеклянной банке."}, "et": {"x.pHood": "Tõmbekapp", "x.hoodSign": "Tõmbekapp", "x.hoodSashUp": "Klaas: puuduta, et tõsta", "x.hoodSashDown": "Klaas: puuduta, et langetada", "x.hoodFanOn": "Ventilaator: puuduta, et sisse lülitada", "x.hoodFanOff": "Ventilaator: puuduta, et välja lülitada", "x.hoodFanIsOn": "Tõmbekapi ventilaator töötab: õhk tõmmatakse sisse klaasi avause kaudu.", "x.hoodFanIsOff": "Tõmbekapi ventilaator on välja lülitatud.", "x.h.hood.t": "Tõmbekapp", "x.h.hood.b": "Siin töötatakse lõhnavate, mürgiste või tuleohtlike aurudega ning tehakse põletamist ja destilleerimist. Ventilaator tõmbab õhu sisse klaasi alt ja juhib selle torusse; punane lint näitab õhuvoolu.|Lülita ventilaator sisse enne töö algust, hoia klaas võimalikult madalal ja tööta vähemalt 15 cm sellest tagapool. Järgmistes etappides tehakse katsed kapi sees.", "x.ptInfo": "puuduta info nägemiseks", "x.ptTooMany": "Laual on juba 16 elemendipurki. „Alusta uuesti“ tühjendab laua.", "x.form_oil": "Tükid on parafiiniõli all: metall reageerib õhu ja veega.", "x.form_bottle": "Vedelik lihvkorgiga klaaspudelis.", "x.form_wire": "Traadirull suletud purgis.", "x.form_ribbon": "Lindirull suletud purgis.", "x.form_granules": "Graanulid suletud purgis.", "x.form_powder": "Pulber suletud purgis.", "x.form_crystals": "Kristallid suletud purgis; eraldavad aeglaselt violetset auru.", "x.form_lump": "Tükk suletud purgis.", "x.form_gas": "Gaas suletud klaaspurgis."}};
  for (const l in V16X) Object.assign(X[l], V16X[l]);
  X.en['x.ptTake'] = "Tap the jar to take it to the bench."; X.en['x.ptSub'] = "Tap a door to open it, tap the jar to take it. Close the door and it is refilled.";
  X.ru['x.ptTake'] = "Нажмите на банку, чтобы взять её на стол."; X.ru['x.ptSub'] = "Нажмите на дверцу, чтобы открыть, и на банку, чтобы взять. Закройте дверцу — ячейка пополнится.";
  X.et['x.ptTake'] = "Puuduta purki, et see lauale võtta."; X.et['x.ptSub'] = "Puuduta ust, et see avada, ja purki, et see võtta. Sulge uks ja lahter täitub uuesti.";
  const V17X = {"en": {"x.jarSealed": "Sealed jar: gases, mercury and bromine are opened only in the fume cupboard.", "x.jarOpened": "Opened the jar: {n}.", "x.jarClosed": "Closed the jar: {n}.", "x.jarIsOpen": "The jar is open, the lid lies beside it. Tap the jar to close it.", "x.jarIsClosed": "The jar is closed. Tap it to open.", "x.vUp": "Raise the view (hold) · arrow key ↑", "x.vDown": "Lower the view (hold) · arrow key ↓", "x.vLevel": "Eye level", "x.vLevelT": "Look straight ahead, level with the table: read scales and look at the bottom of a jar", "x.h.ptable.b": "Every element has its own compartment, arranged as in the periodic table. Each door shows the atomic number, symbol, name, atomic mass and electron configuration.|Tap a door to open it and tap the jar to take it to the bench. Close the door and the compartment is refilled. On the bench, tap a jar to open or close it."}, "ru": {"x.jarSealed": "Банка запаяна: газы, ртуть и бром открывают только в вытяжном шкафу.", "x.jarOpened": "Банка открыта: {n}.", "x.jarClosed": "Банка закрыта: {n}.", "x.jarIsOpen": "Банка открыта, крышка лежит рядом. Нажмите на банку, чтобы закрыть.", "x.jarIsClosed": "Банка закрыта. Нажмите, чтобы открыть.", "x.vUp": "Поднять вид (удерживайте) · клавиша ↑", "x.vDown": "Опустить вид (удерживайте) · клавиша ↓", "x.vLevel": "На уровне глаз", "x.vLevelT": "Смотреть прямо, на уровне стола: снимать показания шкал и рассматривать дно банки", "x.h.ptable.b": "У каждого элемента своя ячейка, расположенная как в периодической таблице. На дверце — порядковый номер, символ, название, атомная масса и электронная конфигурация.|Нажмите на дверцу, чтобы открыть, и на банку, чтобы взять её на стол. Закройте дверцу — ячейка пополнится. На столе нажмите на банку, чтобы открыть или закрыть её."}, "et": {"x.jarSealed": "Suletud purk: gaase, elavhõbedat ja broomi avatakse ainult tõmbekapis.", "x.jarOpened": "Purk avatud: {n}.", "x.jarClosed": "Purk suletud: {n}.", "x.jarIsOpen": "Purk on lahti, kaas on selle kõrval. Puuduta purki, et see sulgeda.", "x.jarIsClosed": "Purk on suletud. Puuduta, et avada.", "x.vUp": "Tõsta vaadet (hoia all) · nooleklahv ↑", "x.vDown": "Langeta vaadet (hoia all) · nooleklahv ↓", "x.vLevel": "Silmade kõrgusel", "x.vLevelT": "Vaata otse, laua kõrgusel: loe skaalasid ja vaata purgi põhja", "x.h.ptable.b": "Igal elemendil on oma lahter, paigutatud nagu perioodilisustabelis. Uksel on järjenumber, sümbol, nimi, aatommass ja elektronkonfiguratsioon.|Puuduta ust, et see avada, ja purki, et see lauale võtta. Sulge uks ja lahter täitub uuesti. Laual puuduta purki, et see avada või sulgeda."}};
  for (const l in V17X) Object.assign(X[l], V17X[l]);
  const V18X = {"en": {"x.ptRadioSafe": "Radioactive. In a real school lab it would never be handed out; here it is safe to explore.", "x.form_atoms": "Only a few atoms of this element have ever been made, and they decay within seconds or less. The jar holds a symbolic speck.", "x.jarPoured": "{n} poured into beaker {v}.", "x.jarEmpty": "The {n} jar is empty. Start over refills it.", "x.rxWater": "{n} reacts with the water in beaker {v}: hydrogen bubbles, the solution warms up and turns alkaline.", "x.rxAcid": "{n} reacts with the acid in beaker {v}: hydrogen bubbles, the acid is used up.", "x.rxNone": "{n} lies in beaker {v} without reacting.", "x.piecesSink": "Solid pieces from beaker {v} went into the sink. Solids belong in the waste container, not down the drain.", "x.propOnBench": "On the bench. Drag it to move it.", "x.propPutBack": "Put back on the shelf", "x.jarIsOpen": "The jar is open; the lid lies beside it. Carry the jar over a beaker and drag down to tilt and pour. Tap the jar or its lid to close it.", "x.h.rodholder.t": "Rod holder"}, "ru": {"x.ptRadioSafe": "Радиоактивный. В настоящем школьном кабинете его никогда не выдают; здесь его безопасно изучать.", "x.form_atoms": "Этого элемента получено лишь несколько атомов, и они распадаются за секунды или быстрее. В банке — символическая крупинка.", "x.jarPoured": "{n}: высыпано в стакан {v}.", "x.jarEmpty": "Банка ({n}) пуста. «Начать заново» снова её наполнит.", "x.rxWater": "{n} реагирует с водой в стакане {v}: пузырьки водорода, раствор нагревается и становится щелочным.", "x.rxAcid": "{n} реагирует с кислотой в стакане {v}: пузырьки водорода, кислота расходуется.", "x.rxNone": "{n} лежит в стакане {v} и не реагирует.", "x.piecesSink": "Твёрдые кусочки из стакана {v} попали в раковину. Твёрдые отходы выбрасывают в контейнер, а не в слив.", "x.propOnBench": "На столе. Перетащите, чтобы передвинуть.", "x.propPutBack": "Вернуть на полку", "x.jarIsOpen": "Банка открыта, крышка лежит рядом. Перенесите банку к стакану и потяните вниз, чтобы наклонить и высыпать. Нажмите на банку или крышку, чтобы закрыть.", "x.h.rodholder.t": "Подставка для палочки"}, "et": {"x.ptRadioSafe": "Radioaktiivne. Päris koolilaboris seda kunagi välja ei anta; siin on seda ohutu uurida.", "x.form_atoms": "Sellest elemendist on saadud vaid mõni aatom ja need lagunevad sekunditega või kiiremini. Purgis on sümboolne tükike.", "x.jarPoured": "{n} kallati keeduklaasi {v}.", "x.jarEmpty": "Purk ({n}) on tühi. „Alusta uuesti“ täidab selle.", "x.rxWater": "{n} reageerib veega keeduklaasis {v}: vesinikumullid, lahus soojeneb ja muutub aluseliseks.", "x.rxAcid": "{n} reageerib happega keeduklaasis {v}: vesinikumullid, hape kulub.", "x.rxNone": "{n} on keeduklaasis {v} ega reageeri.", "x.piecesSink": "Tahked tükid keeduklaasist {v} läksid valamusse. Tahked jäätmed käivad jäätmekonteinerisse, mitte äravoolu.", "x.propOnBench": "Laual. Lohista, et seda liigutada.", "x.propPutBack": "Pane riiulile tagasi", "x.jarIsOpen": "Purk on lahti, kaas on kõrval. Vii purk keeduklaasi kohale ja lohista alla, et kallutada ja välja kallata. Puuduta purki või kaant, et sulgeda.", "x.h.rodholder.t": "Pulgahoidja"}};
  for (const l in V18X) Object.assign(X[l], V18X[l]);
  const V19X = {"en": {"x.warmRx": "The beaker gets warmer: the reaction releases heat (now {t} °C)."}, "ru": {"x.warmRx": "Стакан нагревается: реакция выделяет тепло (сейчас {t} °C)."}, "et": {"x.warmRx": "Keeduklaas soojeneb: reaktsioon eraldab soojust (praegu {t} °C)."}};
  for (const l in V19X) Object.assign(X[l], V19X[l]);
  const V20X = {"en": {"x.nacl": "Sodium chloride 0.1 M", "x.na2so4": "Sodium sulfate 0.1 M", "x.cuso4": "Copper(II) sulfate 0.1 M", "x.agno3": "Silver nitrate 0.1 M", "x.bacl2": "Barium chloride 0.1 M", "x.unknown": "Unknown solution", "x.labStart": "Lab started. Put on goggles first; the bottles and reagents are on the bench.", "x.lab.ind1": "Put on goggles (button above the bench).|Pour a little from bottle A into a clean beaker; do the same with B and C.|Add 2–3 drops of an indicator to each beaker and compare the colours.|Choose acid, alkali or neutral for each bottle below and press Check.", "x.lab.ind2": "Put on goggles and gloves.|Pour a little of each bottle into a clean beaker and test it with universal indicator or the pH meter.|Two bottles are alkaline: add hydrochloric acid to each; a carbonate fizzes.|Two bottles are acidic: the strong acid has a much lower pH than the ammonium salt.|Choose a formula for each bottle and press Check.", "x.lab.ind3": "Put on goggles and gloves.|Measure the pH of a sample from each bottle with the pH meter (rinse the electrode between samples).|Pair them: strong and weak acid, strong and weak base, two salts that hydrolyse.|For 0.1 M acetic acid, Kₐ ≈ [H⁺]²/0.1; pKₐ = −log Kₐ.|Enter the formulas and pKₐ and press Check.", "x.lab.pre1": "Put on goggles.|Decide which two solutions contain the ions for each precipitate.|Pour a little of the first solution into a clean beaker and add the second (drops from the dropper bottles).|Make blue Cu(OH)₂, white AgCl and white BaSO₄, each in its own beaker.", "x.lab.pre2": "Put on goggles.|Pour a little of each bottle into a clean beaker and add hydrochloric acid: note any gas.|Test fresh samples with barium chloride; check whether the precipitate dissolves in acid.|Test fresh samples with silver nitrate.|Choose a formula for each bottle and press Check.", "x.lab.pre3": "Put on goggles and gloves.|Look at the colours of the solutions in the bottles.|Test a sample of each with sodium hydroxide and note the colour of the precipitate.|Use barium chloride, hydrochloric acid and sodium sulfate for the anions and for Pb²⁺/Ag⁺; mix unknowns with each other — iodide gives coloured precipitates with Pb²⁺ and Ag⁺.|Choose a formula for each bottle and press Check.", "x.lab.ind1.done": "Correct: every bottle is identified.", "x.lab.ind2.done": "Correct: all five solutions are identified.", "x.lab.ind3.done": "Correct: all six solutions and the pKₐ are right.", "x.lab.pre1.done": "All three precipitates are made, each in its own beaker.", "x.lab.pre2.done": "Correct: every anion is identified.", "x.lab.pre3.done": "Correct: all six bottles are identified.", "x.ansTitle": "Your answer", "x.ans_acid": "acid", "x.ans_alkali": "alkali", "x.ans_neutral": "neutral (water)", "x.ansPka": "pKₐ of acetic acid", "x.ansCheck": "Check", "x.ansWrong": "Not yet: {n} answer(s) are wrong. Test again and change them.", "x.ansPkaOff": "The identities are right, but the pKₐ is off. Measure the pH of the weak acid again.", "x.bottleL": "Bottle {l}", "x.open": "Open", "x.toHood": "Move to the fume cupboard", "x.toBench": "Move to the bench", "x.movedHood": "{n} moved into the fume cupboard.", "x.movedBench": "{n} moved to the bench.", "x.propOpen": "Open. Carry it over a beaker and drag down to tilt and pour.", "x.propClosed": "Closed. Open it to pour.", "x.propInert": "In this version it behaves like water when poured.", "x.propEmptyNow": "Empty.", "x.rxCO2": "{n} fizzes in the acid in beaker {v}: carbon dioxide.", "x.dissolves": "{n} dissolves in beaker {v}.", "x.lampLitMove": "Put the cap on the lamp before you move it.", "x.lampLitBack": "Put out the flame (cap the lamp) before you put it away.", "x.goggles": "Goggles", "x.gogglesT": "Put on or take off safety goggles", "x.gloves": "Gloves", "x.glovesT": "Put on or take off protective gloves", "x.gogglesOn": "Goggles on.", "x.gogglesOff": "Goggles off.", "x.glovesOn": "Gloves on.", "x.glovesOff": "Gloves off.", "x.noGoggles": "Working with chemicals without goggles. Put them on first.", "x.noGloves": "Corrosive solution handled without gloves.", "x.noGogglesFlame": "Lighting a flame without goggles.", "x.lightIt": "Light with a match", "x.needMatches": "You need matches next to the lamp: take a box from the glassware closet (eye-level shelf).", "x.lampLit": "The spirit lamp is lit: a small, almost colourless flame with a blue core.", "x.fl.Li": "{n} colours the flame crimson red.", "x.fl.Na": "{n} colours the flame bright yellow-orange.", "x.fl.K": "{n} colours the flame lilac.", "x.fl.Rb": "{n} colours the flame red-violet.", "x.fl.Cs": "{n} colours the flame blue-violet.", "x.fl.Ca": "{n} colours the flame orange-red.", "x.fl.Sr": "{n} colours the flame crimson.", "x.fl.Ba": "{n} colours the flame apple green.", "x.fl.Cu": "{n} colours the flame blue-green.", "x.fl.B": "{n} colours the flame bright green.", "x.fl.Mg": "{n} burns with a dazzling white light and leaves white ash (MgO). Do not look straight at it.", "x.fl.S": "{n} melts and burns with a small blue flame; choking sulfur dioxide forms.", "x.fl.P": "{n} burns with a bright flame and thick white smoke (P₄O₁₀).", "x.fl.C": "{n} glows red and slowly burns away to carbon dioxide.", "x.fl.Fe": "{n} throws bright sparks: the hot iron burns in air.", "x.fl.Zn": "{n} burns with a bluish-green flame and white smoke (ZnO).", "x.fl.col": "{n} colours the flame.", "x.fl.none": "{n} shows no visible change in a spirit-lamp flame.", "x.needHood": "{n} gives toxic fumes when heated: do it inside the fume cupboard with the fan on.", "x.manApp": "In this lab", "x.manReal": "In a real lab", "x.man.beaker.t": "Beaker", "x.man.beaker.app": "Drag it to move. Over another beaker or the sink, drag down to tilt and pour.", "x.man.beaker.real": "Not for accurate volumes (±5 %). Pour with the spout over the receiver; never heat a closed or cracked beaker.", "x.man.tubes.t": "Test tubes", "x.man.tubes.app": "For now they can be carried and placed.", "x.man.tubes.real": "Fill at most one third. Heat with a holder, mouth pointing away from everyone.", "x.man.flask.t": "Flasks", "x.man.flask.app": "For now they can be carried and placed.", "x.man.flask.real": "Conical flasks for swirling and titration; round-bottom for heating and distillation, always clamped; volumetric for exact volumes to the mark.", "x.man.dish.t": "Dishes and crucibles", "x.man.dish.app": "For now they can be carried and placed.", "x.man.dish.real": "Evaporate in a dish over a small flame; heat crucibles on a pipe-clay triangle and move them only with tongs.", "x.man.cylinder.t": "Measuring cylinder", "x.man.cylinder.app": "For now it can be carried and placed.", "x.man.cylinder.real": "Read the bottom of the meniscus at eye level. Accuracy about ±1 %.", "x.man.pipette.t": "Pipettes", "x.man.pipette.app": "Dip the tip into a liquid and drag up to draw; over a beaker drag down to deliver. The magnifier shows the scale.", "x.man.pipette.real": "Never pipette by mouth: use a filler. Read at eye level; let a volumetric pipette drain, don't blow out.", "x.man.burette.t": "Burette", "x.man.burette.app": "For now it can be carried and placed; titration comes in a later round.", "x.man.burette.real": "Rinse with the titrant, fill above zero, run out air from the tip, read to 0.05 mL at eye level.", "x.man.funnel.t": "Funnels and filtration", "x.man.funnel.app": "For now they can be carried and placed.", "x.man.funnel.real": "Fold the filter paper into a cone, wet it, and pour down a glass rod. Separating funnel: vent often, open the stopper before draining.", "x.man.lamp.t": "Spirit lamp", "x.man.lamp.app": "Tap the lamp: Open takes the cap off, Light with a match lights it (a box of matches must be next to it). Tap Close to put the cap on: the flame goes out.", "x.man.lamp.real": "Never light one lamp from another and never blow it out — cap it. Fill only when cold and out, two-thirds full.", "x.man.bunsen.t": "Bunsen burner", "x.man.bunsen.app": "For now it can be carried and placed.", "x.man.bunsen.real": "Close the air hole, light the match, then open the gas. Open the air hole for the hot blue flame; leave it yellow when not in use.", "x.man.heatstand.t": "Stands, tripods and heaters", "x.man.heatstand.app": "For now they can be carried and placed.", "x.man.heatstand.real": "Clamp glassware at the neck. A tripod with gauze spreads the flame under beakers. Hot plates stay hot long after switching off.", "x.man.tongs.t": "Tongs and holders", "x.man.tongs.app": "For now they can be carried and placed.", "x.man.tongs.real": "Hold hot crucibles and dishes only with tongs; hold a test tube near its top with a holder.", "x.man.thermo.t": "Glass thermometer", "x.man.thermo.app": "For now it can be carried and placed; the digital thermometers measure.", "x.man.thermo.real": "Keep the bulb in the liquid, not touching the glass; read at eye level. Never stir with it.", "x.man.digthermo.t": "Digital thermometer", "x.man.digthermo.app": "Drag it into a beaker: the probe dips in and the display settles in a few seconds.", "x.man.digthermo.real": "Rinse and dry the probe between solutions; wait for a steady reading.", "x.man.distill.t": "Distillation parts", "x.man.distill.app": "For now they can be carried and placed.", "x.man.distill.real": "Water enters the condenser at the bottom and leaves at the top. Never heat a closed system; add boiling chips.", "x.man.gas.t": "Gas apparatus", "x.man.gas.app": "For now it can be carried and placed.", "x.man.gas.real": "Collect gases over water or by displacement; test hydrogen with a lit splint, oxygen with a glowing one.", "x.man.splints.t": "Wooden splints", "x.man.splints.app": "For now they can be carried and placed.", "x.man.splints.real": "A lit splint 'pops' with hydrogen; a glowing splint relights in oxygen; carbon dioxide puts it out.", "x.man.matches.t": "Matches", "x.man.matches.app": "Keep the box next to a spirit lamp, then tap the lamp and choose Light with a match.", "x.man.matches.real": "Strike away from yourself, keep the box closed, and put used matches in a dish — never in the bin while hot.", "x.man.phpaper.t": "Indicator paper", "x.man.phpaper.app": "For now it can be carried and placed; use universal indicator or the pH meter.", "x.man.phpaper.real": "Touch a drop to the paper with a glass rod; compare the colour with the chart within a few seconds.", "x.man.spectro.t": "Spectrometer / colorimeter", "x.man.spectro.app": "For now it can be carried and placed; measurements come in a later round.", "x.man.spectro.real": "Zero with a blank cuvette, hold cuvettes by the frosted sides, wipe the clear sides, choose the wavelength of maximum absorption.", "x.man.instrument.t": "Measuring instrument", "x.man.instrument.app": "For now it can be carried and placed.", "x.man.instrument.real": "Calibrate before use and rinse probes with distilled water.", "x.man.other.t": "Lab equipment", "x.man.other.app": "Drag it to move it; tap it for information or to put it back.", "x.man.other.real": "Use each piece only for its purpose and return it clean.", "x.man.element.t": "Element jar", "x.man.element.app": "Tap the jar to take the lid off; carry it over a beaker and drag down to pour. Hold an open jar at a lit spirit lamp to burn a little or see a flame colour.", "x.man.element.real": "Alkali metals are cut small under oil and handled with tongs; toxic or radioactive elements are never handed out in school.", "x.man.chemical.t": "Chemical bottle or jar", "x.man.chemical.app": "Tap it to open; carry it over a beaker and drag down to tilt and pour. Close it when done.", "x.man.chemical.real": "Read the label twice, hold the bottle label-up, put the stopper upside down on the bench, never return reagent to the bottle.", "x.man.dropper.t": "Dropper bottle", "x.man.dropper.app": "Drag the dropper over a beaker; tap the bulb to release one drop.", "x.man.dropper.real": "Keep the tip above the liquid so the dropper is not contaminated.", "x.man.rod.t": "Glass rod", "x.man.rod.app": "Drag it into a beaker and move it to stir. It stands in its holder, which you can move too.", "x.man.rod.real": "Stir gently without touching the walls; rinse before using it in another solution.", "x.man.spatula.t": "Spatula", "x.man.spatula.app": "Hold it over the salt jar to fill it, then over a beaker to tip the salt in.", "x.man.spatula.real": "Use a clean, dry spatula for each solid; never return excess to the stock jar.", "x.man.hood.t": "Fume cupboard", "x.man.hood.app": "Tap the switch for the fan and the glass front to raise or lower it. Move items in with 'Move to the fume cupboard' (tap an item).", "x.man.hood.real": "Switch on the fan before you start, work at least 15 cm inside, keep the sash low, never put your head inside.", "x.man.goggles.t": "Safety goggles", "x.man.goggles.app": "The Goggles button puts them on; the view gets a blue frame. Labs log a mistake if you work without them.", "x.man.goggles.real": "Wear them from the first bottle to the last rinse, also over glasses.", "x.man.gloves.t": "Protective gloves", "x.man.gloves.app": "The Gloves button puts them on; a glove icon appears.", "x.man.gloves.real": "Nitrile gloves for acids, alkalis and toxic salts. Take them off before touching your phone, door handles or your face; never near a flame with loose gloves."}, "ru": {"x.nacl": "Хлорид натрия 0,1 М", "x.na2so4": "Сульфат натрия 0,1 М", "x.cuso4": "Сульфат меди(II) 0,1 М", "x.agno3": "Нитрат серебра 0,1 М", "x.bacl2": "Хлорид бария 0,1 М", "x.unknown": "Неизвестный раствор", "x.labStart": "Работа начата. Сначала наденьте очки; склянки и реактивы на столе.", "x.lab.ind1": "Наденьте очки (кнопка над столом).|Налейте немного из склянки A в чистый стакан; так же с B и C.|Добавьте в каждый стакан 2–3 капли индикатора и сравните цвета.|Выберите ниже для каждой склянки: кислота, щёлочь или нейтральный раствор, и нажмите «Проверить».", "x.lab.ind2": "Наденьте очки и перчатки.|Налейте немного из каждой склянки в чистый стакан и проверьте универсальным индикатором или pH-метром.|Две склянки щелочные: добавьте к каждой соляной кислоты; карбонат вскипает.|Две склянки кислые: у сильной кислоты pH намного ниже, чем у соли аммония.|Выберите формулу для каждой склянки и нажмите «Проверить».", "x.lab.ind3": "Наденьте очки и перчатки.|Измерьте pH пробы из каждой склянки pH-метром (ополаскивайте электрод между пробами).|Составьте пары: сильная и слабая кислота, сильное и слабое основание, две гидролизующиеся соли.|Для 0,1 М уксусной кислоты Kₐ ≈ [H⁺]²/0,1; pKₐ = −lg Kₐ.|Введите формулы и pKₐ и нажмите «Проверить».", "x.lab.pre1": "Наденьте очки.|Решите, в каких двух растворах есть ионы для каждого осадка.|Налейте немного первого раствора в чистый стакан и добавьте второй (капли из капельниц).|Получите голубой Cu(OH)₂, белый AgCl и белый BaSO₄, каждый в своём стакане.", "x.lab.pre2": "Наденьте очки.|Налейте немного из каждой склянки в чистый стакан и добавьте соляной кислоты: отметьте газ.|Проверьте свежие пробы хлоридом бария; растворяется ли осадок в кислоте?|Проверьте свежие пробы нитратом серебра.|Выберите формулу для каждой склянки и нажмите «Проверить».", "x.lab.pre3": "Наденьте очки и перчатки.|Посмотрите на цвета растворов в склянках.|Проверьте пробу каждого раствора гидроксидом натрия и отметьте цвет осадка.|Хлорид бария, соляная кислота и сульфат натрия помогут с анионами и Pb²⁺/Ag⁺; смешивайте неизвестные между собой — иодид даёт цветные осадки с Pb²⁺ и Ag⁺.|Выберите формулу для каждой склянки и нажмите «Проверить».", "x.lab.ind1.done": "Верно: все склянки определены.", "x.lab.ind2.done": "Верно: все пять растворов определены.", "x.lab.ind3.done": "Верно: все шесть растворов и pKₐ определены.", "x.lab.pre1.done": "Все три осадка получены, каждый в своём стакане.", "x.lab.pre2.done": "Верно: все анионы определены.", "x.lab.pre3.done": "Верно: все шесть склянок определены.", "x.ansTitle": "Ваш ответ", "x.ans_acid": "кислота", "x.ans_alkali": "щёлочь", "x.ans_neutral": "нейтральный (вода)", "x.ansPka": "pKₐ уксусной кислоты", "x.ansCheck": "Проверить", "x.ansWrong": "Пока нет: неверных ответов — {n}. Проверьте ещё раз и исправьте.", "x.ansPkaOff": "Вещества определены верно, но pKₐ неточен. Измерьте pH слабой кислоты ещё раз.", "x.bottleL": "Склянка {l}", "x.open": "Открыть", "x.toHood": "Перенести в вытяжной шкаф", "x.toBench": "Перенести на стол", "x.movedHood": "{n}: перенесено в вытяжной шкаф.", "x.movedBench": "{n}: перенесено на стол.", "x.propOpen": "Открыто. Перенесите к стакану и потяните вниз, чтобы наклонить и налить.", "x.propClosed": "Закрыто. Откройте, чтобы налить.", "x.propInert": "В этой версии при выливании ведёт себя как вода.", "x.propEmptyNow": "Пусто.", "x.rxCO2": "{n} вскипает в кислоте в стакане {v}: углекислый газ.", "x.dissolves": "{n} растворяется в стакане {v}.", "x.lampLitMove": "Сначала наденьте колпачок на спиртовку.", "x.lampLitBack": "Сначала погасите пламя колпачком.", "x.goggles": "Очки", "x.gogglesT": "Надеть или снять защитные очки", "x.gloves": "Перчатки", "x.glovesT": "Надеть или снять защитные перчатки", "x.gogglesOn": "Очки надеты.", "x.gogglesOff": "Очки сняты.", "x.glovesOn": "Перчатки надеты.", "x.glovesOff": "Перчатки сняты.", "x.noGoggles": "Работа с реактивами без очков. Сначала наденьте их.", "x.noGloves": "Едкий раствор взят без перчаток.", "x.noGogglesFlame": "Огонь зажжён без очков.", "x.lightIt": "Зажечь спичкой", "x.needMatches": "Рядом со спиртовкой нужны спички: возьмите коробок в шкафу с посудой (полка на уровне глаз).", "x.lampLit": "Спиртовка горит: маленькое почти бесцветное пламя с синим ядром.", "x.fl.Li": "{n} окрашивает пламя в карминово-красный цвет.", "x.fl.Na": "{n} окрашивает пламя в ярко-жёлтый цвет.", "x.fl.K": "{n} окрашивает пламя в фиолетовый цвет.", "x.fl.Rb": "{n} окрашивает пламя в красно-фиолетовый цвет.", "x.fl.Cs": "{n} окрашивает пламя в сине-фиолетовый цвет.", "x.fl.Ca": "{n} окрашивает пламя в оранжево-красный цвет.", "x.fl.Sr": "{n} окрашивает пламя в малиновый цвет.", "x.fl.Ba": "{n} окрашивает пламя в жёлто-зелёный цвет.", "x.fl.Cu": "{n} окрашивает пламя в сине-зелёный цвет.", "x.fl.B": "{n} окрашивает пламя в ярко-зелёный цвет.", "x.fl.Mg": "{n} горит ослепительно белым светом и оставляет белый пепел (MgO). Не смотрите прямо на пламя.", "x.fl.S": "{n} плавится и горит маленьким синим пламенем; образуется удушливый сернистый газ.", "x.fl.P": "{n} горит ярким пламенем с густым белым дымом (P₄O₁₀).", "x.fl.C": "{n} раскаляется докрасна и медленно сгорает до углекислого газа.", "x.fl.Fe": "{n} разбрасывает яркие искры: раскалённое железо горит на воздухе.", "x.fl.Zn": "{n} горит голубовато-зелёным пламенем с белым дымом (ZnO).", "x.fl.col": "{n} окрашивает пламя.", "x.fl.none": "{n} в пламени спиртовки заметно не изменяется.", "x.needHood": "{n} при нагревании даёт ядовитые пары: работайте в вытяжном шкафу с включённым вентилятором.", "x.manApp": "В этой лаборатории", "x.manReal": "В настоящей лаборатории", "x.man.beaker.t": "Химический стакан", "x.man.beaker.app": "Перетаскивайте, чтобы передвинуть. Над другим стаканом или раковиной потяните вниз, чтобы наклонить и налить.", "x.man.beaker.real": "Не для точных объёмов (±5 %). Лейте через носик; не нагревайте закрытый или треснувший стакан.", "x.man.tubes.t": "Пробирки", "x.man.tubes.app": "Пока их можно переносить и ставить.", "x.man.tubes.real": "Наполняйте не больше чем на треть. Нагревайте в держателе, отверстием от людей.", "x.man.flask.t": "Колбы", "x.man.flask.app": "Пока их можно переносить и ставить.", "x.man.flask.real": "Коническая — для перемешивания и титрования; круглодонная — для нагревания и перегонки, всегда закреплённая; мерная — для точного объёма до метки.", "x.man.dish.t": "Чашки и тигли", "x.man.dish.app": "Пока их можно переносить и ставить.", "x.man.dish.real": "Выпаривайте в чашке на слабом огне; тигли нагревайте на фарфоровом треугольнике и переносите только щипцами.", "x.man.cylinder.t": "Мерный цилиндр", "x.man.cylinder.app": "Пока его можно переносить и ставить.", "x.man.cylinder.real": "Отсчёт по нижнему краю мениска на уровне глаз. Точность около ±1 %.", "x.man.pipette.t": "Пипетки", "x.man.pipette.app": "Опустите кончик в жидкость и потяните вверх, чтобы набрать; над стаканом потяните вниз, чтобы вылить. Лупа показывает шкалу.", "x.man.pipette.real": "Никогда не набирайте ртом: пользуйтесь грушей. Отсчёт на уровне глаз; не выдувайте остаток из мерной пипетки.", "x.man.burette.t": "Бюретка", "x.man.burette.app": "Пока её можно переносить и ставить; титрование появится позже.", "x.man.burette.real": "Ополосните титрантом, заполните выше нуля, удалите воздух из носика, отсчитывайте до 0,05 мл на уровне глаз.", "x.man.funnel.t": "Воронки и фильтрование", "x.man.funnel.app": "Пока их можно переносить и ставить.", "x.man.funnel.real": "Сложите фильтр конусом, смочите и лейте по стеклянной палочке. Делительная воронка: чаще выпускайте газ, открывайте пробку перед сливом.", "x.man.lamp.t": "Спиртовка", "x.man.lamp.app": "Нажмите на спиртовку: «Открыть» снимает колпачок, «Зажечь спичкой» зажигает её (рядом должны быть спички). «Закрыть» надевает колпачок — пламя гаснет.", "x.man.lamp.real": "Никогда не зажигайте от другой спиртовки и не задувайте — гасите колпачком. Заправляйте только холодную и погашенную, на две трети.", "x.man.bunsen.t": "Газовая горелка", "x.man.bunsen.app": "Пока её можно переносить и ставить.", "x.man.bunsen.real": "Закройте воздушное отверстие, зажгите спичку, затем откройте газ. Откройте воздух для горячего синего пламени; в паузах оставляйте жёлтое.", "x.man.heatstand.t": "Штативы и нагреватели", "x.man.heatstand.app": "Пока их можно переносить и ставить.", "x.man.heatstand.real": "Закрепляйте посуду за горлышко. Треножник с сеткой распределяет пламя под стаканом. Плитка долго остаётся горячей после выключения.", "x.man.tongs.t": "Щипцы и держатели", "x.man.tongs.app": "Пока их можно переносить и ставить.", "x.man.tongs.real": "Горячие тигли и чашки берите только щипцами; пробирку держите держателем у верхнего края.", "x.man.thermo.t": "Стеклянный термометр", "x.man.thermo.app": "Пока его можно переносить и ставить; измеряют цифровые термометры.", "x.man.thermo.real": "Шарик в жидкости, не касаясь стекла; отсчёт на уровне глаз. Никогда не перемешивайте им.", "x.man.digthermo.t": "Цифровой термометр", "x.man.digthermo.app": "Перетащите его в стакан: щуп погрузится, показание установится за несколько секунд.", "x.man.digthermo.real": "Ополаскивайте и вытирайте щуп между растворами; дождитесь устойчивого показания.", "x.man.distill.t": "Детали для перегонки", "x.man.distill.app": "Пока их можно переносить и ставить.", "x.man.distill.real": "Вода входит в холодильник снизу и выходит сверху. Никогда не нагревайте закрытую систему; добавьте кипелки.", "x.man.gas.t": "Приборы для газов", "x.man.gas.app": "Пока их можно переносить и ставить.", "x.man.gas.real": "Собирайте газы над водой или вытеснением воздуха; водород проверяйте горящей лучинкой, кислород — тлеющей.", "x.man.splints.t": "Лучинки", "x.man.splints.app": "Пока их можно переносить и ставить.", "x.man.splints.real": "Горящая лучинка «хлопает» в водороде; тлеющая вспыхивает в кислороде; углекислый газ её гасит.", "x.man.matches.t": "Спички", "x.man.matches.app": "Поставьте коробок рядом со спиртовкой, нажмите на спиртовку и выберите «Зажечь спичкой».", "x.man.matches.real": "Чиркайте от себя, держите коробок закрытым, использованные спички кладите в чашку — не в мусор, пока горячие.", "x.man.phpaper.t": "Индикаторная бумага", "x.man.phpaper.app": "Пока её можно переносить и ставить; пользуйтесь универсальным индикатором или pH-метром.", "x.man.phpaper.real": "Нанесите каплю стеклянной палочкой; сравните цвет со шкалой в первые секунды.", "x.man.spectro.t": "Спектрофотометр / колориметр", "x.man.spectro.app": "Пока его можно переносить и ставить; измерения появятся позже.", "x.man.spectro.real": "Обнулите по холостой кювете, держите кюветы за матовые стенки, протирайте прозрачные, выберите длину волны максимального поглощения.", "x.man.instrument.t": "Измерительный прибор", "x.man.instrument.app": "Пока его можно переносить и ставить.", "x.man.instrument.real": "Калибруйте перед работой и ополаскивайте датчики дистиллированной водой.", "x.man.other.t": "Лабораторное оборудование", "x.man.other.app": "Перетаскивайте, чтобы передвинуть; нажмите для информации или чтобы вернуть на место.", "x.man.other.real": "Используйте каждый предмет по назначению и возвращайте чистым.", "x.man.element.t": "Банка с элементом", "x.man.element.app": "Нажмите на банку, чтобы снять крышку; перенесите к стакану и потяните вниз, чтобы высыпать. Поднесите открытую банку к горящей спиртовке, чтобы сжечь немного или увидеть окраску пламени.", "x.man.element.real": "Щелочные металлы режут мелко под маслом и берут пинцетом; ядовитые и радиоактивные элементы в школе не выдают.", "x.man.chemical.t": "Склянка или банка с реактивом", "x.man.chemical.app": "Нажмите, чтобы открыть; перенесите к стакану и потяните вниз, чтобы наклонить и налить. Закройте после работы.", "x.man.chemical.real": "Читайте этикетку дважды, держите склянку этикеткой вверх, кладите пробку на стол перевёрнутой, никогда не возвращайте реактив в склянку.", "x.man.dropper.t": "Капельница", "x.man.dropper.app": "Перенесите пипетку к стакану; нажмите на грушу, чтобы выпустить каплю.", "x.man.dropper.real": "Держите кончик над жидкостью, чтобы не загрязнить пипетку.", "x.man.rod.t": "Стеклянная палочка", "x.man.rod.app": "Перетащите её в стакан и двигайте, чтобы перемешать. Она стоит в подставке, которую тоже можно передвинуть.", "x.man.rod.real": "Перемешивайте осторожно, не касаясь стенок; ополосните перед другим раствором.", "x.man.spatula.t": "Шпатель", "x.man.spatula.app": "Подержите его над банкой с солью, чтобы набрать, затем над стаканом, чтобы высыпать.", "x.man.spatula.real": "Для каждого вещества — чистый сухой шпатель; излишки не возвращайте в банку.", "x.man.hood.t": "Вытяжной шкаф", "x.man.hood.app": "Нажмите на выключатель вентилятора и на стекло, чтобы поднять или опустить его. Переносите предметы кнопкой «Перенести в вытяжной шкаф» (нажмите на предмет).", "x.man.hood.real": "Включите вентилятор до начала работы, работайте не ближе 15 см от края, держите стекло низко, не засовывайте голову внутрь.", "x.man.goggles.t": "Защитные очки", "x.man.goggles.app": "Кнопка «Очки» надевает их; вид получает синюю рамку. В работах без очков записывается ошибка.", "x.man.goggles.real": "Носите от первой склянки до последнего ополаскивания, в том числе поверх своих очков.", "x.man.gloves.t": "Защитные перчатки", "x.man.gloves.app": "Кнопка «Перчатки» надевает их; появляется значок перчатки.", "x.man.gloves.real": "Нитриловые перчатки для кислот, щелочей и ядовитых солей. Снимайте их, прежде чем трогать телефон, ручки дверей или лицо; не подходите в них близко к огню."}, "et": {"x.nacl": "Naatriumkloriid 0,1 M", "x.na2so4": "Naatriumsulfaat 0,1 M", "x.cuso4": "Vask(II)sulfaat 0,1 M", "x.agno3": "Hõbenitraat 0,1 M", "x.bacl2": "Baariumkloriid 0,1 M", "x.unknown": "Tundmatu lahus", "x.labStart": "Töö algas. Pane kõigepealt prillid ette; pudelid ja reaktiivid on laual.", "x.lab.ind1": "Pane prillid ette (nupp laua kohal).|Vala veidi pudelist A puhtasse keeduklaasi; samamoodi B ja C.|Lisa igasse keeduklaasi 2–3 tilka indikaatorit ja võrdle värve.|Vali iga pudeli jaoks: hape, leelis või neutraalne, ja vajuta „Kontrolli“.", "x.lab.ind2": "Pane prillid ja kindad ette.|Vala igast pudelist veidi puhtasse keeduklaasi ja kontrolli universaalindikaatori või pH-meetriga.|Kaks pudelit on aluselised: lisa kummalegi vesinikkloriidhapet; karbonaat kihiseb.|Kaks pudelit on happelised: tugeva happe pH on palju madalam kui ammooniumisoola oma.|Vali iga pudeli valem ja vajuta „Kontrolli“.", "x.lab.ind3": "Pane prillid ja kindad ette.|Mõõda iga pudeli proovi pH pH-meetriga (loputa elektroodi proovide vahel).|Moodusta paarid: tugev ja nõrk hape, tugev ja nõrk alus, kaks hüdrolüüsuvat soola.|0,1 M äädikhappe jaoks Kₐ ≈ [H⁺]²/0,1; pKₐ = −log Kₐ.|Sisesta valemid ja pKₐ ning vajuta „Kontrolli“.", "x.lab.pre1": "Pane prillid ette.|Otsusta, millises kahes lahuses on iga sademe jaoks vajalikud ioonid.|Vala veidi esimest lahust puhtasse keeduklaasi ja lisa teist (tilgad tilgutipudelist).|Valmista sinine Cu(OH)₂, valge AgCl ja valge BaSO₄, igaüks oma keeduklaasis.", "x.lab.pre2": "Pane prillid ette.|Vala igast pudelist veidi puhtasse keeduklaasi ja lisa vesinikkloriidhapet: pane tähele gaasi.|Kontrolli värskeid proove baariumkloriidiga; kas sade lahustub happes?|Kontrolli värskeid proove hõbenitraadiga.|Vali iga pudeli valem ja vajuta „Kontrolli“.", "x.lab.pre3": "Pane prillid ja kindad ette.|Vaata pudelites olevate lahuste värve.|Kontrolli iga lahuse proovi naatriumhüdroksiidiga ja pane tähele sademe värvi.|Baariumkloriid, vesinikkloriidhape ja naatriumsulfaat aitavad anioonide ning Pb²⁺/Ag⁺ puhul; sega tundmatuid omavahel — jodiid annab Pb²⁺ ja Ag⁺-ga värvilise sademe.|Vali iga pudeli valem ja vajuta „Kontrolli“.", "x.lab.ind1.done": "Õige: kõik pudelid on tuvastatud.", "x.lab.ind2.done": "Õige: kõik viis lahust on tuvastatud.", "x.lab.ind3.done": "Õige: kõik kuus lahust ja pKₐ on õiged.", "x.lab.pre1.done": "Kõik kolm sadet on valmis, igaüks oma keeduklaasis.", "x.lab.pre2.done": "Õige: kõik anioonid on tuvastatud.", "x.lab.pre3.done": "Õige: kõik kuus pudelit on tuvastatud.", "x.ansTitle": "Sinu vastus", "x.ans_acid": "hape", "x.ans_alkali": "leelis", "x.ans_neutral": "neutraalne (vesi)", "x.ansPka": "Äädikhappe pKₐ", "x.ansCheck": "Kontrolli", "x.ansWrong": "Veel mitte: vale vastuseid on {n}. Kontrolli uuesti ja paranda.", "x.ansPkaOff": "Ained on õigesti tuvastatud, kuid pKₐ on ebatäpne. Mõõda nõrga happe pH uuesti.", "x.bottleL": "Pudel {l}", "x.open": "Ava", "x.toHood": "Vii tõmbekappi", "x.toBench": "Vii lauale", "x.movedHood": "{n} viidi tõmbekappi.", "x.movedBench": "{n} viidi lauale.", "x.propOpen": "Avatud. Vii keeduklaasi kohale ja lohista alla, et kallutada ja valada.", "x.propClosed": "Suletud. Ava, et valada.", "x.propInert": "Selles versioonis käitub valamisel nagu vesi.", "x.propEmptyNow": "Tühi.", "x.rxCO2": "{n} kihiseb happes keeduklaasis {v}: süsihappegaas.", "x.dissolves": "{n} lahustub keeduklaasis {v}.", "x.lampLitMove": "Pane piirituslambile enne liigutamist kork peale.", "x.lampLitBack": "Kustuta leek korgiga, enne kui lambi ära paned.", "x.goggles": "Prillid", "x.gogglesT": "Pane kaitseprillid ette või võta ära", "x.gloves": "Kindad", "x.glovesT": "Pane kaitsekindad kätte või võta ära", "x.gogglesOn": "Prillid on ees.", "x.gogglesOff": "Prillid võeti ära.", "x.glovesOn": "Kindad on käes.", "x.glovesOff": "Kindad võeti ära.", "x.noGoggles": "Töö kemikaalidega ilma prillideta. Pane need kõigepealt ette.", "x.noGloves": "Söövitavat lahust käsitseti ilma kinnasteta.", "x.noGogglesFlame": "Leek süüdati ilma prillideta.", "x.lightIt": "Süüta tikuga", "x.needMatches": "Lambi kõrval peavad olema tikud: võta karp nõudekapist (silmade kõrguse riiul).", "x.lampLit": "Piirituslamp põleb: väike peaaegu värvitu leek sinise südamikuga.", "x.fl.Li": "{n} värvib leegi karmiinpunaseks.", "x.fl.Na": "{n} värvib leegi eredalt kollaseks.", "x.fl.K": "{n} värvib leegi lillaks.", "x.fl.Rb": "{n} värvib leegi punakasvioletseks.", "x.fl.Cs": "{n} värvib leegi sinakasvioletseks.", "x.fl.Ca": "{n} värvib leegi oranžikaspunaseks.", "x.fl.Sr": "{n} värvib leegi karmiinpunaseks.", "x.fl.Ba": "{n} värvib leegi kollakasroheliseks.", "x.fl.Cu": "{n} värvib leegi sinakasroheliseks.", "x.fl.B": "{n} värvib leegi eredalt roheliseks.", "x.fl.Mg": "{n} põleb pimestavalt valge valgusega ja jätab valge tuha (MgO). Ära vaata otse leeki.", "x.fl.S": "{n} sulab ja põleb väikese sinise leegiga; tekib lämmatav vääveldioksiid.", "x.fl.P": "{n} põleb ereda leegiga ja paksu valge suitsuga (P₄O₁₀).", "x.fl.C": "{n} hõõgub punaselt ja põleb aeglaselt süsihappegaasiks.", "x.fl.Fe": "{n} pildub eredaid sädemeid: kuum raud põleb õhus.", "x.fl.Zn": "{n} põleb sinakasrohelise leegiga ja valge suitsuga (ZnO).", "x.fl.col": "{n} värvib leeki.", "x.fl.none": "{n} ei muutu piirituslambi leegis nähtavalt.", "x.needHood": "{n} annab kuumutamisel mürgiseid aure: tee seda tõmbekapis sisselülitatud ventilaatoriga.", "x.manApp": "Selles laboris", "x.manReal": "Päris laboris", "x.man.beaker.t": "Keeduklaas", "x.man.beaker.app": "Lohista, et liigutada. Teise keeduklaasi või valamu kohal lohista alla, et kallutada ja valada.", "x.man.beaker.real": "Ei sobi täpseteks ruumaladeks (±5 %). Vala nokast; ära kuumuta suletud ega mõranenud klaasi.", "x.man.tubes.t": "Katseklaasid", "x.man.tubes.app": "Praegu saab neid kanda ja paigutada.", "x.man.tubes.real": "Täida kõige rohkem kolmandiku ulatuses. Kuumuta hoidjas, suu inimestest eemale.", "x.man.flask.t": "Kolvid", "x.man.flask.app": "Praegu saab neid kanda ja paigutada.", "x.man.flask.real": "Koonuskolb segamiseks ja tiitrimiseks; ümarkolb kuumutamiseks ja destilleerimiseks, alati kinnitatud; mõõtkolb täpseks ruumalaks märgini.", "x.man.dish.t": "Kausid ja tiiglid", "x.man.dish.app": "Praegu saab neid kanda ja paigutada.", "x.man.dish.real": "Auruta kausis väikesel leegil; kuumuta tiiglit savikolmnurgal ja liiguta ainult tangidega.", "x.man.cylinder.t": "Mõõtsilinder", "x.man.cylinder.app": "Praegu saab seda kanda ja paigutada.", "x.man.cylinder.real": "Loe meniski alumise serva järgi silmade kõrgusel. Täpsus umbes ±1 %.", "x.man.pipette.t": "Pipetid", "x.man.pipette.app": "Kasta ots vedelikku ja lohista üles, et imeda; keeduklaasi kohal lohista alla, et välja lasta. Luup näitab skaalat.", "x.man.pipette.real": "Ära kunagi imi suuga: kasuta pumpa. Loe silmade kõrgusel; mõõtpipetist ära puhu viimast tilka välja.", "x.man.burette.t": "Bürett", "x.man.burette.app": "Praegu saab seda kanda ja paigutada; tiitrimine tuleb hiljem.", "x.man.burette.real": "Loputa tiitrandiga, täida üle nulli, lase otsast õhk välja, loe 0,05 mL täpsusega silmade kõrgusel.", "x.man.funnel.t": "Lehtrid ja filtrimine", "x.man.funnel.app": "Praegu saab neid kanda ja paigutada.", "x.man.funnel.real": "Voldi filterpaber koonuseks, niisuta ja vala mööda klaaspulka. Jaotuslehter: lase sageli gaas välja, ava enne laskmist kork.", "x.man.lamp.t": "Piirituslamp", "x.man.lamp.app": "Puuduta lampi: „Ava“ võtab korgi ära, „Süüta tikuga“ süütab selle (tikud peavad olema kõrval). „Sulge“ paneb korgi peale — leek kustub.", "x.man.lamp.real": "Ära süüta teisest lambist ega puhu kustu — kata korgiga. Täida ainult jahedana ja kustununa, kahe kolmandikuni.", "x.man.bunsen.t": "Gaasipõleti", "x.man.bunsen.app": "Praegu saab seda kanda ja paigutada.", "x.man.bunsen.real": "Sulge õhuava, süüta tikk, seejärel ava gaas. Ava õhuava kuuma sinise leegi jaoks; pausi ajal jäta kollane.", "x.man.heatstand.t": "Statiivid ja kuumutid", "x.man.heatstand.app": "Praegu saab neid kanda ja paigutada.", "x.man.heatstand.real": "Kinnita nõud kaelast. Kolmjalg võrguga jaotab leegi keeduklaasi all. Kuumutusplaat jääb pärast väljalülitamist kauaks kuumaks.", "x.man.tongs.t": "Tangid ja hoidjad", "x.man.tongs.app": "Praegu saab neid kanda ja paigutada.", "x.man.tongs.real": "Kuumi tiigleid ja kausse võta ainult tangidega; hoia katseklaasi hoidjaga ülaosast.", "x.man.thermo.t": "Klaastermomeeter", "x.man.thermo.app": "Praegu saab seda kanda ja paigutada; mõõdavad digitaalsed termomeetrid.", "x.man.thermo.real": "Kuul vedelikus, klaasi puudutamata; loe silmade kõrgusel. Ära sega sellega.", "x.man.digthermo.t": "Digitaalne termomeeter", "x.man.digthermo.app": "Lohista see keeduklaasi: sond kastetakse ja näit stabiliseerub mõne sekundiga.", "x.man.digthermo.real": "Loputa ja kuivata sondi lahuste vahel; oota stabiilset näitu.", "x.man.distill.t": "Destilleerimise osad", "x.man.distill.app": "Praegu saab neid kanda ja paigutada.", "x.man.distill.real": "Vesi siseneb jahutisse alt ja väljub ülevalt. Ära kuumuta suletud süsteemi; lisa keemiskivid.", "x.man.gas.t": "Gaasiseadmed", "x.man.gas.app": "Praegu saab neid kanda ja paigutada.", "x.man.gas.real": "Kogu gaase vee alt või õhu väljatõrjumisega; vesinikku kontrolli põleva pilpaga, hapnikku hõõguvaga.", "x.man.splints.t": "Puidust pilpad", "x.man.splints.app": "Praegu saab neid kanda ja paigutada.", "x.man.splints.real": "Põlev pilbas „paugatab“ vesinikus; hõõguv süttib hapnikus; süsihappegaas kustutab selle.", "x.man.matches.t": "Tikud", "x.man.matches.app": "Pane karp piirituslambi kõrvale, puuduta lampi ja vali „Süüta tikuga“.", "x.man.matches.real": "Tõmba tikku endast eemale, hoia karp suletuna, pane kasutatud tikud kaussi — mitte kuumana prügikasti.", "x.man.phpaper.t": "Indikaatorpaber", "x.man.phpaper.app": "Praegu saab seda kanda ja paigutada; kasuta universaalindikaatorit või pH-meetrit.", "x.man.phpaper.real": "Kanna tilk paberile klaaspulgaga; võrdle värvi skaalaga paari sekundi jooksul.", "x.man.spectro.t": "Spektrofotomeeter / kolorimeeter", "x.man.spectro.app": "Praegu saab seda kanda ja paigutada; mõõtmised tulevad hiljem.", "x.man.spectro.real": "Nulli pimekiivetiga, hoia kiivette matist küljest, pühi läbipaistvad küljed, vali suurima neeldumise lainepikkus.", "x.man.instrument.t": "Mõõteriist", "x.man.instrument.app": "Praegu saab seda kanda ja paigutada.", "x.man.instrument.real": "Kalibreeri enne kasutamist ja loputa andureid destilleeritud veega.", "x.man.other.t": "Laborivahend", "x.man.other.app": "Lohista, et liigutada; puuduta info nägemiseks või tagasi panemiseks.", "x.man.other.real": "Kasuta iga vahendit ainult otstarbekohaselt ja pane puhtana tagasi.", "x.man.element.t": "Elemendi purk", "x.man.element.app": "Puuduta purki, et kaas ära võtta; vii keeduklaasi kohale ja lohista alla, et välja kallata. Hoia avatud purki põleva piirituslambi juures, et veidi põletada või näha leegi värvi.", "x.man.element.real": "Leelismetallid lõigatakse väikesteks õli all ja võetakse pintsetiga; mürgiseid ega radioaktiivseid elemente koolis välja ei anta.", "x.man.chemical.t": "Reaktiivipudel või -purk", "x.man.chemical.app": "Puuduta, et avada; vii keeduklaasi kohale ja lohista alla, et kallutada ja valada. Sulge pärast tööd.", "x.man.chemical.real": "Loe silti kaks korda, hoia pudelit sildiga üleval, pane kork lauale tagurpidi, ära vala reaktiivi kunagi pudelisse tagasi.", "x.man.dropper.t": "Tilgutipudel", "x.man.dropper.app": "Vii tilguti keeduklaasi kohale; puuduta kummiotsa, et tilk välja lasta.", "x.man.dropper.real": "Hoia ots vedeliku kohal, et tilguti ei saastuks.", "x.man.rod.t": "Klaaspulk", "x.man.rod.app": "Lohista see keeduklaasi ja liiguta, et segada. See seisab hoidjas, mida saab samuti liigutada.", "x.man.rod.real": "Sega õrnalt, seinu puudutamata; loputa enne teises lahuses kasutamist.", "x.man.spatula.t": "Spaatel", "x.man.spatula.app": "Hoia seda soolapurgi kohal, et täita, seejärel keeduklaasi kohal, et välja kallata.", "x.man.spatula.real": "Iga aine jaoks puhas kuiv spaatel; üleliigset ära pane purki tagasi.", "x.man.hood.t": "Tõmbekapp", "x.man.hood.app": "Puuduta ventilaatori lülitit ja klaasi, et seda tõsta või langetada. Vii esemed sisse nupuga „Vii tõmbekappi“ (puuduta eset).", "x.man.hood.real": "Lülita ventilaator sisse enne töö algust, tööta vähemalt 15 cm sees, hoia klaas madalal, ära pista pead sisse.", "x.man.goggles.t": "Kaitseprillid", "x.man.goggles.app": "Nupp „Prillid“ paneb need ette; vaatel tekib sinine raam. Töödes märgitakse ilma prillideta töötamine veaks.", "x.man.goggles.real": "Kanna neid esimesest pudelist viimase loputuseni, ka oma prillide peal.", "x.man.gloves.t": "Kaitsekindad", "x.man.gloves.app": "Nupp „Kindad“ paneb need kätte; ilmub kinda ikoon.", "x.man.gloves.real": "Nitriilkindad hapete, leeliste ja mürgiste soolade jaoks. Võta need ära enne telefoni, ukselinkide või näo puudutamist; ära mine nendega leegile lähedale."}};
  for (const l in V20X) Object.assign(X[l], V20X[l]);
  const V21X = {"en": {"x.propInHood": "In the fume cupboard. Drag it to move it."}, "ru": {"x.propInHood": "В вытяжном шкафу. Перетащите, чтобы передвинуть."}, "et": {"x.propInHood": "Tõmbekapis. Lohista, et liigutada."}};
  for (const l in V21X) Object.assign(X[l], V21X[l]);
  X.en['x.h.ptable.b'] = "Every element has its own compartment, arranged as in the periodic table. Each door shows the atomic number, symbol, name, atomic mass and electron configuration.|Tap a door to open it and tap the jar to take it to the bench. Close the door and the compartment is refilled. Tap a jar on the bench to see what it holds.";
  X.ru['x.h.ptable.b'] = "У каждого элемента своя ячейка, расположенная как в периодической таблице. На дверце — порядковый номер, символ, название, атомная масса и электронная конфигурация.|Нажмите на дверцу, чтобы открыть, и на банку, чтобы взять её на стол. Закройте дверцу — ячейка пополнится. Нажмите на банку на столе, чтобы узнать, что в ней.";
  X.et['x.h.ptable.b'] = "Igal elemendil on oma lahter, paigutatud nagu perioodilisustabelis. Uksel on järjenumber, sümbol, nimi, aatommass ja elektronkonfiguratsioon.|Puuduta ust, et see avada, ja purki, et see lauale võtta. Sulge uks ja lahter täitub uuesti. Puuduta purki laual, et näha, mis seal on.";
  Object.assign(X.en, {
    'x.hint': 'Drag objects to use them. Swipe empty space with one finger to snap between views; swipe up or down at a cupboard to change shelf level. Pinch to zoom. Tap ? and then an object for help.',
    'x.shelfPill': 'Swipe with one finger: left/right changes section, up/down changes shelf · tap an item to take it',
    'x.ptPan': 'Swipe left or right with one finger to change table section · pinch to zoom'
  });
  Object.assign(X.ru, {
    'x.hint': 'Перетаскивайте предметы, чтобы работать с ними. Проведите одним пальцем по пустому месту, чтобы перейти к фиксированному виду; у шкафа движение вверх или вниз меняет полку. Щипок меняет масштаб. Нажмите ?, затем предмет для справки.',
    'x.shelfPill': 'Один палец: влево/вправо — другая секция, вверх/вниз — другая полка · нажмите предмет, чтобы взять его',
    'x.ptPan': 'Проведите одним пальцем влево или вправо, чтобы сменить раздел таблицы · щипок меняет масштаб'
  });
  Object.assign(X.et, {
    'x.hint': 'Lohista esemeid, et neid kasutada. Kindla vaate vahetamiseks libista ühe sõrmega tühjal kohal; kapi juures vahetab üles- või allaliigutus riiulit. Näpista suumimiseks. Abi jaoks puuduta ? ja siis eset.',
    'x.shelfPill': 'Üks sõrm: vasak/parem vahetab sektsiooni, üles/alla vahetab riiulit · puuduta eset, et see võtta',
    'x.ptPan': 'Tabeli osa vahetamiseks libista ühe sõrmega vasakule või paremale · näpista suumimiseks'
  });
  Object.assign(X.en, {
    'x.hint': 'Drag objects to use them. Swipe horizontally as if dragging the room: right turns the camera left, and left turns it right. Swipe up to reveal lower shelves; swipe down from the bench to see the periodic table. Scroll forward or spread two fingers to zoom in; scroll back or pinch together to zoom out. Tap ? and then an object for help.',
    'x.shelfPill': 'Drag right: camera turns left · drag left: camera turns right · swipe up: lower shelf · swipe down: higher shelf',
    'x.ptPan': 'Swipe left or right to switch between fixed periodic-table views',
    'x.h.wall.b': 'Use the Go to buttons or swipe empty space to switch between fixed camera views.',
    'x.pipControl': 'Pipette control · drag up to fill, down to empty',
    'x.pipControlDock': 'Place the pipette tip in an open bottle or beaker first. Then drag the green control up to fill or down to empty.',
    'x.pipDock': 'green control: up fills · down empties · drag the pipette body to move it',
    'x.pipHint': 'drag the body to move · use the green control to fill or empty'
  });
  Object.assign(X.ru, {
    'x.hint': 'Перетаскивайте предметы, чтобы работать с ними. Двигайте комнату как панораму: жест вправо поворачивает камеру влево, жест влево — вправо. Проведите вверх, чтобы открыть нижние полки; от стола проведите вниз, чтобы увидеть периодическую таблицу. Колесо вперёд или разведение пальцев приближает; колесо назад или сведение пальцев отдаляет. Нажмите ?, затем предмет для справки.',
    'x.shelfPill': 'Жест вправо: камера влево · жест влево: камера вправо · вверх: нижняя полка · вниз: верхняя полка',
    'x.ptPan': 'Проведите влево или вправо, чтобы переключить фиксированный вид таблицы',
    'x.h.wall.b': 'Используйте кнопки «Перейти» или жест по пустому месту для переключения фиксированных камер.',
    'x.pipControl': 'Управление пипеткой · вверх — набрать, вниз — выпустить',
    'x.pipControlDock': 'Сначала установите пипетку в открытую склянку или стакан. Затем тяните зелёную часть вверх, чтобы набрать, или вниз, чтобы выпустить.',
    'x.pipDock': 'зелёная часть: вверх — набрать, вниз — выпустить · корпус: перенести',
    'x.pipHint': 'перетаскивайте за корпус · зелёная часть набирает и выпускает'
  });
  Object.assign(X.et, {
    'x.hint': 'Lohista esemeid, et neid kasutada. Lohista ruumi nagu panoraami: paremale liigutus pöörab kaamera vasakule ja vasakule liigutus paremale. Üles libistades ilmub alumine riiul; laua juures alla libistades ilmub perioodilisustabel. Edasi kerimine või sõrmede lahku viimine suumib sisse; tagasi kerimine või sõrmede kokku viimine suumib välja. Abi jaoks puuduta ? ja siis eset.',
    'x.shelfPill': 'Lohista paremale: kaamera vasakule · lohista vasakule: kaamera paremale · üles: alumine riiul · alla: ülemine riiul',
    'x.ptPan': 'Kindlate tabelivaadete vahetamiseks libista vasakule või paremale',
    'x.h.wall.b': 'Kindlate kaameravaadete vahetamiseks kasuta Mine-nuppe või libista tühjal kohal.',
    'x.pipControl': 'Pipeti juhtosa · üles täidab, alla tühjendab',
    'x.pipControlDock': 'Pane pipeti ots esmalt avatud pudelisse või keeduklaasi. Seejärel lohista rohelist osa üles täitmiseks või alla tühjendamiseks.',
    'x.pipDock': 'roheline osa: üles täidab, alla tühjendab · korpus: liiguta pipetti',
    'x.pipHint': 'liigutamiseks lohista korpusest · roheline osa täidab ja tühjendab'
  });
  Object.assign(X.en, {
    'x.instructor': 'Instructor', 'x.procedure': 'Procedure', 'x.actionLog': 'Action log',
    'x.actionLogHelp': 'A chronological record for students to copy into their notebooks.', 'x.chooseLab': 'Choose lab',
    'x.stepClass': '1 · Class', 'x.course.inorganic': 'Inorganic chemistry', 'x.course.organic': 'Organic chemistry',
    'topic.neu': 'Acids and bases', 'x.title': 'Universal indicator with acids and bases',
    'x.demoStart': 'Run demonstration', 'x.demoStop': 'Stop demonstration', 'x.demoRunning': 'Demonstration in progress: watch the equipment and colour change on the bench.',
    'x.demoStopped': 'Demonstration stopped. Choose Run demonstration to restart from a clean bench.',
    'x.demoBegan': 'Instructor demonstration started: goggles and gloves on.',
    'x.demoDone': 'Demonstration complete: three indicator drops were added, then sodium hydroxide was added gradually to neutralise the acid.',
    'x.indLid': 'Indicator lid/dropper · tap to open', 'x.indOpen': 'open · drag the dropper by its top', 'x.indClosed': 'closed · drag the bottle body to move it',
    'x.man.dropper.app': 'Tap the lid to open the indicator. Drag the bottle body to move the whole closed bottle. When open, drag the dropper by its rubber top to a beaker; release it in the mouth and tap the top once per drop.',
    'x.h.dropper.b': 'Indicator dropper bottle. The colour is calculated from the indicator type, its concentration and the solution pH.|Tap the lid to open or close it. Drag the bottle body to move the bottle; when open, drag the dropper by its rubber top.'
  });
  Object.assign(X.ru, {
    'x.instructor': 'Преподаватель', 'x.procedure': 'Ход работы', 'x.actionLog': 'Журнал действий',
    'x.actionLogHelp': 'Хронологическая запись, которую ученики могут переписать в лабораторный журнал.', 'x.chooseLab': 'Выбрать работу',
    'x.stepClass': '1 · Раздел', 'x.course.inorganic': 'Неорганическая химия', 'x.course.organic': 'Органическая химия',
    'topic.neu': 'Кислоты и основания', 'x.title': 'Универсальный индикатор с кислотами и основаниями',
    'x.demoStart': 'Показать опыт', 'x.demoStop': 'Остановить показ', 'x.demoRunning': 'Идёт демонстрация: следите за движением оборудования и изменением цвета раствора.',
    'x.demoStopped': 'Демонстрация остановлена. Нажмите «Показать опыт», чтобы начать заново с чистого стола.',
    'x.demoBegan': 'Демонстрация преподавателя началась: очки и перчатки надеты.',
    'x.demoDone': 'Демонстрация завершена: добавлены три капли индикатора, затем постепенно добавлен гидроксид натрия для нейтрализации кислоты.',
    'x.indLid': 'Крышка-пипетка индикатора · нажмите, чтобы открыть', 'x.indOpen': 'открыт · тяните пипетку за верхнюю часть', 'x.indClosed': 'закрыт · тяните за корпус склянки',
    'x.man.dropper.app': 'Нажмите на крышку, чтобы открыть индикатор. Тяните за корпус, чтобы перенести закрытую склянку целиком. После открытия перенесите пипетку за резиновую верхнюю часть в стакан; отпустите в горлышке и нажимайте сверху по одному разу на каплю.',
    'x.h.dropper.b': 'Склянка с индикатором. Цвет рассчитывается по типу и концентрации индикатора и pH раствора.|Нажмите на крышку, чтобы открыть или закрыть. Тяните за корпус, чтобы перенести склянку; открытую пипетку берите за резиновую верхнюю часть.'
  });
  Object.assign(X.et, {
    'x.instructor': 'Õpetaja', 'x.procedure': 'Töö käik', 'x.actionLog': 'Tegevuslogi',
    'x.actionLogHelp': 'Kronoloogiline kirje, mille õpilased saavad oma laboripäevikusse ümber kirjutada.', 'x.chooseLab': 'Vali töö',
    'x.stepClass': '1 · Valdkond', 'x.course.inorganic': 'Anorgaaniline keemia', 'x.course.organic': 'Orgaaniline keemia',
    'topic.neu': 'Happed ja alused', 'x.title': 'Universaalindikaator hapete ja alustega',
    'x.demoStart': 'Näita katset', 'x.demoStop': 'Peata demonstratsioon', 'x.demoRunning': 'Demonstratsioon käib: jälgi vahendite liikumist ja lahuse värvimuutust.',
    'x.demoStopped': 'Demonstratsioon peatati. Puhtalt laualt uuesti alustamiseks vali „Näita katset”.',
    'x.demoBegan': 'Õpetaja demonstratsioon algas: kaitseprillid ja kindad on kasutusel.',
    'x.demoDone': 'Demonstratsioon on valmis: lisati kolm tilka indikaatorit ja seejärel hapet neutraliseerides järk-järgult naatriumhüdroksiidi.',
    'x.indLid': 'Indikaatori kaas-tilguti · avamiseks puuduta', 'x.indOpen': 'avatud · lohista tilgutit ülaosast', 'x.indClosed': 'suletud · liiguta pudelit korpusest',
    'x.man.dropper.app': 'Indikaatori avamiseks puuduta kaant. Kogu suletud pudeli liigutamiseks lohista selle korpust. Avatuna lohista tilguti kummist ülaosast keeduklaasi; lase see avasse ja puuduta ülaosa üks kord iga tilga jaoks.',
    'x.h.dropper.b': 'Indikaatori tilgutipudel. Värv arvutatakse indikaatori liigi ja kontsentratsiooni ning lahuse pH järgi.|Avamiseks või sulgemiseks puuduta kaant. Pudeli liigutamiseks lohista korpust; avatud tilgutit lohista kummist ülaosast.'
  });
  Object.assign(X.en, {
    'x.demoStart': 'Demo mode', 'x.demoStop': 'Exit demo', 'x.demoNext': 'Next step',
    'x.demoReady': 'Demo mode is ready.',
    'x.demoStepDone': 'Step {n} of {total} complete. Press Next step when the class is ready.',
    'x.demoRunning': 'Playing step {n} of {total}: watch the equipment and solution closely.',
    'x.demoDone': 'All five demonstration steps are complete.', 'col.indigo': 'indigo'
  });
  Object.assign(X.ru, {
    'x.demoStart': 'Демо-режим', 'x.demoStop': 'Выйти из демо', 'x.demoNext': 'Следующий шаг',
    'x.demoReady': 'Демо-режим готов.',
    'x.demoStepDone': 'Шаг {n} из {total} завершён. Когда класс будет готов, нажмите «Следующий шаг».',
    'x.demoRunning': 'Шаг {n} из {total}: следите за оборудованием и раствором.',
    'x.demoDone': 'Все пять шагов демонстрации завершены.', 'col.indigo': 'индиго'
  });
  Object.assign(X.et, {
    'x.demoStart': 'Demorežiim', 'x.demoStop': 'Välju demost', 'x.demoNext': 'Järgmine samm',
    'x.demoReady': 'Demorežiim on valmis.',
    'x.demoStepDone': 'Samm {n}/{total} on valmis. Kui klass on valmis, vajuta „Järgmine samm”.',
    'x.demoRunning': 'Samm {n}/{total}: jälgi seadmeid ja lahust.',
    'x.demoDone': 'Kõik viis demonstratsioonisammu on valmis.', 'col.indigo': 'indigo'
  });
  Object.assign(X.en, {
    'x.labGuide': 'Lab guide', 'x.procedure': 'Instructions', 'x.labsBtn': '🧪 Labs',
    'x.labIntro': 'Choose an experiment. Start it yourself or watch the same equipment used one step at a time.',
    'x.level': 'Level', 'x.levelHigh': 'High school', 'x.levelUniversity': 'University · later', 'x.branch': 'Branch', 'x.topic': 'Topic', 'x.all': 'All',
    'topic.acidbase': 'Acids, bases and oxides', 'topic.hydrocarbons': 'Hydrocarbons',
    'x.guidedDemo': 'step-by-step demo', 'x.startLab': 'Start lab', 'x.watchDemo': 'Watch demo', 'x.noLabs': 'No labs match these filters.', 'x.openFreeBench': 'Open the free bench instead',
    'x.studentInstructions': 'Student instructions — follow these numbered steps', 'x.startMyself': 'Start myself', 'x.demoRestart': 'Restart demo',
    'x.demoBegan': 'Student demonstration started. Watch the highlighted instruction and the equipment on the bench.',
    'x.demoRunning': 'Playing step {n} of {total}. Watch the bench, then continue when you are ready.',
    'x.demoStepDone': 'Step {n} of {total} is complete. Press Next step when you are ready.', 'x.demoDone': 'All demonstration steps are complete.',
    'x.steps': 'Add exactly three drops of universal indicator to the hydrochloric acid in beaker A and record its colour.|Add sodium hydroxide gradually while stirring. Stop when the solution is green and the pH is close to 7.',
    'lab.acid.desc': 'Follow all seven universal-indicator colours while an acid is gradually neutralised by an alkali.',
    'lab.ph.title': 'Measure and compare pH', 'lab.ph.goal': 'Measure the acid, water and alkali correctly and arrange them by pH.',
    'lab.ph.desc': 'Use a real-style pH meter, rinse the electrode between samples and compare the readings.',
    'lab.ph.steps': 'Put on goggles. Switch on the pH meter and wait for its self-test to finish.|Place the electrode in beaker A. Wait for a stable value and write the pH in your notebook.|Rinse the electrode in the distilled water in beaker D, then measure beaker B.|Rinse again in D, measure beaker C, and arrange A, B and C from lowest to highest pH.',
    'lab.ph.start': 'pH measurement lab started: three labelled samples and the pH meter are ready.', 'lab.ph.done': 'Complete: acid, neutral water and alkali were all measured.',
    'lab.ph.meterOn': 'The pH meter is on; wait for the self-test.', 'lab.ph.rinsed': 'The pH electrode was rinsed with distilled water.', 'lab.ph.read': 'The pH electrode is measuring beaker {v}.',
    'lab.comb.title': 'Complete and incomplete combustion', 'lab.comb.goal': 'Relate oxygen supply to the colour and cleanliness of a methane flame.',
    'lab.comb.desc': 'Compare a yellow, sooting flame with a short blue flame by changing the Bunsen burner air inlet.',
    'lab.comb.steps': 'Put on goggles. Raise the fume-cupboard sash, switch on the extraction fan and keep the burner well inside.|Keep the air inlet closed and light the gas with a match. Observe the luminous yellow flame and soot from oxygen-poor combustion.|Open the air inlet. Compare the shorter blue flame: better mixing with oxygen makes combustion more complete and hotter.|Close the gas supply to extinguish the burner. Record both observations and the balanced equation CH₄ + 2O₂ → CO₂ + 2H₂O.',
    'lab.comb.start': 'Combustion lab started in the fume cupboard: Bunsen burner and matches are ready.', 'lab.comb.done': 'Complete: yellow and blue flame conditions were compared and the gas was closed safely.',
    'x.lightBurner': 'Light gas with a match', 'x.openAir': 'Open air inlet · blue flame', 'x.closeAir': 'Close air inlet · yellow flame', 'x.gasOff': 'Close gas supply',
    'x.burnerLit': 'The burner is lit with the air inlet closed: a luminous yellow flame forms.', 'x.yellowFlameObs': 'Air inlet closed: yellow luminous flame, cooler and liable to form soot because combustion is incomplete.',
    'x.blueFlameObs': 'Air inlet open: shorter blue flame, hotter and cleaner because fuel and oxygen mix before burning.', 'x.burnerOff': 'The gas supply is closed and the burner is out.'
  });
  Object.assign(X.ru, {
    'x.labGuide': 'Путеводитель по работе', 'x.procedure': 'Инструкции', 'x.labsBtn': '🧪 Работы',
    'x.labIntro': 'Выберите опыт. Выполните его сами или посмотрите пошаговый показ на том же оборудовании.',
    'x.level': 'Уровень', 'x.levelHigh': 'Старшая школа', 'x.levelUniversity': 'Университет · позже', 'x.branch': 'Раздел', 'x.topic': 'Тема', 'x.all': 'Все',
    'topic.acidbase': 'Кислоты, основания и оксиды', 'topic.hydrocarbons': 'Углеводороды',
    'x.guidedDemo': 'пошаговый показ', 'x.startLab': 'Начать работу', 'x.watchDemo': 'Смотреть показ', 'x.noLabs': 'По этим фильтрам работ нет.', 'x.openFreeBench': 'Открыть свободный стол',
    'x.studentInstructions': 'Инструкция ученику — выполняйте шаги по порядку', 'x.startMyself': 'Выполнить самому', 'x.demoRestart': 'Начать показ заново',
    'x.demoBegan': 'Пошаговый показ начался. Следите за выделенной инструкцией и оборудованием.',
    'x.demoRunning': 'Выполняется шаг {n} из {total}. Наблюдайте за столом и продолжите, когда будете готовы.',
    'x.demoStepDone': 'Шаг {n} из {total} завершён. Нажмите «Следующий шаг», когда будете готовы.', 'x.demoDone': 'Все шаги показа завершены.',
    'x.steps': 'Добавьте ровно три капли универсального индикатора к соляной кислоте в стакане A и запишите цвет.|Постепенно добавляйте гидроксид натрия, перемешивая. Остановитесь, когда раствор станет зелёным, а pH приблизится к 7.',
    'lab.acid.desc': 'Наблюдайте все семь цветов универсального индикатора при постепенной нейтрализации кислоты щёлочью.',
    'lab.ph.title': 'Измерение и сравнение pH', 'lab.ph.goal': 'Правильно измерить кислоту, воду и щёлочь и расположить их по pH.',
    'lab.ph.desc': 'Работайте с реалистичным pH-метром, ополаскивайте электрод между пробами и сравнивайте показания.',
    'lab.ph.steps': 'Наденьте очки. Включите pH-метр и дождитесь окончания самопроверки.|Опустите электрод в стакан A. Дождитесь устойчивого показания и запишите pH.|Ополосните электрод в дистиллированной воде в стакане D, затем измерьте стакан B.|Снова ополосните в D, измерьте стакан C и расположите A, B и C по возрастанию pH.',
    'lab.ph.start': 'Работа по измерению pH начата: три пробы и pH-метр готовы.', 'lab.ph.done': 'Готово: измерены кислота, нейтральная вода и щёлочь.',
    'lab.ph.meterOn': 'pH-метр включён; дождитесь самопроверки.', 'lab.ph.rinsed': 'pH-электрод ополоснут дистиллированной водой.', 'lab.ph.read': 'pH-электрод измеряет стакан {v}.',
    'lab.comb.title': 'Полное и неполное сгорание', 'lab.comb.goal': 'Связать подачу кислорода с цветом и чистотой метанового пламени.',
    'lab.comb.desc': 'Сравните жёлтое коптящее и короткое синее пламя, изменяя подачу воздуха в горелку.',
    'lab.comb.steps': 'Наденьте очки. Поднимите створку вытяжного шкафа, включите вентилятор и поставьте горелку внутри.|При закрытом воздушном отверстии зажгите газ спичкой. Наблюдайте жёлтое светящееся пламя и копоть при недостатке кислорода.|Откройте воздушное отверстие. Сравните более короткое синее пламя: лучшее смешение с кислородом даёт более полное и горячее горение.|Перекройте газ. Запишите наблюдения и уравнение CH₄ + 2O₂ → CO₂ + 2H₂O.',
    'lab.comb.start': 'Работа по горению начата в вытяжном шкафу: горелка и спички готовы.', 'lab.comb.done': 'Готово: условия жёлтого и синего пламени сравнены, газ безопасно перекрыт.',
    'x.lightBurner': 'Зажечь газ спичкой', 'x.openAir': 'Открыть воздух · синее пламя', 'x.closeAir': 'Закрыть воздух · жёлтое пламя', 'x.gasOff': 'Перекрыть газ',
    'x.burnerLit': 'Горелка зажжена при закрытой подаче воздуха: появилось жёлтое светящееся пламя.', 'x.yellowFlameObs': 'Воздух закрыт: жёлтое пламя холоднее и может коптить из-за неполного горения.',
    'x.blueFlameObs': 'Воздух открыт: более короткое синее пламя горячее и чище благодаря смешению топлива с кислородом.', 'x.burnerOff': 'Подача газа перекрыта, горелка погасла.'
  });
  Object.assign(X.et, {
    'x.labGuide': 'Tööjuhend', 'x.procedure': 'Juhised', 'x.labsBtn': '🧪 Tööd',
    'x.labIntro': 'Vali katse. Tee see ise või vaata sama aparatuuri kasutamist sammhaaval.',
    'x.level': 'Tase', 'x.levelHigh': 'Gümnaasium', 'x.levelUniversity': 'Ülikool · hiljem', 'x.branch': 'Valdkond', 'x.topic': 'Teema', 'x.all': 'Kõik',
    'topic.acidbase': 'Happed, alused ja oksiidid', 'topic.hydrocarbons': 'Süsivesinikud',
    'x.guidedDemo': 'sammhaaval demo', 'x.startLab': 'Alusta tööd', 'x.watchDemo': 'Vaata demot', 'x.noLabs': 'Nendele filtritele vastavaid töid pole.', 'x.openFreeBench': 'Ava vaba töölaud',
    'x.studentInstructions': 'Õpilase juhend — järgi nummerdatud samme', 'x.startMyself': 'Teen ise', 'x.demoRestart': 'Alusta demot uuesti',
    'x.demoBegan': 'Sammhaaval demo algas. Jälgi esiletõstetud juhist ja töövahendeid.',
    'x.demoRunning': 'Käib samm {n}/{total}. Jälgi töölauda ja jätka, kui oled valmis.',
    'x.demoStepDone': 'Samm {n}/{total} on valmis. Kui oled valmis, vajuta „Järgmine samm”.', 'x.demoDone': 'Kõik demonstratsioonisammud on valmis.',
    'x.steps': 'Lisa keeduklaasis A olevale vesinikkloriidhappele täpselt kolm tilka universaalindikaatorit ja kirjuta värv üles.|Lisa segades järk-järgult naatriumhüdroksiidi. Peatu, kui lahus on roheline ja pH ligikaudu 7.',
    'lab.acid.desc': 'Jälgi universaalindikaatori kõiki seitset värvi, kui hape leelisega järk-järgult neutraliseeritakse.',
    'lab.ph.title': 'pH mõõtmine ja võrdlemine', 'lab.ph.goal': 'Mõõda õigesti happe, vee ja leelise pH ning järjestada need.',
    'lab.ph.desc': 'Kasuta realistlikku pH-meetrit, loputa elektroodi proovide vahel ja võrdle näite.',
    'lab.ph.steps': 'Pane kaitseprillid ette. Lülita pH-meeter sisse ja oota enesekontrolli lõppu.|Pane elektrood keeduklaasi A. Oota stabiilset näitu ja kirjuta pH üles.|Loputa elektrood keeduklaasis D oleva destilleeritud veega ja mõõda keeduklaasi B.|Loputa uuesti D-s, mõõda keeduklaasi C ning järjesta A, B ja C pH kasvu järgi.',
    'lab.ph.start': 'pH mõõtmise töö algas: kolm proovi ja pH-meeter on valmis.', 'lab.ph.done': 'Valmis: hape, neutraalne vesi ja leelis on mõõdetud.',
    'lab.ph.meterOn': 'pH-meeter on sisse lülitatud; oota enesekontrolli.', 'lab.ph.rinsed': 'pH-elektrood loputati destilleeritud veega.', 'lab.ph.read': 'pH-elektrood mõõdab keeduklaasi {v}.',
    'lab.comb.title': 'Täielik ja mittetäielik põlemine', 'lab.comb.goal': 'Seosta hapniku juurdepääs metaanileegi värvuse ja puhtusega.',
    'lab.comb.desc': 'Võrdle õhuava muutes kollast tahmavat leeki ja lühikest sinist leeki.',
    'lab.comb.steps': 'Pane kaitseprillid ette. Tõsta tõmbekapi klaas, lülita ventilaator sisse ja hoia põleti kapis.|Hoia õhuava suletuna ja süüta gaas tikuga. Jälgi hapnikuvaese põlemise kollast helendavat leeki ja tahma.|Ava õhuava. Võrdle lühemat sinist leeki: parem segunemine hapnikuga teeb põlemise täielikumaks ja kuumemaks.|Sulge gaas. Kirjuta tähelepanekud ja võrrand CH₄ + 2O₂ → CO₂ + 2H₂O.',
    'lab.comb.start': 'Põlemistöö algas tõmbekapis: Bunseni põleti ja tikud on valmis.', 'lab.comb.done': 'Valmis: kollase ja sinise leegi tingimusi võrreldi ning gaas suleti ohutult.',
    'x.lightBurner': 'Süüta gaas tikuga', 'x.openAir': 'Ava õhk · sinine leek', 'x.closeAir': 'Sulge õhk · kollane leek', 'x.gasOff': 'Sulge gaas',
    'x.burnerLit': 'Põleti süttis suletud õhuavaga: tekkis kollane helendav leek.', 'x.yellowFlameObs': 'Õhuava suletud: kollane leek on jahedam ja võib mittetäieliku põlemise tõttu tahmata.',
    'x.blueFlameObs': 'Õhuava avatud: lühem sinine leek on kütuse ja hapniku eelsegunemise tõttu kuumem ning puhtam.', 'x.burnerOff': 'Gaas suleti ja põleti kustus.'
  });
  for (const l in X) Object.assign(I18N[l], X[l]);
  Object.assign(I18N.en, {
    'topic.nonmetals': 'Nonmetals',
    'x.nonmetalsSpc.title': 'Properties of S, P, C',
    'x.nonmetalsSpc.goal': 'Compare carbon, phosphorus and sulfur, burn a small sample of each safely, and identify the main oxide formed.',
    'x.nonmetalsSpc.desc': 'Observe three solid nonmetals and compare their combustion, products and safety requirements.',
    'x.lab.nonmetalsSpc': 'Put on goggles. Move the element jars and spirit lamp into the fume cupboard and switch on the extraction fan.|Tap each jar and inspect the sample form and appearance.|Open and light the spirit lamp. Open one element jar at a time and hold it at the flame until the notebook records the observation. Keep sulfur and phosphorus inside the working fume cupboard.|Extinguish the lamp with its cap. Match each element to its main combustion product and press Check.',
    'x.lab.nonmetalsSpc.done': 'Correct. Carbon glows and forms CO₂; sulfur burns with a blue flame to SO₂; phosphorus burns brightly with white P₄O₁₀ smoke. These are acidic oxides.',
    'x.lab.nonmetalsSpc.sensory': 'Record the sample colour and form, flame colour, glow or smoke. Never smell the products directly.',
    'x.nonmetalsSpc.row.c': 'Carbon (C)', 'x.nonmetalsSpc.row.p': 'Phosphorus (P)', 'x.nonmetalsSpc.row.s': 'Sulfur (S)',
    'x.ans_co2': 'glows red → CO₂', 'x.ans_p4o10': 'bright flame, white smoke → P₄O₁₀', 'x.ans_so2': 'blue flame → SO₂',
    'x.halogens.title': 'Properties of halogens',
    'x.halogens.goal': 'Compare chlorine, bromine and iodine at room conditions and connect their physical properties with the reactivity trend down Group 17.',
    'x.halogens.desc': 'Inspect Cl₂, Br₂ and I₂ to discover how colour, state and reactivity change down Group 17.',
    'x.lab.halogens': 'Put on goggles and gloves. Chlorine and bromine are toxic: keep their sealed sample jars in the fume cupboard.|Tap the chlorine, bromine and iodine jars. Record each substance’s colour and physical state at room conditions.|Compare the samples down Group 17: colour deepens and melting and boiling points rise.|Complete the observations and the reactivity trend, then press Check.',
    'x.lab.halogens.done': 'Correct. Chlorine is a pale green gas, bromine a red-brown liquid and iodine a grey-black solid with violet vapour. Halogen reactivity decreases down Group 17.',
    'x.lab.halogens.sensory': 'Observe through the closed jars. Do not open or smell chlorine or bromine; note colour, state and any visible vapour.',
    'x.halogens.row.cl': 'Chlorine, Cl₂', 'x.halogens.row.br': 'Bromine, Br₂', 'x.halogens.row.i': 'Iodine, I₂', 'x.halogens.row.trend': 'Reactivity down Group 17',
    'x.ans_cl2gas': 'pale green gas', 'x.ans_br2liquid': 'red-brown liquid', 'x.ans_i2solid': 'grey-black solid; violet vapour', 'x.ans_reactivityDown': 'decreases: Cl₂ > Br₂ > I₂', 'x.ans_reactivityUp': 'increases: I₂ > Br₂ > Cl₂'
  });
  Object.assign(I18N.ru, {
    'topic.nonmetals': 'Неметаллы',
    'x.nonmetalsSpc.title': 'Свойства S, P и C', 'x.nonmetalsSpc.goal': 'Сравните углерод, фосфор и серу, безопасно сожгите небольшую пробу каждого вещества и определите основной оксид.',
    'x.nonmetalsSpc.desc': 'Исследуйте три твёрдых неметалла и сравните их горение, продукты и требования безопасности.',
    'x.lab.nonmetalsSpc': 'Наденьте защитные очки. Перенесите банки с элементами и спиртовку в вытяжной шкаф и включите вентилятор.|Нажмите на каждую банку и рассмотрите форму и внешний вид образца.|Откройте и зажгите спиртовку. Открывайте по одной банке и держите её у пламени, пока наблюдение не появится в журнале. Серу и фосфор нагревайте только в работающем вытяжном шкафу.|Погасите спиртовку колпачком. Сопоставьте каждый элемент с основным продуктом горения и нажмите «Проверить».',
    'x.lab.nonmetalsSpc.done': 'Верно. Углерод раскаляется и образует CO₂; сера горит синим пламенем до SO₂; фосфор горит ярко с белым дымом P₄O₁₀. Это кислотные оксиды.',
    'x.lab.nonmetalsSpc.sensory': 'Запишите цвет и форму образца, цвет пламени, свечение или дым. Не нюхайте продукты напрямую.',
    'x.nonmetalsSpc.row.c': 'Углерод (C)', 'x.nonmetalsSpc.row.p': 'Фосфор (P)', 'x.nonmetalsSpc.row.s': 'Сера (S)',
    'x.ans_co2': 'красное свечение → CO₂', 'x.ans_p4o10': 'яркое пламя, белый дым → P₄O₁₀', 'x.ans_so2': 'синее пламя → SO₂',
    'x.halogens.title': 'Свойства галогенов', 'x.halogens.goal': 'Сравните хлор, бром и иод при комнатных условиях и свяжите их физические свойства с реакционной способностью в группе 17.',
    'x.halogens.desc': 'Исследуйте Cl₂, Br₂ и I₂ и определите изменение цвета, состояния и реакционной способности вниз по группе.',
    'x.lab.halogens': 'Наденьте очки и перчатки. Хлор и бром токсичны: держите их запаянные банки в вытяжном шкафу.|Нажмите на банки с хлором, бромом и иодом. Запишите цвет и агрегатное состояние каждого вещества.|Сравните образцы сверху вниз в группе 17: цвет темнеет, температуры плавления и кипения растут.|Заполните наблюдения и укажите изменение реакционной способности, затем нажмите «Проверить».',
    'x.lab.halogens.done': 'Верно. Хлор — бледно-зелёный газ, бром — красно-бурая жидкость, иод — серо-чёрное твёрдое вещество с фиолетовыми парами. Реакционная способность уменьшается вниз по группе.',
    'x.lab.halogens.sensory': 'Наблюдайте через закрытые банки. Не открывайте и не нюхайте хлор и бром; отметьте цвет, состояние и видимые пары.',
    'x.halogens.row.cl': 'Хлор, Cl₂', 'x.halogens.row.br': 'Бром, Br₂', 'x.halogens.row.i': 'Иод, I₂', 'x.halogens.row.trend': 'Реакционная способность вниз по группе 17',
    'x.ans_cl2gas': 'бледно-зелёный газ', 'x.ans_br2liquid': 'красно-бурая жидкость', 'x.ans_i2solid': 'серо-чёрное твёрдое вещество; фиолетовые пары', 'x.ans_reactivityDown': 'уменьшается: Cl₂ > Br₂ > I₂', 'x.ans_reactivityUp': 'увеличивается: I₂ > Br₂ > Cl₂'
  });
  Object.assign(I18N.et, {
    'topic.nonmetals': 'Mittemetallid',
    'x.nonmetalsSpc.title': 'S, P ja C omadused', 'x.nonmetalsSpc.goal': 'Võrdle süsinikku, fosforit ja väävlit, põleta igaüht ohutult väike proov ning tuvasta peamine oksiid.',
    'x.nonmetalsSpc.desc': 'Vaatle kolme tahket mittemetalli ning võrdle nende põlemist, saadusi ja ohutusnõudeid.',
    'x.lab.nonmetalsSpc': 'Pane kaitseprillid ette. Vii elemendipurgid ja piirituslamp tõmbekappi ning lülita ventilaator sisse.|Puuduta iga purki ning vaatle proovi kuju ja välimust.|Ava ja süüta piirituslamp. Ava üks elemendipurk korraga ning hoia seda leegi juures, kuni vaatlus ilmub märkmikku. Kuumuta väävlit ja fosforit ainult töötavas tõmbekapis.|Kustuta lamp korgiga. Sobita iga element peamise põlemissaadusega ja vajuta „Kontrolli“.',
    'x.lab.nonmetalsSpc.done': 'Õige. Süsinik hõõgub ja moodustab CO₂; väävel põleb sinise leegiga SO₂-ks; fosfor põleb eredalt ning annab valge P₄O₁₀ suitsu. Need on happelised oksiidid.',
    'x.lab.nonmetalsSpc.sensory': 'Märgi proovi värvus ja kuju, leegi värvus, hõõgumine või suits. Ära nuusuta saadusi otse.',
    'x.nonmetalsSpc.row.c': 'Süsinik (C)', 'x.nonmetalsSpc.row.p': 'Fosfor (P)', 'x.nonmetalsSpc.row.s': 'Väävel (S)',
    'x.ans_co2': 'punane hõõgumine → CO₂', 'x.ans_p4o10': 'ere leek, valge suits → P₄O₁₀', 'x.ans_so2': 'sinine leek → SO₂',
    'x.halogens.title': 'Halogeenide omadused', 'x.halogens.goal': 'Võrdle kloori, broomi ja joodi toatingimustel ning seosta nende füüsikalised omadused 17. rühma reaktsioonivõime trendiga.',
    'x.halogens.desc': 'Vaatle Cl₂, Br₂ ja I₂ ning avasta värvuse, oleku ja reaktsioonivõime muutus rühmas.',
    'x.lab.halogens': 'Pane kaitseprillid ja kindad. Kloor ja broom on mürgised: hoia nende suletud proovipurke tõmbekapis.|Puuduta kloori-, broomi- ja joodipurki. Märgi iga aine värvus ja olek toatingimustel.|Võrdle proove 17. rühmas ülalt alla: värvus tumeneb ning sulamis- ja keemistemperatuur tõusevad.|Täida vaatlustabel ja reaktsioonivõime trend ning vajuta „Kontrolli“.',
    'x.lab.halogens.done': 'Õige. Kloor on kahvaturoheline gaas, broom punakaspruun vedelik ning jood hallikasmust tahkis violetse auruga. Reaktsioonivõime väheneb rühmas allapoole.',
    'x.lab.halogens.sensory': 'Vaatle läbi suletud purkide. Ära ava ega nuusuta kloori või broomi; märgi värvus, olek ja nähtav aur.',
    'x.halogens.row.cl': 'Kloor, Cl₂', 'x.halogens.row.br': 'Broom, Br₂', 'x.halogens.row.i': 'Jood, I₂', 'x.halogens.row.trend': 'Reaktsioonivõime 17. rühmas allapoole',
    'x.ans_cl2gas': 'kahvaturoheline gaas', 'x.ans_br2liquid': 'punakaspruun vedelik', 'x.ans_i2solid': 'hallikasmust tahkis; violetne aur', 'x.ans_reactivityDown': 'väheneb: Cl₂ > Br₂ > I₂', 'x.ans_reactivityUp': 'suureneb: I₂ > Br₂ > Cl₂'
  });
  Object.assign(I18N.uk, {
    'topic.nonmetals': 'Неметали',
    'x.nonmetalsSpc.title': 'Властивості S, P і C', 'x.nonmetalsSpc.goal': 'Порівняйте вуглець, фосфор і сірку, безпечно спаліть малу пробу кожної речовини та визначте основний оксид.',
    'x.nonmetalsSpc.desc': 'Дослідіть три тверді неметали та порівняйте їх горіння, продукти й вимоги безпеки.',
    'x.lab.nonmetalsSpc': 'Надягніть окуляри. Перенесіть банки з елементами та спиртівку у витяжну шафу й увімкніть вентилятор.|Натисніть на кожну банку та розгляньте форму і вигляд зразка.|Відкрийте й запаліть спиртівку. Відкривайте по одній банці та тримайте біля полум’я, доки спостереження не з’явиться в журналі. Сірку й фосфор нагрівайте лише у працюючій витяжній шафі.|Загасіть спиртівку ковпачком. Зіставте кожен елемент з основним продуктом горіння й натисніть «Перевірити».',
    'x.lab.nonmetalsSpc.done': 'Правильно. Вуглець розжарюється й утворює CO₂; сірка горить синім полум’ям до SO₂; фосфор горить яскраво з білим димом P₄O₁₀. Це кислотні оксиди.',
    'x.lab.nonmetalsSpc.sensory': 'Запишіть колір і форму зразка, колір полум’я, світіння або дим. Не нюхайте продукти безпосередньо.',
    'x.nonmetalsSpc.row.c': 'Вуглець (C)', 'x.nonmetalsSpc.row.p': 'Фосфор (P)', 'x.nonmetalsSpc.row.s': 'Сірка (S)',
    'x.ans_co2': 'червоне світіння → CO₂', 'x.ans_p4o10': 'яскраве полум’я, білий дим → P₄O₁₀', 'x.ans_so2': 'синє полум’я → SO₂',
    'x.halogens.title': 'Властивості галогенів', 'x.halogens.goal': 'Порівняйте хлор, бром та йод за кімнатних умов і пов’яжіть їхні фізичні властивості з реакційною здатністю у групі 17.',
    'x.halogens.desc': 'Дослідіть Cl₂, Br₂ та I₂ і визначте зміну кольору, стану та реакційної здатності вниз по групі.',
    'x.lab.halogens': 'Надягніть окуляри й рукавички. Хлор і бром токсичні: тримайте їхні герметичні банки у витяжній шафі.|Натисніть на банки з хлором, бромом та йодом. Запишіть колір і агрегатний стан кожної речовини.|Порівняйте зразки вниз по групі 17: колір темнішає, температури плавлення й кипіння зростають.|Заповніть спостереження і тренд реакційної здатності, потім натисніть «Перевірити».',
    'x.lab.halogens.done': 'Правильно. Хлор — блідо-зелений газ, бром — червоно-бура рідина, йод — сіро-чорна тверда речовина з фіолетовою парою. Реакційна здатність зменшується вниз по групі.',
    'x.lab.halogens.sensory': 'Спостерігайте крізь закриті банки. Не відкривайте й не нюхайте хлор або бром; відзначте колір, стан і видиму пару.',
    'x.halogens.row.cl': 'Хлор, Cl₂', 'x.halogens.row.br': 'Бром, Br₂', 'x.halogens.row.i': 'Йод, I₂', 'x.halogens.row.trend': 'Реакційна здатність вниз по групі 17',
    'x.ans_cl2gas': 'блідо-зелений газ', 'x.ans_br2liquid': 'червоно-бура рідина', 'x.ans_i2solid': 'сіро-чорна тверда речовина; фіолетова пара', 'x.ans_reactivityDown': 'зменшується: Cl₂ > Br₂ > I₂', 'x.ans_reactivityUp': 'збільшується: I₂ > Br₂ > Cl₂'
  });
})();



/* K1.14, K1.15, K3.04 and K3.05 evidence-station laboratories. */
(function () {
  Object.assign(I18N.en, {
    'topic.kinetics': 'Reaction rates', 'topic.structure': 'Molecular structure and isomerism',
    'x.activityStation': 'Controlled observations', 'x.activityOpen': 'Complete every controlled observation to finish the lab.',
    'x.yes': 'yes', 'x.no': 'no',
    'x.sample.nacl': 'Sodium chloride', 'x.sample.sucrose': 'Sucrose', 'x.sample.paraffin': 'Paraffin wax', 'x.sample.sand': 'Sand', 'x.sample.iron': 'Iron',
    'x.k114.title': 'K1.14 · Identify five unknown solids',
    'x.k114.goal': 'Relate appearance, magnetism, solubility, conductivity and heating behaviour to metallic, ionic, molecular and network structures.',
    'x.k114.desc': 'Use the same test sequence on sodium chloride, sucrose, paraffin, sand and iron, then identify each solid from combined evidence.',
    'x.lab.k114': 'Put on goggles. Label five clean, dry sample areas; never return tested material to a stock container.|Record appearance and test magnetism before adding water.|Test a small fresh portion for water solubility. Test conductivity only with the approved low-voltage apparatus; distinguish a solid from its solution.|Gently heat a separate small portion on a heatproof surface. Do not taste or directly smell any sample.|Run and record each controlled observation below, then identify the bonding/structure that best explains the pattern.',
    'x.lab.k114.done': 'Complete: no single observation identifies every solid; the conclusion uses a pattern of independent tests.',
    'x.lab.k114.sensory': 'Record crystal/grain/waxy appearance, attraction to a magnet, dissolution, lamp response and melting or decomposition. No direct smelling or tasting.',
    'x.k114.obs.nacl': 'White crystals; not magnetic; dissolve in water. The solid does not light the tester, but its solution conducts strongly. No visible change under gentle heating.',
    'x.k114.obs.sucrose': 'White crystals; not magnetic; dissolve in water. Neither solid nor solution lights the tester. On heating it melts, browns and decomposes.',
    'x.k114.obs.paraffin': 'Waxy white solid; not magnetic; insoluble in water and non-conducting. Gentle heating melts it to a colourless liquid.',
    'x.k114.obs.sand': 'Pale grains; not magnetic; insoluble in water and non-conducting. No visible change under gentle heating.',
    'x.k114.obs.iron': 'Grey metallic grains; attracted to a magnet; insoluble in water and electrically conducting. No visible change under gentle heating.',
    'x.k115.title': 'K1.15 · What changes reaction rate?',
    'x.k115.goal': 'Change one variable at a time and compare concentration, temperature, surface area and catalysis using measured time and gas observations.',
    'x.k115.desc': 'Time calcium carbonate–acid runs, then compare hydrogen peroxide with and without manganese(IV) oxide.',
    'x.lab.k115': 'Put on goggles. For every carbonate run use equal calcium carbonate mass and equal acid volume; change only the named variable.|Measure the time until the same gas-volume mark is reached. Keep the baseline at 1.0 M HCl, 20 °C and equal-sized chips.|Repeat with higher concentration, higher temperature, then powdered carbonate. Start timing at mixing and record each result.|Compare equal hydrogen peroxide portions with and without a small amount of MnO₂. Confirm oxygen with a glowing splint; keep flames away from peroxide.|Use collision theory to explain the comparisons. A catalyst changes the route, not the overall products, and is not consumed overall.',
    'x.lab.k115.done': 'Complete: higher concentration, temperature and surface area increased collision frequency/effectiveness; MnO₂ accelerated oxygen formation without being consumed overall.',
    'x.lab.k115.sensory': 'Record time and bubbling rate. Carbonate plus acid releases colourless CO₂; catalysed peroxide bubbles rapidly and releases O₂. No odour test is needed.',
    'x.k115.run.baseline': 'Baseline: 1.0 M HCl, 20 °C, chips', 'x.k115.run.concentration': 'Only concentration higher: 2.0 M HCl',
    'x.k115.run.temperature': 'Only temperature higher: 35 °C', 'x.k115.run.surface': 'Only surface area higher: powder', 'x.k115.run.peroxide': 'Peroxide: without and with MnO₂',
    'x.k115.rate': 'The fixed gas-volume mark was reached in {seconds} s. Compare this with the baseline; a shorter time means a greater average rate.',
    'x.k115.peroxide': 'Without MnO₂, bubbling is very slow. With MnO₂, rapid colourless gas forms and a glowing splint relights: the gas is oxygen.',
    'x.k115.peroxide.error': 'The catalyst comparison could not be calculated.',
    'x.k304.title': 'K3.04 · Build molecules in three dimensions',
    'x.k304.goal': 'Use electron-domain repulsion to connect Lewis structures, molecular geometry, bond angle and polarity.',
    'x.k304.desc': 'Compare CO₂, CH₄, NH₃, H₂O and C₂H₄ as structured model cases and record their geometries.',
    'x.lab.k304': 'Draw a Lewis structure and count electron domains around each central atom before opening its model observation.|Inspect CO₂ and CH₄; explain why symmetric bond dipoles cancel.|Inspect NH₃ and H₂O; include lone pairs when explaining their smaller bond angles and molecular polarity.|Inspect C₂H₄; identify trigonal-planar carbon atoms and restricted rotation at the double bond.|Record formula, geometry, approximate angle and polarity for all five molecules.',
    'x.lab.k304.done': 'Complete: all five structures were compared using electron domains, geometry, angle and symmetry rather than a flat structural formula alone.',
    'x.lab.k304.sensory': 'This is a model investigation; record spatial arrangement, angle and symmetry. Colours identify atom types, not real molecular colour.',
    'x.molecule.co2': 'Inspect CO₂', 'x.molecule.ch4': 'Inspect CH₄', 'x.molecule.nh3': 'Inspect NH₃', 'x.molecule.h2o': 'Inspect H₂O', 'x.molecule.c2h4': 'Inspect C₂H₄',
    'x.k304.obs.co2': '{formula}: linear, {angle}°; symmetric and non-polar overall.',
    'x.k304.obs.ch4': '{formula}: tetrahedral, about {angle}°; symmetric and non-polar.',
    'x.k304.obs.nh3': '{formula}: trigonal pyramidal, about {angle}°; one lone pair and a net dipole make it polar.',
    'x.k304.obs.h2o': '{formula}: bent, about {angle}°; two lone pairs and a net dipole make it polar.',
    'x.k304.obs.c2h4': '{formula}: trigonal planar around each carbon, about {angle}°; the planar molecule is non-polar overall.',
    'x.k305.title': 'K3.05 · Same formula, different behaviour',
    'x.k305.goal': 'Compare functional-group isomers butan-1-ol and ethoxyethane and explain property differences through structure and intermolecular forces.',
    'x.k305.desc': 'Compare two C₄H₁₀O isomers by structure, water behaviour, volatility and a controlled sodium test.',
    'x.lab.k305': 'Put on goggles and work in the fume cupboard with all ignition sources off. Compare the displayed structures of butan-1-ol and ethoxyethane.|Add equal small volumes to separate water samples, stopper, shake and allow layers to settle.|Compare volatility from boiling-point data; do not heat ethoxyethane over a flame.|For the teacher-controlled sodium micro-test, use separate dry vessels and tiny sodium pieces. Never add sodium to wet apparatus or dispose of it in the sink.|Explain every difference using the O–H group and hydrogen bonding. The same molecular formula does not mean the same structure or properties.',
    'x.lab.k305.done': 'Complete: the alcohol can donate hydrogen bonds and reacts with sodium; the ether cannot. Their different intermolecular forces explain the large boiling-point difference.',
    'x.lab.k305.sensory': 'Record layer formation, relative volatility and gas bubbles in the controlled sodium test. Both liquids are colourless and flammable; do not smell directly and keep away from ignition.',
    'x.k305.run.structure': 'Compare structural formulas', 'x.k305.run.water': 'Compare behaviour with water', 'x.k305.run.volatility': 'Compare boiling points', 'x.k305.run.sodium': 'Teacher-controlled sodium micro-test',
    'x.k305.structure': 'Both are C₄H₁₀O. Butan-1-ol contains an O–H group; ethoxyethane has C–O–C and no O–H bond.',
    'x.k305.water': 'Butan-1-ol is partly soluble. Ethoxyethane is only slightly soluble and a separate layer forms after settling.',
    'x.k305.volatility': 'Butan-1-ol boils at {a} °C; ethoxyethane at {b} °C. Alcohol molecules hydrogen-bond to one another, so more energy is required to separate them.',
    'x.k305.sodium': 'Dry butan-1-ol gives steady hydrogen bubbles with sodium; dry ethoxyethane gives no hydrogen under the same conditions. The O–H bond is decisive.'
  });
  Object.assign(I18N.et, {
    'topic.kinetics': 'Reaktsioonikiirus', 'topic.structure': 'Molekulide ehitus ja isomeeria',
    'x.activityStation': 'Kontrollitud vaatlused', 'x.activityOpen': 'Katse lõpetamiseks tee kõik kontrollitud vaatlused.',
    'x.sample.nacl': 'Naatriumkloriid', 'x.sample.sucrose': 'Sahharoos', 'x.sample.paraffin': 'Parafiin', 'x.sample.sand': 'Liiv', 'x.sample.iron': 'Raud',
    'x.k114.title': 'K1.14 · Viie tundmatu tahke aine tuvastamine',
    'x.k114.goal': 'Seosta välimus, magnetilisus, lahustuvus, elektrijuhtivus ja kuumutamisel toimuv metallilise, ioonilise, molekulaarse või võrestruktuuriga.',
    'x.k114.desc': 'Katseta sama skeemi järgi naatriumkloriidi, sahharoosi, parafiini, liiva ja rauda ning tuvasta aine koondtõendite põhjal.',
    'x.lab.k114': 'Pane kaitseprillid ette. Märgista viis puhast kuiva prooviala; katsetatud ainet varupurki tagasi ei panda.|Kirjelda välimust ja kontrolli magnetilisust enne vee lisamist.|Kontrolli värske väikese proovi lahustuvust vees. Elektrijuhtivust kontrolli ainult madalpingeseadmega; erista tahket ainet ja selle lahust.|Kuumuta eraldi väikest proovi õrnalt kuumakindlal alusel. Ära maitse ega nuusuta proovi otse.|Käivita allpool kõik kontrollitud vaatlused ja põhjenda aine ehitust kogu tulemuste mustri põhjal.',
    'x.lab.k114.done': 'Valmis: üksik vaatlus ei tuvasta kõiki aineid; järeldus põhineb mitmel sõltumatul katsel.',
    'x.lab.k114.sensory': 'Märgi kristalliline, teraline või vahajas välimus, magneti toime, lahustumine, lambi reaktsioon ning sulamine või lagunemine. Ära maitse ega nuusuta otse.',
    'x.k114.obs.nacl': 'Valged kristallid; ei ole magnetiline; lahustub vees. Tahke aine lampi ei süüta, kuid lahus juhib hästi. Õrnal kuumutamisel nähtavat muutust pole.',
    'x.k114.obs.sucrose': 'Valged kristallid; ei ole magnetiline; lahustub vees. Tahke aine ega lahus lampi ei süüta. Kuumutamisel sulab, pruunistub ja laguneb.',
    'x.k114.obs.paraffin': 'Valge vahajas aine; ei ole magnetiline; vees ei lahustu ega juhi elektrit. Õrnal kuumutamisel sulab värvituks vedelikuks.',
    'x.k114.obs.sand': 'Heledad terad; ei ole magnetiline; vees ei lahustu ega juhi elektrit. Õrnal kuumutamisel nähtavat muutust pole.',
    'x.k114.obs.iron': 'Hallid metallilised terad; magnet tõmbab; vees ei lahustu ja juhib elektrit. Õrnal kuumutamisel nähtavat muutust pole.',
    'x.k115.title': 'K1.15 · Mis muudab reaktsiooni kiirust?',
    'x.k115.goal': 'Muuda korraga üht tegurit ning võrdle kontsentratsiooni, temperatuuri, pindala ja katalüsaatori mõju aja ja gaasi tekke järgi.',
    'x.k115.desc': 'Mõõda kaltsiumkarbonaadi ja happe reaktsioone ning võrdle vesinikperoksiidi lagunemist MnO₂-ga ja ilma.',
    'x.lab.k115': 'Pane kaitseprillid ette. Kasuta igas karbonaadikatses sama CaCO₃ massi ja happe ruumala; muuda ainult nimetatud tegurit.|Mõõda aeg sama gaasiruumala märgini. Lähtekatse: 1,0 M HCl, 20 °C ja ühesuurused tükid.|Korda suurema kontsentratsiooni, kõrgema temperatuuri ja pulbriga. Käivita kell segamisel ning märgi tulemus.|Võrdle võrdseid H₂O₂ koguseid väikese MnO₂ lisandiga ja ilma. Tuvasta hapnik hõõguva pilpaga; hoia peroksiid leegist eemal.|Selgita tulemusi põrgeteooriaga. Katalüsaator muudab reaktsiooniteed, mitte saadusi, ja üldiselt ei kulu.',
    'x.lab.k115.done': 'Valmis: suurem kontsentratsioon, temperatuur ja pindala suurendasid tõhusate põrgete sagedust; MnO₂ kiirendas hapniku teket ega kulunud üldkokkuvõttes.',
    'x.lab.k115.sensory': 'Märgi aeg ja mullitamise kiirus. Karbonaat ja hape annavad värvitu CO₂; katalüüsitud peroksiid annab kiiresti O₂. Lõhna ei hinnata.',
    'x.k115.run.baseline': 'Lähtekatse: 1,0 M HCl, 20 °C, tükid', 'x.k115.run.concentration': 'Ainult suurem kontsentratsioon: 2,0 M HCl',
    'x.k115.run.temperature': 'Ainult kõrgem temperatuur: 35 °C', 'x.k115.run.surface': 'Ainult suurem pindala: pulber', 'x.k115.run.peroxide': 'Peroksiid: MnO₂-ga ja ilma',
    'x.k115.rate': 'Kindel gaasiruumala saavutati {seconds} sekundiga. Võrdle lähtekatsega: lühem aeg tähendab suuremat keskmist kiirust.',
    'x.k115.peroxide': 'Ilma MnO₂-ta tekib gaasi väga aeglaselt. MnO₂-ga tekib kiiresti värvitu gaas ja hõõguv pilbas süttib: gaas on hapnik.',
    'x.k304.title': 'K3.04 · Molekulide ehitamine kolmemõõtmeliselt',
    'x.k304.goal': 'Seosta elektronpaaride tõukumise abil Lewise struktuur, molekuli kuju, sidemenurk ja polaarsus.',
    'x.k304.desc': 'Võrdle CO₂, CH₄, NH₃, H₂O ja C₂H₄ ruumilist ehitust.',
    'x.lab.k304': 'Joonista Lewise struktuur ja loenda keskaatomi elektronpiirkonnad enne mudeli vaatlust.|Uuri CO₂ ja CH₄ ning selgita, miks sümmeetrilised sidemedipoolid kompenseeruvad.|Uuri NH₃ ja H₂O; arvesta üksikpaare väiksemate sidemenurkade ja polaarsuse põhjendamisel.|Uuri C₂H₄; tuvasta trigonaalplanaarsed süsinikud ja kaksiksideme piiratud pöörlemine.|Märgi kõigi viie valem, kuju, ligikaudne nurk ja polaarsus.',
    'x.lab.k304.done': 'Valmis: viit struktuuri võrreldi elektronpiirkonna, ruumilise kuju, nurga ja sümmeetria järgi.',
    'x.lab.k304.sensory': 'See on mudelkatse: kirjelda ruumilist paigutust, nurka ja sümmeetriat. Värvid tähistavad aatomiliike, mitte molekuli tegelikku värvi.',
    'x.molecule.co2': 'Uuri CO₂', 'x.molecule.ch4': 'Uuri CH₄', 'x.molecule.nh3': 'Uuri NH₃', 'x.molecule.h2o': 'Uuri H₂O', 'x.molecule.c2h4': 'Uuri C₂H₄',
    'x.k304.obs.co2': '{formula}: lineaarne, {angle}°; sümmeetriline ja tervikuna mittepolaarne.', 'x.k304.obs.ch4': '{formula}: tetraeedriline, umbes {angle}°; sümmeetriline ja mittepolaarne.',
    'x.k304.obs.nh3': '{formula}: trigonaalpüramidaalne, umbes {angle}°; üksikpaar ja summaarne dipool teevad molekuli polaarseks.',
    'x.k304.obs.h2o': '{formula}: nurgeline, umbes {angle}°; kaks üksikpaari ja summaarne dipool teevad molekuli polaarseks.',
    'x.k304.obs.c2h4': '{formula}: iga süsiniku ümber trigonaalplanaarne, umbes {angle}°; molekul on tervikuna mittepolaarne.',
    'x.k305.title': 'K3.05 · Sama valem, erinev käitumine',
    'x.k305.goal': 'Võrdle butaan-1-ooli ja etoksüetaani ning põhjenda omaduste erinevusi struktuuri ja molekulidevaheliste jõududega.',
    'x.k305.desc': 'Võrdle kahte C₄H₁₀O isomeeri struktuuri, vees käitumise, lenduvuse ja kontrollitud naatriumikatse järgi.',
    'x.lab.k305': 'Pane kaitseprillid ette ja tööta tõmbekapis, süüteallikad väljas. Võrdle butaan-1-ooli ja etoksüetaani struktuure.|Lisa eraldi veeproovidesse võrdsed väikesed kogused, sulge, loksuta ja lase kihtidel eralduda.|Võrdle lenduvust keemistemperatuuride järgi; etoksüetaani ei kuumutata leegiga.|Õpetaja kontrollitud naatriumi mikrokatses kasuta eraldi kuivi anumaid ja imeväikesi Na tükke. Ära lisa naatriumi märga nõusse ega valamusse.|Põhjenda O–H rühma ja vesiniksidemete abil. Sama molekulivalem ei tähenda samu omadusi.',
    'x.lab.k305.done': 'Valmis: alkohol saab moodustada vesiniksidemeid ja reageerib naatriumiga; eeter mitte. Molekulidevahelised jõud selgitavad keemispunktide erinevust.',
    'x.lab.k305.sensory': 'Märgi kihtide teke, suhteline lenduvus ja gaasimullid kontrollitud naatriumikatses. Mõlemad vedelikud on värvitud ja tuleohtlikud; ära nuusuta otse.',
    'x.k305.run.structure': 'Võrdle struktuurivalemeid', 'x.k305.run.water': 'Võrdle käitumist vees', 'x.k305.run.volatility': 'Võrdle keemistemperatuure', 'x.k305.run.sodium': 'Õpetaja kontrollitud naatriumi mikrokatsе',
    'x.k305.structure': 'Mõlemad on C₄H₁₀O. Butaan-1-oolis on O–H rühm; etoksüetaanis on C–O–C ja O–H sidet pole.',
    'x.k305.water': 'Butaan-1-ool lahustub osaliselt. Etoksüetaan lahustub vähe ja seismisel tekib eraldi kiht.',
    'x.k305.volatility': 'Butaan-1-ooli keemispunkt on {a} °C, etoksüetaanil {b} °C. Alkoholi molekulide vesiniksidemete lõhkumiseks kulub rohkem energiat.',
    'x.k305.sodium': 'Kuiv butaan-1-ool annab naatriumiga ühtlaselt vesinikumulle; kuiv etoksüetaan samadel tingimustel vesinikku ei anna. O–H side on määrav.'
  });
  for (const lang of ['ru', 'uk']) Object.assign(I18N[lang], {
    'topic.kinetics': I18N.en['topic.kinetics'], 'topic.structure': I18N.en['topic.structure'],
    ...Object.fromEntries(Object.keys(I18N.en).filter(k => /^x\.(activity|sample|k114|k115|k304|k305|lab\.k114|lab\.k115|lab\.k304|lab\.k305|molecule)/.test(k)).map(k => [k, I18N.en[k]]))
  });
})();

/* K3 carboxylic-acid practicals. Keep every student-facing procedure in all
   supported languages so changing language never falls back to English. */
(function () {
  Object.assign(I18N.en, {
    'topic.carboxylic': 'Carboxylic acids and derivatives',
    'x.naoh01': 'Sodium hydroxide 0.10 M', 'x.vinegar': 'Diluted vinegar sample',
    'x.ans_dim': 'bulb glows dimly', 'x.ans_ph1': 'about pH 1.0', 'x.ans_ph29': 'about pH 2.9', 'x.ans_ph34': 'about pH 3.4',
    'x.k3v01.title': 'K3-V01 · Acetic acid compared with hydrochloric acid',
    'x.k3v01.goal': 'Compare the pH and electrical conductivity of equal-concentration strong and weak acids, then observe how tenfold dilution changes acetic-acid pH.',
    'x.k3v01.desc': 'Measure 0.10 M hydrochloric and acetic acids with a pH electrode and low-voltage conductivity tester.',
    'x.lab.k3v01': 'Put on goggles. Label A for 0.10 M HCl, B for 0.10 M CH₃COOH and C for the dilution.|Pour 30 mL of HCl into A and 30 mL of acetic acid into B.|Measure the pH of A and B. Rinse the pH electrode with distilled water between samples.|Test the conductivity of A and B. Rinse and blot the conductivity electrodes between samples.|Use the 10 mL pipette to transfer 3.00 mL from B into C, add 27.0 mL distilled water, mix, and measure its pH.|Record all five results and explain them with HCl → H⁺ + Cl⁻ and CH₃COOH ⇌ H⁺ + CH₃COO⁻.',
    'x.lab.k3v01.done': 'Correct. Hydrochloric acid is essentially fully ionised, so its pH is lower and conductivity higher. Acetic acid ionises only partly; dilution raises its pH while increasing the fraction dissociated.',
    'x.lab.k3v01.sensory': 'All three solutions remain clear and colourless. Record stable pH and lamp brightness; no gas, precipitate, flame or odour test is expected.',
    'x.k3v01.row.hclPH': '0.10 M HCl · pH', 'x.k3v01.row.hclCond': '0.10 M HCl · conductivity',
    'x.k3v01.row.acPH': '0.10 M CH₃COOH · pH', 'x.k3v01.row.acCond': '0.10 M CH₃COOH · conductivity', 'x.k3v01.row.dilutedPH': '1:10 CH₃COOH · pH',
    'x.k3v02.title': 'K3-V02 · Vinegar titration with sodium hydroxide',
    'x.k3v02.goal': 'Determine the concentration of a diluted vinegar sample by titration with 0.100 M sodium hydroxide and phenolphthalein.',
    'x.k3v02.desc': 'Deliver NaOH from a readable 50 mL burette to a measured vinegar aliquot and calculate the unknown concentration.',
    'x.lab.k3v02': 'Put on goggles. Use the 10 mL pipette to place 10.00 mL diluted vinegar in flask A and add two drops of phenolphthalein.|Confirm the burette contains 0.100 M NaOH and record its initial reading. Tap the blue stopcock once for dropwise flow or twice for faster flow.|Add NaOH while mixing. Near the endpoint use dropwise flow; stop at the first pale pink colour that persists for about 30 seconds.|Read the final volume to 0.05 mL. Prepare flask B and repeat; concordant titres should agree within 0.10 mL.|Calculate c(CH₃COOH) = c(NaOH) × V(NaOH) / 10.00 mL and enter the result in mol/L.|Record the equation CH₃COOH + NaOH → CH₃COONa + H₂O and your mean titre.',
    'x.lab.k3v02.done': 'Correct. The 1:1 neutralisation and the measured mean titre give the concentration of the diluted vinegar sample within 3%.',
    'x.lab.k3v02.sensory': 'The vinegar and NaOH are clear and colourless. Phenolphthalein is colourless before the endpoint and faint persistent pink at the endpoint; a strong pink colour indicates overshoot.',
    'x.k3v02.answer': 'Vinegar concentration (mol/L)', 'x.k3v02.row.equation': 'Reaction equation',
    'x.ans_neutralisation': 'CH₃COOH + NaOH → CH₃COONa + H₂O', 'x.ans_wrongStoich': '2 CH₃COOH + NaOH → Na(CH₃COO)₂ + H₂O',
    'x.k3v02.indicator': 'Two drops of phenolphthalein added; the acidic sample remains colourless.',
    'x.buretteLabel': 'Burette {v} mL · {mode}', 'x.buretteOff': 'stopcock closed', 'x.buretteDrop': 'dropwise flow', 'x.buretteFlow': 'fast flow',
    'x.buretteMode': 'Burette: {mode}.', 'x.buretteRead': 'Burette reading: {v} mL.'
  });
  Object.assign(I18N.ru, {
    'topic.carboxylic': 'Карбоновые кислоты и их производные',
    'x.naoh01': 'Гидроксид натрия 0,10 М', 'x.vinegar': 'Разбавленный образец уксуса',
    'x.ans_dim': 'лампа светится тускло', 'x.ans_ph1': 'около pH 1,0', 'x.ans_ph29': 'около pH 2,9', 'x.ans_ph34': 'около pH 3,4',
    'x.k3v01.title': 'K3-V01 · Сравнение уксусной и соляной кислот',
    'x.k3v01.goal': 'Сравнить pH и электропроводность сильной и слабой кислот одинаковой концентрации, а затем проследить, как десятикратное разбавление изменяет pH уксусной кислоты.',
    'x.k3v01.desc': 'Измерьте 0,10 М растворы соляной и уксусной кислот с помощью pH-электрода и низковольтного тестера проводимости.',
    'x.lab.k3v01': 'Наденьте защитные очки. Обозначьте A как 0,10 М HCl, B как 0,10 М CH₃COOH, а C — как сосуд для разбавления.|Налейте 30 мл HCl в A и 30 мл уксусной кислоты в B.|Измерьте pH в A и B. Между пробами промывайте pH-электрод дистиллированной водой.|Проверьте электропроводность A и B. Между пробами промывайте электроды тестера и промокайте их насухо.|Пипеткой на 10 мл перенесите 3,00 мл из B в C, добавьте 27,0 мл дистиллированной воды, перемешайте и измерьте pH.|Запишите все пять результатов и объясните их уравнениями HCl → H⁺ + Cl⁻ и CH₃COOH ⇌ H⁺ + CH₃COO⁻.',
    'x.lab.k3v01.done': 'Верно. Соляная кислота практически полностью ионизирована, поэтому её pH ниже, а проводимость выше. Уксусная кислота ионизируется лишь частично; при разбавлении её pH растёт, а доля диссоциировавших молекул увеличивается.',
    'x.lab.k3v01.sensory': 'Все три раствора остаются прозрачными и бесцветными. Запишите установившийся pH и яркость лампы; газа, осадка, пламени или проверки запаха не ожидается.',
    'x.k3v01.row.hclPH': '0,10 М HCl · pH', 'x.k3v01.row.hclCond': '0,10 М HCl · проводимость',
    'x.k3v01.row.acPH': '0,10 М CH₃COOH · pH', 'x.k3v01.row.acCond': '0,10 М CH₃COOH · проводимость', 'x.k3v01.row.dilutedPH': 'CH₃COOH 1:10 · pH',
    'x.k3v02.title': 'K3-V02 · Титрование уксуса гидроксидом натрия',
    'x.k3v02.goal': 'Определить концентрацию разбавленного образца уксуса титрованием 0,100 М гидроксидом натрия с фенолфталеином.',
    'x.k3v02.desc': 'Добавляйте NaOH из бюретки на 50 мл к отмеренной аликвоте уксуса и вычислите неизвестную концентрацию.',
    'x.lab.k3v02': 'Наденьте защитные очки. Пипеткой на 10 мл внесите 10,00 мл разбавленного уксуса в колбу A и добавьте две капли фенолфталеина.|Убедитесь, что в бюретке находится 0,100 М NaOH, и запишите начальное показание. Нажмите синий кран один раз для покапельной подачи или дважды для быстрой.|Добавляйте NaOH, перемешивая раствор. Вблизи конечной точки подавайте по каплям; остановитесь при появлении первой бледно-розовой окраски, сохраняющейся около 30 секунд.|Снимите конечное показание с точностью до 0,05 мл. Подготовьте колбу B и повторите опыт; согласующиеся титры должны отличаться не более чем на 0,10 мл.|Вычислите c(CH₃COOH) = c(NaOH) × V(NaOH) / 10,00 мл и введите результат в моль/л.|Запишите уравнение CH₃COOH + NaOH → CH₃COONa + H₂O и средний титр.',
    'x.lab.k3v02.done': 'Верно. Нейтрализация в соотношении 1:1 и измеренный средний титр дают концентрацию разбавленного образца уксуса с точностью до 3%.',
    'x.lab.k3v02.sensory': 'Уксус и NaOH прозрачны и бесцветны. До конечной точки фенолфталеин бесцветен, а в конечной точке появляется стойкая бледно-розовая окраска; ярко-розовый цвет означает перетитровывание.',
    'x.k3v02.answer': 'Концентрация уксуса (моль/л)', 'x.k3v02.row.equation': 'Уравнение реакции',
    'x.ans_neutralisation': 'CH₃COOH + NaOH → CH₃COONa + H₂O', 'x.ans_wrongStoich': '2 CH₃COOH + NaOH → Na(CH₃COO)₂ + H₂O',
    'x.k3v02.indicator': 'Добавлены две капли фенолфталеина; кислая проба остаётся бесцветной.',
    'x.buretteLabel': 'Бюретка {v} мл · {mode}', 'x.buretteOff': 'кран закрыт', 'x.buretteDrop': 'покапельная подача', 'x.buretteFlow': 'быстрая подача',
    'x.buretteMode': 'Бюретка: {mode}.', 'x.buretteRead': 'Показание бюретки: {v} мл.'
  });
  Object.assign(I18N.et, {
    'topic.carboxylic': 'Karboksüülhapped ja nende derivaadid',
    'x.naoh01': 'Naatriumhüdroksiid 0,10 M', 'x.vinegar': 'Lahjendatud äädikaproov',
    'x.ans_dim': 'lamp hõõgub tuhmilt', 'x.ans_ph1': 'umbes pH 1,0', 'x.ans_ph29': 'umbes pH 2,9', 'x.ans_ph34': 'umbes pH 3,4',
    'x.k3v01.title': 'K3-V01 · Äädikhappe ja vesinikkloriidhappe võrdlus',
    'x.k3v01.goal': 'Võrdle sama kontsentratsiooniga tugeva ja nõrga happe pH-d ning elektrijuhtivust ja uuri, kuidas kümnekordne lahjendamine muudab äädikhappe pH-d.',
    'x.k3v01.desc': 'Mõõda 0,10 M vesinikkloriidhapet ja äädikhapet pH-elektroodi ning madalpingelise juhtivustestriga.',
    'x.lab.k3v01': 'Pane kaitseprillid ette. Märgista A kui 0,10 M HCl, B kui 0,10 M CH₃COOH ja C kui lahjendusanum.|Vala A-sse 30 mL HCl-i ja B-sse 30 mL äädikhapet.|Mõõda A ja B pH. Loputa pH-elektroodi proovide vahel destilleeritud veega.|Kontrolli A ja B elektrijuhtivust. Loputa juhtivuselektroodid proovide vahel ja kuivata tupsutades.|Kanna 10 mL pipetiga 3,00 mL lahust B-st C-sse, lisa 27,0 mL destilleeritud vett, sega ja mõõda pH.|Kirjuta üles kõik viis tulemust ning selgita neid võrranditega HCl → H⁺ + Cl⁻ ja CH₃COOH ⇌ H⁺ + CH₃COO⁻.',
    'x.lab.k3v01.done': 'Õige. Vesinikkloriidhape on peaaegu täielikult ioniseerunud, seega on selle pH madalam ja juhtivus suurem. Äädikhape ioniseerub ainult osaliselt; lahjendamisel pH tõuseb, kuid dissotsieerunud molekulide osakaal suureneb.',
    'x.lab.k3v01.sensory': 'Kõik kolm lahust jäävad selgeks ja värvituks. Kirjuta üles stabiilne pH ning lambi heledus; gaasi, sadet, leeki ega lõhnakatset ei ole oodata.',
    'x.k3v01.row.hclPH': '0,10 M HCl · pH', 'x.k3v01.row.hclCond': '0,10 M HCl · juhtivus',
    'x.k3v01.row.acPH': '0,10 M CH₃COOH · pH', 'x.k3v01.row.acCond': '0,10 M CH₃COOH · juhtivus', 'x.k3v01.row.dilutedPH': 'CH₃COOH 1:10 · pH',
    'x.k3v02.title': 'K3-V02 · Äädika tiitrimine naatriumhüdroksiidiga',
    'x.k3v02.goal': 'Määra lahjendatud äädikaproovi kontsentratsioon tiitrimisel 0,100 M naatriumhüdroksiidi ja fenoolftaleiiniga.',
    'x.k3v02.desc': 'Lisa loetava 50 mL büreti kaudu NaOH-d mõõdetud äädikaalikvoodile ja arvuta tundmatu kontsentratsioon.',
    'x.lab.k3v02': 'Pane kaitseprillid ette. Kanna 10 mL pipetiga 10,00 mL lahjendatud äädikat kolbi A ja lisa kaks tilka fenoolftaleiini.|Veendu, et bürett sisaldab 0,100 M NaOH-d, ja kirjuta üles algnäit. Tilkvoolu jaoks puuduta sinist kraani üks kord, kiirema voolu jaoks kaks korda.|Lisa segades NaOH-d. Lõpp-punkti lähedal kasuta tilkvoolu; lõpeta, kui tekib esimene kahvaturoosa värvus, mis püsib umbes 30 sekundit.|Loe lõppnäit täpsusega 0,05 mL. Valmista ette kolb B ja korda katset; kooskõlalised tiitrid peavad erinema kuni 0,10 mL.|Arvuta c(CH₃COOH) = c(NaOH) × V(NaOH) / 10,00 mL ja sisesta tulemus ühikuga mol/L.|Kirjuta üles võrrand CH₃COOH + NaOH → CH₃COONa + H₂O ja keskmine tiiter.',
    'x.lab.k3v02.done': 'Õige. Neutralisatsiooni suhe 1:1 ja mõõdetud keskmine tiiter annavad lahjendatud äädikaproovi kontsentratsiooni 3% täpsusega.',
    'x.lab.k3v02.sensory': 'Äädikas ja NaOH on selged ning värvitud. Fenoolftaleiin on enne lõpp-punkti värvitu ja lõpp-punktis püsivalt kahvaturoosa; tugev roosa värvus tähendab ületiitrimist.',
    'x.k3v02.answer': 'Äädika kontsentratsioon (mol/L)', 'x.k3v02.row.equation': 'Reaktsioonivõrrand',
    'x.ans_neutralisation': 'CH₃COOH + NaOH → CH₃COONa + H₂O', 'x.ans_wrongStoich': '2 CH₃COOH + NaOH → Na(CH₃COO)₂ + H₂O',
    'x.k3v02.indicator': 'Lisati kaks tilka fenoolftaleiini; happeline proov jääb värvituks.',
    'x.buretteLabel': 'Bürett {v} mL · {mode}', 'x.buretteOff': 'kraan suletud', 'x.buretteDrop': 'tilkvool', 'x.buretteFlow': 'kiire vool',
    'x.buretteMode': 'Bürett: {mode}.', 'x.buretteRead': 'Büreti näit: {v} mL.'
  });
  Object.assign(I18N.uk, {
    'topic.carboxylic': 'Карбонові кислоти та їхні похідні',
    'x.naoh01': 'Натрій гідроксид 0,10 М', 'x.vinegar': 'Розбавлений зразок оцту',
    'x.ans_dim': 'лампа світиться тьмяно', 'x.ans_ph1': 'близько pH 1,0', 'x.ans_ph29': 'близько pH 2,9', 'x.ans_ph34': 'близько pH 3,4',
    'x.k3v01.title': 'K3-V01 · Порівняння оцтової та хлоридної кислот',
    'x.k3v01.goal': 'Порівняйте pH та електропровідність сильної і слабкої кислот однакової концентрації, а потім простежте, як десятикратне розбавлення змінює pH оцтової кислоти.',
    'x.k3v01.desc': 'Виміряйте 0,10 М розчини хлоридної та оцтової кислот за допомогою pH-електрода й низьковольтного тестера провідності.',
    'x.lab.k3v01': 'Надягніть захисні окуляри. Позначте A як 0,10 М HCl, B як 0,10 М CH₃COOH, а C — як посудину для розбавлення.|Налийте 30 мл HCl у A і 30 мл оцтової кислоти у B.|Виміряйте pH у A та B. Між пробами промивайте pH-електрод дистильованою водою.|Перевірте електропровідність A та B. Між пробами промивайте електроди тестера й промокайте їх насухо.|Піпеткою на 10 мл перенесіть 3,00 мл із B у C, додайте 27,0 мл дистильованої води, перемішайте та виміряйте pH.|Запишіть усі п’ять результатів і поясніть їх рівняннями HCl → H⁺ + Cl⁻ та CH₃COOH ⇌ H⁺ + CH₃COO⁻.',
    'x.lab.k3v01.done': 'Правильно. Хлоридна кислота майже повністю йонізована, тому її pH нижчий, а провідність вища. Оцтова кислота йонізується лише частково; під час розбавлення її pH зростає, а частка дисоційованих молекул збільшується.',
    'x.lab.k3v01.sensory': 'Усі три розчини залишаються прозорими й безбарвними. Запишіть усталений pH і яскравість лампи; газу, осаду, полум’я чи перевірки запаху не очікується.',
    'x.k3v01.row.hclPH': '0,10 М HCl · pH', 'x.k3v01.row.hclCond': '0,10 М HCl · провідність',
    'x.k3v01.row.acPH': '0,10 М CH₃COOH · pH', 'x.k3v01.row.acCond': '0,10 М CH₃COOH · провідність', 'x.k3v01.row.dilutedPH': 'CH₃COOH 1:10 · pH',
    'x.k3v02.title': 'K3-V02 · Титрування оцту натрій гідроксидом',
    'x.k3v02.goal': 'Визначте концентрацію розбавленого зразка оцту титруванням 0,100 М натрій гідроксидом із фенолфталеїном.',
    'x.k3v02.desc': 'Додавайте NaOH із бюретки на 50 мл до відміряної аліквоти оцту та обчисліть невідому концентрацію.',
    'x.lab.k3v02': 'Надягніть захисні окуляри. Піпеткою на 10 мл внесіть 10,00 мл розбавленого оцту в колбу A й додайте дві краплі фенолфталеїну.|Переконайтеся, що бюретка містить 0,100 М NaOH, і запишіть початковий показ. Торкніться синього крана один раз для покрапельного потоку або двічі для швидкого.|Додавайте NaOH, перемішуючи розчин. Поблизу кінцевої точки використовуйте покрапельний потік; зупиніться за появи першого блідо-рожевого забарвлення, що зберігається приблизно 30 секунд.|Зніміть кінцевий показ із точністю до 0,05 мл. Підготуйте колбу B і повторіть дослід; узгоджені титри мають відрізнятися не більше ніж на 0,10 мл.|Обчисліть c(CH₃COOH) = c(NaOH) × V(NaOH) / 10,00 мл і введіть результат у моль/л.|Запишіть рівняння CH₃COOH + NaOH → CH₃COONa + H₂O та середній титр.',
    'x.lab.k3v02.done': 'Правильно. Нейтралізація у співвідношенні 1:1 і виміряний середній титр дають концентрацію розбавленого зразка оцту з точністю до 3%.',
    'x.lab.k3v02.sensory': 'Оцет і NaOH прозорі та безбарвні. Фенолфталеїн безбарвний до кінцевої точки, а в кінцевій точці з’являється стійке блідо-рожеве забарвлення; яскраво-рожевий колір означає перетитровування.',
    'x.k3v02.answer': 'Концентрація оцту (моль/л)', 'x.k3v02.row.equation': 'Рівняння реакції',
    'x.ans_neutralisation': 'CH₃COOH + NaOH → CH₃COONa + H₂O', 'x.ans_wrongStoich': '2 CH₃COOH + NaOH → Na(CH₃COO)₂ + H₂O',
    'x.k3v02.indicator': 'Додано дві краплі фенолфталеїну; кисла проба залишається безбарвною.',
    'x.buretteLabel': 'Бюретка {v} мл · {mode}', 'x.buretteOff': 'кран закритий', 'x.buretteDrop': 'покрапельний потік', 'x.buretteFlow': 'швидкий потік',
    'x.buretteMode': 'Бюретка: {mode}.', 'x.buretteRead': 'Показ бюретки: {v} мл.'
  });
})();

/* Ukrainian keeps the complete current English key set as a safe fallback, then
   replaces the student-facing 3D interface and every available lab. */
I18N.uk = Object.assign({}, I18N.en, I18N.uk, {
  'x.sub': 'Прототип · усе робиться руками: беріть, переносьте, тримайте, торкайтеся',
  'x.loading': 'Завантаження лабораторії…', 'x.reset': 'Почати спочатку',
  'x.hint': 'Перетягуйте предмети, щоб узяти їх; над стаканом тягніть униз, щоб нахилити й налити. Тягніть порожнє місце для обертання, правою кнопкою або двома пальцями — для зміщення, подвійний дотик — для наближення.',
  'x.howTitle': 'Як працювати з обладнанням',
  'x.how': 'Наливання: піднесіть пляшку або стакан над іншим стаканом і, не відпускаючи, тягніть униз для більшого нахилу; угору — щоб повернути. Рідина ллється лише після досягнення краю.|Якщо відпустити під час наливання або роботи з піпеткою, предмет залишиться на місці. Потім рухайте вгору або вниз для нахилу, наповнення чи спорожнення.|Вода: торкніться синьої ручки крана, тримайте стакан під струменем і торкніться ще раз, щоб закрити.|Точні краплі: залиште крапельницю в горлі стакана і натискайте гумову грушу один раз для кожної краплі.|Ополіскування: вилийте вміст у раковину, додайте дистильовану воду з промивалки, збовтайте й знову вилийте.|Зважування: увімкніть ваги, поставте посудину на чашу, натисніть TARE і додайте речовину.|Тверда речовина: занурте шпатель у банку, а потім тримайте над посудиною.|Навігація: тягніть порожній простір для вільного обертання або оберіть «Переміщення». Коліщатко, щипок, + і − змінюють масштаб.',
  'x.vRotate': 'Обертання', 'x.vRotateT': 'Перетягування порожнього місця обертає огляд',
  'x.vMove': 'Переміщення', 'x.vMoveT': 'Перетягування порожнього місця зміщує огляд',
  'x.vIn': 'Наблизити', 'x.vOut': 'Віддалити', 'x.vMeter': 'pH-метр',
  'x.vMeterT': 'Подивитися на дисплей pH-метра', 'x.vReset': 'Увесь стіл', 'x.vResetT': 'Повернутися до початкового огляду',
  'x.pGo': 'ПЕРЕЙТИ', 'x.pBench': 'Увесь стіл', 'x.pWork': 'Робоча зона', 'x.pReag': 'Реактиви',
  'x.pBal': 'Ваги', 'x.pPH': 'pH-метр', 'x.pSink': 'Раковина', 'x.pPT': 'Періодична система', 'x.pHood': 'Витяжна шафа',
  'x.closetBtn': 'Шафа', 'x.shelfBtn': 'Реактиви', 'x.closet': 'Шафа: посуд і прилади', 'x.shelf': 'Полиця з реактивами',
  'x.tapTake': 'торкніться, щоб узяти на стіл', 'x.tapReturn': 'торкніться етикетки, щоб повернути',
  'x.shelfPill': 'Торкніться предмета, щоб узяти на стіл · торкніться його на столі, щоб повернути',
  'x.invHint': 'Торкніться, щоб поставити на стіл; торкніться ще раз, щоб повернути.',
  'x.invOn': 'на столі · повернути', 'x.invTake': 'узяти', 'x.took': 'Взято: {n}.', 'x.putBack': 'Повернуто: {n}.',
  'x.freeTitle': 'Вільний стіл',
  'x.freeGoal': 'Порожній стіл із раковиною, вагами, pH-метром і промивалкою. Беріть посуд із шафи та реактиви з полиць і досліджуйте. Журнал записує ваші спостереження.',
  'x.safetyCap': 'Правила безпеки',
  'x.freeSafety': 'Беріть лише потрібне й повертайте речі після роботи.|Наливайте кислоти й луги повільно, над столом і ніколи в бік людини.|Для кожного реактиву використовуйте чисту піпетку; нічого не повертайте у вихідну пляшку.|Спорожнюйте й ополіскуйте посуд перед поверненням у шафу.|Читайте етикетки: торкніться ? і потім предмета.',
  'x.openFreeBench': 'Відкрити вільний стіл', 'x.freeStart': 'Вільний стіл. Візьміть потрібне із шафи та полиць із реактивами.',
  'x.labsBtn': '🧪 Лабораторні', 'x.labsTitle': 'Лабораторні роботи', 'x.labGuide': 'Путівник лабораторною',
  'x.stepLevel': '1 · Рівень', 'x.stepType': '2 · Напрям', 'x.stepLab': '3 · Робота',
  'x.level': 'Рівень', 'x.levelHigh': 'Старша школа', 'x.levelUniversity': 'Університет',
  'x.stepClass': 'Клас', 'x.course.inorganic': 'Неорганічна хімія', 'x.course.organic': 'Органічна хімія',
  'x.topic': 'Тема', 'x.labCount': 'Робіт: {n}', 'x.labReady': 'Доступно на 3D-столі', 'x.labSoon': 'Готується',
  'x.labBack': '← Назад', 'x.chooseLab': 'Обрати роботу', 'x.startLab': 'Почати роботу',
  'x.labIntro': 'Оберіть рівень, розділ, тему й лабораторну роботу.',
  'x.nacl': 'Натрій хлорид 0,1 М', 'x.na2so4': 'Натрій сульфат 0,1 М', 'x.cuso4': 'Купрум(II) сульфат 0,1 М',
  'x.agno3': 'Аргентум нітрат 0,1 М', 'x.bacl2': 'Барій хлорид 0,1 М', 'x.unknown': 'Невідомий розчин',
  'x.labStart': 'Роботу розпочато. Спочатку надягніть окуляри; пляшки й реактиви стоять на столі.',
  'x.lab.ind1': 'Надягніть окуляри (кнопка над столом).|Налийте трохи з пляшки A в чистий стакан; повторіть із B та C.|Додайте до кожного стакана 2–3 краплі індикатора й порівняйте кольори.|Оберіть для кожної пляшки: кислота, луг або нейтральний розчин — і натисніть «Перевірити».',
  'x.lab.ind2': 'Надягніть окуляри й рукавички.|Налийте трохи з кожної пляшки в чистий стакан і перевірте універсальним індикатором або pH-метром.|Дві пляшки містять лужні розчини: додайте до кожної хлоридну кислоту; карбонат шипить.|Дві пляшки містять кислі розчини: сильна кислота має значно нижчий pH, ніж амонійна сіль.|Оберіть формулу для кожної пляшки й натисніть «Перевірити».',
  'x.lab.ind3': 'Надягніть окуляри й рукавички.|Виміряйте pH проби з кожної пляшки pH-метром; між пробами промивайте електрод.|Знайдіть пари: сильна й слабка кислота, сильна й слабка основа та дві солі, що гідролізуються.|Для 0,1 М оцтової кислоти Kₐ ≈ [H⁺]²/0,1; pKₐ = −log Kₐ.|Введіть формули та pKₐ й натисніть «Перевірити».',
  'x.lab.pre1': 'Надягніть окуляри.|Визначте, які два розчини містять йони, потрібні для кожного осаду.|Налийте трохи першого розчину в чистий стакан і додайте другий — із пляшки-крапельниці.|Одержіть синій Cu(OH)₂, білий AgCl і білий BaSO₄, кожен в окремому стакані.',
  'x.lab.pre2': 'Надягніть окуляри.|Налийте трохи з кожної пляшки в чистий стакан і додайте хлоридну кислоту; відзначте виділення газу.|Перевірте свіжі проби барій хлоридом і з’ясуйте, чи розчиняється осад у кислоті.|Перевірте свіжі проби аргентум нітратом.|Оберіть формулу для кожної пляшки й натисніть «Перевірити».',
  'x.lab.pre3': 'Надягніть окуляри й рукавички.|Розгляньте кольори розчинів у пляшках.|Перевірте пробу кожного розчину натрій гідроксидом і запишіть колір осаду.|Використайте барій хлорид, хлоридну кислоту й натрій сульфат для визначення аніонів та Pb²⁺/Ag⁺; змішуйте невідомі розчини між собою — йодид утворює забарвлені осади з Pb²⁺ та Ag⁺.|Оберіть формулу для кожної пляшки й натисніть «Перевірити».',
  'x.lab.ind1.done': 'Правильно: усі пляшки визначено.', 'x.lab.ind2.done': 'Правильно: усі п’ять розчинів визначено.',
  'x.lab.ind3.done': 'Правильно: усі шість розчинів і pKₐ визначено.', 'x.lab.pre1.done': 'Усі три осади одержано, кожен у своєму стакані.',
  'x.lab.pre2.done': 'Правильно: усі аніони визначено.', 'x.lab.pre3.done': 'Правильно: усі шість пляшок визначено.',
  'x.ansTitle': 'Ваша відповідь', 'x.ans_acid': 'кислота', 'x.ans_alkali': 'луг', 'x.ans_neutral': 'нейтральний розчин (вода)',
  'x.ansPka': 'pKₐ оцтової кислоти', 'x.ansCheck': 'Перевірити',
  'x.ansWrong': 'Ще ні: неправильних відповідей — {n}. Перевірте дослід і виправте їх.',
  'x.ansPkaOff': 'Речовини визначено правильно, але pKₐ неточне. Ще раз виміряйте pH слабкої кислоти.',
  'x.bottleL': 'Пляшка {l}',
  'x.procedure': 'Інструкції', 'x.instructions': 'Інструкції', 'x.actionLog': 'Журнал дій',
  'x.actionLogHelp': 'Професійний текстовий запис дій, вимірювань і спостережень. Скопіюйте його для порівняння й аналізу.',
  'x.studentInstructions': 'Інструкція для учня — виконуйте пронумеровані кроки',
  'x.watchDemo': 'Переглянути демонстрацію', 'x.guidedDemo': 'Покрокова демонстрація', 'x.startMyself': 'Виконати самостійно',
  'x.demoStart': 'Демо-режим', 'x.demoStop': 'Вийти з демо', 'x.demoNext': 'Наступний крок', 'x.demoRestart': 'Почати демонстрацію знову',
  'x.demoReady': 'Демо-режим готовий.', 'x.demoBegan': 'Покрокова демонстрація почалася. Стежте за виділеною інструкцією та обладнанням.',
  'x.demoRunning': 'Виконується крок {n} із {total}. Спостерігайте за столом і продовжуйте, коли будете готові.',
  'x.demoStepDone': 'Крок {n} із {total} завершено. Натисніть «Наступний крок», коли будете готові.',
  'x.demoDone': 'Усі кроки демонстрації завершено.',
  'x.copyLog': 'Копіювати журнал', 'x.copied': 'Скопійовано', 'x.logHeader': 'ЛАБОРАТОРНИЙ ЖУРНАЛ',
  'x.logExperiment': 'Дослід', 'x.logObjective': 'Мета', 'x.logStarted': 'Початок',
  'x.logSafety': 'ПРОФЕСІЙНІ СПОСТЕРЕЖЕННЯ І БЕЗПЕКА', 'x.logObservations': 'ХРОНОЛОГІЧНИЙ ЗАПИС',
  'x.logEmpty': 'Дій ще не записано.', 'x.logType.info': 'Дія', 'x.logType.obs': 'Спостереження',
  'x.logType.mistake': 'Безпека / відхилення', 'x.logType.success': 'Результат',
  'x.logSensory': 'Записуйте колір, прозорість, осад, бульбашки або газ, дим, полум’я і температуру. Не нюхайте посудину безпосередньо.',
  'x.ph': 'pH-метр', 'x.temp': 'Температура', 'x.bal': 'Ваги', 'x.nb': 'Лабораторний журнал',
  'x.beaker': 'Хімічний стакан', 'x.electrode': 'pH-електрод', 'x.rod': 'Скляна паличка', 'x.wash': 'Промивалка',
  'x.water': 'Дистильована вода', 'x.hcl': 'Хлоридна кислота', 'x.naoh': 'Натрій гідроксид',
  'x.hcl01': 'HCl 0,10 M', 'x.hcl001': 'HCl 0,010 M', 'x.acetic01': 'CH₃COOH 0,10 M',
  'x.goal': 'Мета', 'x.steps': 'Надіньте захисні окуляри. Додайте до HCl у стакані A рівно три краплі універсального індикатора й запишіть початковий колір.|Додавайте NaOH малими порціями, перемішуючи. Поблизу зеленої кінцевої точки додавайте по краплі; запишіть зміни кольору, кінцевий pH і температуру.',
  'x.title': 'Універсальний індикатор: кислоти й основи',
  'lab.acid.desc': 'Відпрацюйте контрольовану нейтралізацію і запишіть сім колірних діапазонів універсального індикатора.',
  'lab.acid.sensory': 'Зі зростанням pH очікуються червоний, оранжевий, жовтий, зелений, синій, індиго та фіолетовий кольори; розчин може нагріватися. Запах цих розбавлених розчинів не оцінюють.',
  'lab.acid.colourPoint': 'Після додавання загалом {ml} мл NaOH: pH {ph}; колір індикатора — {c}.',
  'lab.ph.title': 'Сила кислоти, концентрація та pH',
  'lab.ph.goal': 'Порівняти десятикратне розбавлення сильної кислоти та сильну і слабку кислоти однакової номінальної концентрації.',
  'lab.ph.desc': 'Виміряйте 0,10 M HCl, 0,010 M HCl і 0,10 M оцтову кислоту, правильно ополіскуючи електрод.',
  'lab.ph.steps': 'Надіньте окуляри. Перевірте етикетки: A — 75 мл 0,10 M HCl, B — 75 мл 0,010 M HCl, C — 75 мл 0,10 M CH₃COOH. Увімкніть pH-метр і зафіксуйте температуру.|Ополосніть електрод дистильованою водою, обережно промокніть без тертя й занурте чутливу частину та діафрагму в A, не торкаючись скла. Дочекайтеся стабільного показу; запишіть pH і температуру.|Підніміть електрод, ополосніть над раковиною, обережно промокніть, виміряйте B і запишіть стабільні значення.|Знову ополосніть і промокніть, виміряйте C, потім ополосніть і поверніть електрод у розчин для зберігання. Порівняйте вплив розбавлення та сили кислоти.',
  'lab.ph.start': 'Порівняння pH розпочато з підписаними порціями й вихідними пляшками: A = 75 мл 0,10 M HCl; B = 75 мл 0,010 M HCl; C = 75 мл 0,10 M CH₃COOH.',
  'lab.ph.done': 'Готово: усі три кислоти виміряно після правильного ополіскування; їхні значення pH можна порівняти.',
  'lab.ph.meterOn': 'pH-метр увімкнено. Перевірте актуальне двоточкове калібрування свіжими буферами й зафіксуйте температуру зразка.',
  'lab.ph.rinsed': 'Електрод ополоснуто дистильованою водою над раковиною; перенесенню зразка запобігли.',
  'lab.ph.read': 'pH-електрод вимірює стакан {v}.', 'lab.ph.readValue': 'Стакан {v}: стабільний pH = {ph}.',
  'lab.ph.sensory': 'Усі три зразки мають залишатися безбарвними й прозорими. Газу, диму, полум’я чи осаду не очікується; запах не оцінюють. Запишіть склад зразка, стабільний pH і температуру.',
  'lab.comb.title': 'Повне й неповне згоряння', 'lab.comb.goal': 'Пов’язати доступ кисню з кольором і чистотою метанового полум’я.',
  'lab.comb.desc': 'Порівняйте жовте кіптяве полум’я з коротким синім, змінюючи подачу повітря в пальник Бунзена.',
  'lab.comb.steps': 'Надіньте окуляри. Підніміть стулку витяжної шафи, увімкніть вентиляцію і тримайте пальник усередині.|Залиште повітряний отвір закритим і запаліть газ сірником. Спостерігайте жовте світне полум’я і кіптяву за нестачі кисню.|Відкрийте повітряний отвір. Порівняйте коротше синє полум’я: краще змішування з киснем робить згоряння повнішим і гарячішим.|Перекрийте газ. Запишіть обидва спостереження та рівняння CH₄ + 2O₂ → CO₂ + 2H₂O.',
  'lab.comb.start': 'Порівняння горіння розпочато у витяжній шафі: перед запалюванням перевіряють вентиляцію, пальник, подачу повітря і перекриття газу.',
  'lab.comb.done': 'Готово: умови жовтого й синього полум’я порівняно, газ безпечно перекрито.',
  'lab.comb.sensory': 'За закритого доступу повітря полум’я жовте, світне, прохолодніше й може утворювати чорну кіптяву; за відкритого — коротше, синє, гарячіше й чистіше. Якщо відчутний запах газу, перекрийте подачу і провітріть; не продовжуйте.'
});

/* Professional-practice demonstrations and copyable laboratory records. */
(() => {
  Object.assign(I18N.en, {
    'x.actionLogHelp': 'A professional-style plain-text record of actions, measurements and observations. Copy it for comparison and analysis.',
    'x.copyLog': 'Copy log', 'x.copied': 'Copied',
    'x.logHeader': 'LABORATORY RECORD', 'x.logExperiment': 'Experiment', 'x.logObjective': 'Objective', 'x.logStarted': 'Started',
    'x.logSafety': 'PROFESSIONAL OBSERVATION AND SAFETY NOTE', 'x.logObservations': 'TIMED RECORD', 'x.logEmpty': 'No actions recorded yet.',
    'x.logSensory': 'Record colour, clarity, precipitate, bubbles or gas, smoke, flame and temperature when relevant. Do not smell a vessel directly; waft only when specifically instructed and safe.',
    'x.logType.info': 'Action', 'x.logType.obs': 'Observation', 'x.logType.mistake': 'Safety / deviation', 'x.logType.success': 'Result',
    'x.steps': 'Check PPE and labels. Add exactly three drops of universal indicator to the 0.5 M hydrochloric acid in beaker A without touching the solution; record the initial colour.|Add 0.5 M sodium hydroxide in controlled portions while stirring. Near the green endpoint, add it dropwise; record each colour transition, final pH and any temperature change.',
    'lab.acid.desc': 'Practise controlled neutralisation and record the seven universal-indicator colour regions from strongly acidic to strongly alkaline.',
    'lab.acid.sensory': 'Expected: colour changes through red, orange, yellow, green, blue, indigo and violet as pH rises; neutralisation may warm the solution. These dilute solutions require no odour assessment and must not be deliberately smelled.',
    'lab.acid.colourPoint': 'After {ml} mL total NaOH: pH {ph}; indicator {c}.',
    'lab.ph.title': 'Acid strength, concentration and pH',
    'lab.ph.goal': 'Compare a tenfold dilution of a strong acid with a strong and weak acid at equal nominal concentration.',
    'lab.ph.desc': 'Measure 0.10 M HCl, 0.010 M HCl and 0.10 M acetic acid while using professional electrode-rinsing technique.',
    'lab.ph.steps': 'Put on goggles. Read the labels on the source bottles and prepared aliquots: A is 75 mL 0.10 M HCl, B is 75 mL 0.010 M HCl and C is 75 mL 0.10 M CH₃COOH. Confirm a current two-point calibration with fresh buffers appropriate to the acidic range; switch on and note temperature.|Rinse with distilled water, gently blot excess droplets without rubbing, then immerse both the sensing bulb and reference junction in A without touching the glass. Wait for stability; record pH and temperature.|Lift the electrode, rinse over the sink, gently blot, then measure B and record stable pH and temperature.|Rinse and gently blot again, measure C, then rinse and return the electrode to storage solution. Compare dilution and acid strength.',
    'lab.ph.start': 'pH comparison started with labelled aliquots and matching source bottles: A = 75 mL 0.10 M HCl; B = 75 mL 0.010 M HCl; C = 75 mL 0.10 M CH₃COOH.',
    'lab.ph.done': 'Complete: all three acids were measured after correct rinsing and their pH values can be compared.',
    'lab.ph.meterOn': 'The pH meter is on. Verify a current two-point calibration with fresh buffers appropriate to the expected acidic range and note sample temperature.',
    'lab.ph.rinsed': 'The electrode was rinsed over the sink with distilled water; carryover between samples was avoided.',
    'lab.ph.readValue': 'Beaker {v}: stable pH = {ph}.',
    'lab.ph.sensory': 'Expected: all three samples remain colourless and clear; their liquid levels are identified by the meniscus, not artificial dye. No gas, smoke, flame or precipitate is expected and no odour assessment is required. Record sample identity, stable pH and temperature.',
    'lab.comb.sensory': 'Expected: the closed-air flame is luminous yellow, cooler and may produce black soot/smoke; the open-air flame is shorter, blue, hotter and cleaner. Methane is odourless, but supplied laboratory gas is odorised for leak detection. If gas odour is detected, close the supply and ventilate; do not continue.',
    'lab.comb.start': 'Combustion comparison started in the fume cupboard: extraction, Bunsen burner, air inlet and gas shutoff will be checked before ignition.'
  });
  Object.assign(I18N.ru, {
    'x.actionLogHelp': 'Профессиональная текстовая запись действий, измерений и наблюдений. Скопируйте её для сравнения и анализа.',
    'x.copyLog': 'Копировать журнал', 'x.copied': 'Скопировано',
    'x.logHeader': 'ЛАБОРАТОРНЫЙ ЖУРНАЛ', 'x.logExperiment': 'Опыт', 'x.logObjective': 'Цель', 'x.logStarted': 'Начало',
    'x.logSafety': 'ПРОФЕССИОНАЛЬНЫЕ НАБЛЮДЕНИЯ И БЕЗОПАСНОСТЬ', 'x.logObservations': 'ХРОНОЛОГИЯ', 'x.logEmpty': 'Действия пока не записаны.',
    'x.logSensory': 'Записывайте цвет, прозрачность, осадок, пузырьки или газ, дым, пламя и температуру, когда это уместно. Не нюхайте сосуд напрямую; направляйте пары рукой только по специальному указанию и когда это безопасно.',
    'x.logType.info': 'Действие', 'x.logType.obs': 'Наблюдение', 'x.logType.mistake': 'Безопасность / отклонение', 'x.logType.success': 'Результат',
    'x.steps': 'Проверьте СИЗ и этикетки. Добавьте ровно три капли универсального индикатора к 0,5 М HCl в стакане A, не касаясь раствора; запишите исходный цвет.|Добавляйте 0,5 М NaOH небольшими порциями при перемешивании. Вблизи зелёной конечной точки добавляйте по каплям; записывайте смену цвета, конечный pH и изменение температуры.',
    'lab.acid.desc': 'Освойте контролируемую нейтрализацию и запишите семь цветовых областей универсального индикатора.',
    'lab.acid.sensory': 'Ожидается переход через красный, оранжевый, жёлтый, зелёный, синий, индиго и фиолетовый при росте pH; раствор может нагреваться. Запах этих разбавленных растворов не оценивают.',
    'lab.acid.colourPoint': 'После добавления всего {ml} мл NaOH: pH {ph}; цвет индикатора — {c}.',
    'lab.ph.title': 'Сила кислоты, концентрация и pH',
    'lab.ph.goal': 'Сравнить десятикратное разбавление сильной кислоты и сильную и слабую кислоты одинаковой номинальной концентрации.',
    'lab.ph.desc': 'Измерьте 0,10 М HCl, 0,010 М HCl и 0,10 М уксусную кислоту, правильно ополаскивая электрод.',
    'lab.ph.steps': 'Наденьте очки. Определите A как 0,10 М HCl, B как 0,010 М HCl, C как 0,10 М CH₃COOH. Включите pH-метр и дождитесь самопроверки.|Опустите электрод в A, не касаясь стекла. Дождитесь стабильного показания и запишите pH.|Поднимите электрод, ополосните над раковиной дистиллированной водой из промывалки, измерьте B и запишите стабильный pH.|Снова ополосните над раковиной, измерьте C и сравните влияние десятикратного разбавления и силы кислоты.',
    'lab.ph.start': 'Сравнение pH начато: подписанные аликвоты и исходные склянки; A = 75 мл 0,10 М HCl; B = 75 мл 0,010 М HCl; C = 75 мл 0,10 М CH₃COOH.',
    'lab.ph.done': 'Готово: три кислоты измерены после правильного ополаскивания; их pH можно сравнить.',
    'lab.ph.meterOn': 'pH-метр включён; во время самопроверки видны электрод и весь рабочий стол.',
    'lab.ph.rinsed': 'Электрод ополоснут дистиллированной водой над раковиной; перенос пробы исключён.',
    'lab.ph.readValue': 'Стакан {v}: стабильный pH = {ph}.',
    'lab.ph.sensory': 'Ожидается: все три раствора бесцветные и прозрачные; газа, дыма, пламени и осадка нет. Запах не оценивают. Записывают стабильный pH, состав раствора и температуру.',
    'lab.comb.sensory': 'При закрытом воздухе пламя жёлтое, светящееся, более холодное и может давать чёрную копоть/дым; при открытом — короче, синее, горячее и чище. Метан не имеет запаха, но лабораторный газ одорируют. При запахе газа перекройте подачу и проветрите; не продолжайте.',
    'lab.comb.start': 'Сравнение горения начато в вытяжном шкафу: до зажигания проверяются вытяжка, горелка, подача воздуха и перекрытие газа.'
  });
  Object.assign(I18N.et, {
    'x.actionLogHelp': 'Professionaalses vormis lihttekstiline tegevuste, mõõtmiste ja vaatluste kirje. Kopeeri see võrdlemiseks ja analüüsiks.',
    'x.copyLog': 'Kopeeri logi', 'x.copied': 'Kopeeritud',
    'x.logHeader': 'LABORIPÄEVIK', 'x.logExperiment': 'Katse', 'x.logObjective': 'Eesmärk', 'x.logStarted': 'Algus',
    'x.logSafety': 'PROFESSIONAALNE VAATLUS JA OHUTUS', 'x.logObservations': 'AJASTATUD KIRJE', 'x.logEmpty': 'Tegevusi pole veel salvestatud.',
    'x.logSensory': 'Märgi värvus, selgus, sade, mullid või gaas, suits, leek ja temperatuur. Ära nuusuta anumat otse; lehvita auru enda poole ainult selge juhise korral ja ohutult.',
    'x.logType.info': 'Tegevus', 'x.logType.obs': 'Vaatlus', 'x.logType.mistake': 'Ohutus / kõrvalekalle', 'x.logType.success': 'Tulemus',
    'x.steps': 'Kontrolli kaitsevahendeid ja silte. Lisa keeduklaasi A 0,5 M HCl lahusele täpselt kolm tilka universaalindikaatorit lahust puudutamata; märgi algvärvus.|Lisa segades 0,5 M NaOH väikeste portsjonitena. Rohelise lõpp-punkti lähedal lisa tilkhaaval; märgi värvimuutused, lõplik pH ja temperatuurimuutus.',
    'lab.acid.desc': 'Harjuta kontrollitud neutraliseerimist ning märgi universaalindikaatori seitse värvipiirkonda.',
    'lab.acid.sensory': 'pH tõustes on oodata punast, oranži, kollast, rohelist, sinist, indigot ja violetset; lahus võib soojeneda. Nende lahjendatud lahuste lõhna ei hinnata.',
    'lab.acid.colourPoint': 'Pärast kokku {ml} mL NaOH lisamist: pH {ph}; indikaatori värvus {c}.',
    'lab.ph.title': 'Happe tugevus, kontsentratsioon ja pH',
    'lab.ph.goal': 'Võrdle tugeva happe kümnekordset lahjendust ning sama nimikontsentratsiooniga tugevat ja nõrka hapet.',
    'lab.ph.desc': 'Mõõda 0,10 M HCl, 0,010 M HCl ja 0,10 M äädikhapet professionaalse elektroodi loputamisega.',
    'lab.ph.steps': 'Pane kaitseprillid ette. A on 0,10 M HCl, B on 0,010 M HCl ja C on 0,10 M CH₃COOH. Lülita pH-meeter sisse ja oota enesekontrolli.|Pane elektrood A-sse klaasi puudutamata. Oota stabiilset näitu ja kirjuta pH üles.|Tõsta elektrood välja, loputa kraanikausi kohal pesupudeli destilleeritud veega, mõõda B ja kirjuta stabiilne pH.|Loputa uuesti kraanikausi kohal, mõõda C ning võrdle kümnekordse lahjenduse ja happe tugevuse mõju.',
    'lab.ph.start': 'pH võrdlus algas märgistatud alikvootide ja lähtelahuse pudelitega: A = 75 mL 0,10 M HCl; B = 75 mL 0,010 M HCl; C = 75 mL 0,10 M CH₃COOH.',
    'lab.ph.done': 'Valmis: kolm hapet mõõdeti pärast korrektset loputust ja nende pH väärtusi saab võrrelda.',
    'lab.ph.meterOn': 'pH-meeter on sisse lülitatud; enesekontrolli ajal jäävad elektrood ja kogu töölaud nähtavaks.',
    'lab.ph.rinsed': 'Elektrood loputati kraanikausi kohal destilleeritud veega; proovide ülekandumine välditi.',
    'lab.ph.readValue': 'Keeduklaas {v}: stabiilne pH = {ph}.',
    'lab.ph.sensory': 'Kõik kolm proovi jäävad värvituks ja selgeks; gaasi, suitsu, leeki ega sadet pole. Lõhna ei hinnata. Olulised vaatlused on stabiilne pH, lahuse nimetus ja temperatuur.',
    'lab.comb.sensory': 'Suletud õhuavaga leek on kollane, helendav, jahedam ning võib tekitada musta tahma/suitsu; avatud õhuavaga leek on lühem, sinine, kuumem ja puhtam. Metaan on lõhnatu, kuid laborigaas on lekke tuvastamiseks lõhnastatud. Gaasilõhna korral sulge gaas ja tuuluta; ära jätka.',
    'lab.comb.start': 'Põlemise võrdlus algas tõmbekapis: enne süütamist kontrollitakse väljatõmmet, põletit, õhuava ja gaasi sulgemist.'
  });
})();

/* Include any keys introduced by later 3D extensions while preserving every
   Ukrainian override above. */
I18N.uk = Object.assign({}, I18N.en, I18N.uk);

/* K1.11–K1.13 course-lab extension.  These strings intentionally describe
   professional technique and safety, not merely the application controls. */
(function () {
  Object.assign(I18N.en, {
    'topic.bond': 'Bonding and physical properties',
    'x.cond': 'Low-voltage conductivity tester', 'x.condIn': 'Conductivity electrodes placed in beaker {v}.',
    'x.condB_off': 'stays dark', 'x.condB_faint': 'glows faintly', 'x.condB_dim': 'glows dimly', 'x.condB_bright': 'shines brightly',
    'x.condObs': 'Conductivity tester: the bulb {b}.', 'x.condRod': '{r}: the tester bulb {b}.',
    'x.ans_bright': 'bulb shines brightly', 'x.ans_faint': 'bulb glows faintly', 'x.ans_off': 'bulb stays dark',
    'x.observeFirst': 'Complete and record all {n} observations before checking the conclusion.', 'x.extinguishFirst': 'Extinguish the spirit lamp before recording the final conclusion.',
    'x.k111.title': 'K1.11 · Which substances conduct electricity?',
    'x.k111.goal': 'Compare dry sodium chloride, deionised water, sodium chloride solution and sucrose solution, then explain the results using mobile ions.',
    'x.k111.desc': 'Use a low-voltage lamp tester to connect conductivity with ions in solids and solutions.',
    'x.lab.k111': 'Put on goggles. Use only the low-voltage tester; begin with clean, dry electrodes.|Put two spatula loads of dry sodium chloride in beaker A—no water—and lower the electrodes into the crystals.|Pour about 30 mL of deionised water into B and test it. Pure water should leave the lamp dark; contamination may cause a faint glow.|Pour sodium chloride solution into C and test it. Rinse the electrodes with deionised water and blot them between samples.|Pour water into D, add sucrose, stir until dissolved, and test it. Rinse and blot the electrodes again.|Record the lamp response for every sample and select the conclusions.',
    'x.lab.k111.done': 'Correct. Solid sodium chloride has fixed ions; in solution its ions move and carry charge. Sucrose dissolves as neutral molecules. Ideally pure water conducts too weakly to light this tester, although dissolved impurities can produce a faint response.',
    'x.lab.k111.sensory': 'Record lamp brightness and whether each sample is a dry solid or a clear solution. No gas, flame, smoke, odour or colour change is expected.',
    'x.k111.row.dry': 'Dry sodium chloride', 'x.k111.row.water': 'Deionised water', 'x.k111.row.nacl': 'Sodium chloride solution', 'x.k111.row.sugar': 'Sucrose solution',
    'x.man.cond.t': 'Low-voltage conductivity tester', 'x.man.cond.app': 'Move the tester by its blue body and lower both graphite electrodes into the sample. The notebook records the lamp response.',
    'x.man.cond.real': 'Use an approved low-voltage classroom circuit. Switch it off between samples; rinse and blot the electrodes to prevent cross-contamination. Never use mains electricity.',
    'x.rod_cu': 'Copper rod', 'x.rod_al': 'Aluminium rod', 'x.rod_fe': 'Iron rod', 'x.rod_glass': 'Glass rod',
    'x.rigNote': 'Wax markers are 5, 10 and 15 cm from the brass hub. Test bending only while the rods are cold; then heat the hub and observe.',
    'x.bend': 'Test bending', 'x.rigTooHot': 'Do not touch or bend a rod after heating. Extinguish the lamp and allow the apparatus to cool.',
    'x.bendMetal': '{r} bends and stays bent: layers can slide while metallic bonding remains.', 'x.bendGlass': 'Cold glass is brittle and may snap rather than bend. Do not force it.',
    'x.rigHeat': 'The flame is correctly positioned under the hub; heating has begun.', 'x.rigCool': 'The hub is no longer being heated.',
    'x.waxObs': '{r}: the first wax marker ({d} cm from the hub) melted and fell after {t} s.', 'x.waxGlass': 'Glass rod: no wax marker melted during the observation period.',
    'x.ans_r1': '1st', 'x.ans_r2': '2nd', 'x.ans_r3': '3rd', 'x.ans_r4': 'Last / none',
    'x.k112.title': 'K1.12 · Metals: electrical, thermal and mechanical properties',
    'x.k112.goal': 'Compare copper, aluminium, iron and glass for electrical conductivity, heat transfer and cold bending; relate the evidence to structure and metallic bonding.',
    'x.k112.desc': 'Test cold rods first, then safely compare electrical and thermal conduction with a wax-marker rig.',
    'x.lab.k112': 'Put on goggles. Inspect the four cold rods and use Test bending before any heating; do not force the glass.|Touch each cold rod with both conductivity electrodes and record whether the lamp lights.|Open and light the spirit lamp with a match, then position its flame under the brass hub. Keep flammables away.|Observe the wax markers. Copper should transfer heat fastest, followed by aluminium and iron; glass should respond much more slowly.|Cap the spirit lamp to extinguish it. Do not touch the rig; allow real apparatus to cool before handling.|Rank the rods from fastest to slowest heat transfer and record your conclusion.',
    'x.lab.k112.done': 'Correct. Mobile electrons make metals good electrical conductors and contribute strongly to heat transport; lattice vibrations also transfer heat. Under these conditions copper conducts heat faster than aluminium, then iron, while glass is a brittle electrical and thermal insulator.',
    'x.lab.k112.sensory': 'Record lamp response, the order and time of falling wax markers, surface appearance and the cold bending result. Note the steady flame. Do not test a hot rod by touch.',
    'x.solv_water': 'Water', 'x.solv_ethanol': 'Ethanol', 'x.solv_acetone': 'Acetone',
    'x.evapObs': '{s} evaporated from the probe; the minimum reading was {d} °C below room temperature.',
    'x.ans_most': 'largest cooling', 'x.ans_middle': 'intermediate cooling', 'x.ans_least': 'smallest cooling',
    'x.k113.title': 'K1.13 · Evaporation and intermolecular forces',
    'x.k113.goal': 'Compare evaporative cooling by water, ethanol and acetone under equal conditions, considering both volatility and intermolecular attractions.',
    'x.k113.desc': 'Measure temperature drops as equal liquid films evaporate from three steel probes.',
    'x.lab.k113': 'Put on goggles. Ensure every flame and ignition source is off. In a real laboratory, use small quantities with the ventilation specified by the risk assessment.|Pour about 30 mL of water into A, ethanol into B and acetone into C.|Place T1 in A, T2 in B and T3 in C. Wait until the readings are stable and similar.|Remove all three probes and leave them exposed to the same airflow. Watch each liquid film evaporate and record the minimum temperature.|Rank the liquids by cooling under these conditions and explain the ranking using volatility as well as intermolecular attractions.',
    'x.lab.k113.done': 'Correct for the modelled equal conditions: acetone cools most, ethanol is intermediate and water cools least. Evaporation removes energy. Acetone is highly volatile and cannot hydrogen-bond to itself as a donor; ethanol and water form hydrogen-bonded liquids, with water having the more extensive network. The outcome depends on both evaporation rate and enthalpy of vaporisation.',
    'x.lab.k113.sensory': 'Record initial and minimum temperatures and evaporation time. All liquids are clear and colourless; no bubbles, smoke or flame should occur. Never smell solvents directly.',
  });
  Object.assign(I18N.ru, {
    'topic.bond': 'Химическая связь и физические свойства',
    'x.cond': 'Низковольтный тестер проводимости', 'x.condIn': 'Электроды тестера опущены в стакан {v}.',
    'x.condB_off': 'не светится', 'x.condB_faint': 'едва светится', 'x.condB_dim': 'светится тускло', 'x.condB_bright': 'светится ярко',
    'x.condObs': 'Тестер проводимости: лампа {b}.', 'x.condRod': '{r}: лампа тестера {b}.',
    'x.ans_bright': 'лампа светится ярко', 'x.ans_faint': 'лампа едва светится', 'x.ans_off': 'лампа не светится',
    'x.observeFirst': 'Сначала выполните и запишите все наблюдения: осталось {n}.', 'x.extinguishFirst': 'Погасите спиртовку перед окончательным выводом.',
    'x.k111.title': 'K1.11 · Какие вещества проводят электрический ток?',
    'x.k111.goal': 'Сравните сухой хлорид натрия, деионизированную воду, раствор хлорида натрия и раствор сахарозы, а затем объясните результаты наличием подвижных ионов.',
    'x.k111.desc': 'Свяжите электропроводность твёрдых веществ и растворов с наличием подвижных ионов при помощи низковольтного лампового тестера.',
    'x.lab.k111': 'Наденьте защитные очки. Используйте только низковольтный тестер; начните с чистых сухих электродов.|Поместите две порции сухого хлорида натрия в стакан A без воды и опустите электроды в кристаллы.|Налейте около 30 мл деионизированной воды в B и проверьте её. Чистая вода не должна зажечь лампу; примеси могут дать слабое свечение.|Налейте раствор хлорида натрия в C и проверьте его. Между пробами промывайте электроды деионизированной водой и промокайте насухо.|Налейте воду в D, добавьте сахарозу, перемешайте до растворения и проверьте. Снова промойте и промокните электроды.|Запишите реакцию лампы для каждой пробы и выберите выводы.',
    'x.lab.k111.done': 'Верно. В кристалле хлорида натрия ионы закреплены, а в растворе они движутся и переносят заряд. Сахароза растворяется в виде нейтральных молекул. Идеально чистая вода проводит слишком слабо для этой лампы, хотя примеси могут вызвать слабое свечение.',
    'x.lab.k111.sensory': 'Запишите яркость лампы и состояние каждой пробы: сухое твёрдое вещество или прозрачный раствор. Газа, пламени, дыма, запаха или изменения цвета не ожидается.',
    'x.k111.row.dry': 'Сухой хлорид натрия', 'x.k111.row.water': 'Деионизированная вода', 'x.k111.row.nacl': 'Раствор хлорида натрия', 'x.k111.row.sugar': 'Раствор сахарозы',
    'x.man.cond.t': 'Низковольтный тестер проводимости', 'x.man.cond.app': 'Перемещайте тестер за синий корпус и опустите оба графитовых электрода в пробу. Реакция лампы попадёт в журнал.',
    'x.man.cond.real': 'Используйте разрешённую низковольтную учебную цепь. Выключайте её между пробами; промывайте и промокайте электроды, чтобы избежать переноса вещества. Никогда не используйте сетевое напряжение.',
    'x.rod_cu': 'Медный стержень', 'x.rod_al': 'Алюминиевый стержень', 'x.rod_fe': 'Железный стержень', 'x.rod_glass': 'Стеклянный стержень',
    'x.rigNote': 'Восковые метки расположены в 5, 10 и 15 см от латунного центра. Проверяйте изгиб только на холодных стержнях; затем нагрейте центр и наблюдайте.',
    'x.bend': 'Проверить изгиб', 'x.rigTooHot': 'Не касайтесь и не сгибайте стержень после нагревания. Погасите спиртовку и дайте установке остыть.',
    'x.bendMetal': '{r} сгибается и сохраняет форму: слои могут смещаться, не разрушая металлическую связь.', 'x.bendGlass': 'Холодное стекло хрупкое и может сломаться вместо изгибания. Не прикладывайте силу.',
    'x.rigHeat': 'Пламя правильно расположено под центром; нагревание началось.', 'x.rigCool': 'Центр больше не нагревается.',
    'x.waxObs': '{r}: первая восковая метка ({d} см от центра) расплавилась и упала через {t} с.', 'x.waxGlass': 'Стеклянный стержень: за время наблюдения ни одна восковая метка не расплавилась.',
    'x.ans_r1': '1-й', 'x.ans_r2': '2-й', 'x.ans_r3': '3-й', 'x.ans_r4': 'Последний / не произошло',
    'x.k112.title': 'K1.12 · Электрические, тепловые и механические свойства металлов',
    'x.k112.goal': 'Сравните медь, алюминий, железо и стекло по электропроводности, теплопередаче и изгибу в холодном состоянии; свяжите результаты со строением и металлической связью.',
    'x.k112.desc': 'Сначала проверьте холодные стержни, затем безопасно сравните электрическую и тепловую проводимость на установке с восковыми метками.',
    'x.lab.k112': 'Наденьте очки. Осмотрите четыре холодных стержня и до нагревания нажмите «Проверить изгиб» для каждого; не прикладывайте силу к стеклу.|Коснитесь каждого холодного стержня обоими электродами тестера и запишите, загорается ли лампа.|Откройте и зажгите спиртовку спичкой, затем расположите пламя под латунным центром. Уберите легковоспламеняющиеся вещества.|Наблюдайте за восковыми метками. Быстрее всего тепло должна передавать медь, затем алюминий и железо; стекло реагирует намного медленнее.|Накройте спиртовку колпачком. Не касайтесь установки; реальному прибору дайте остыть.|Расположите стержни от самого быстрого к самому медленному по передаче тепла и запишите вывод.',
    'x.lab.k112.done': 'Верно. Подвижные электроны обеспечивают электропроводность металлов и вносят большой вклад в перенос тепла; тепло также передаётся колебаниями решётки. В этих условиях медь проводит тепло быстрее алюминия, затем идёт железо, а стекло является хрупким электрическим и тепловым изолятором.',
    'x.lab.k112.sensory': 'Запишите реакцию лампы, порядок и время падения восковых меток, вид поверхности и результат изгиба холодного образца. Отметьте устойчивое пламя. Не проверяйте горячий стержень на ощупь.',
    'x.solv_water': 'Вода', 'x.solv_ethanol': 'Этанол', 'x.solv_acetone': 'Ацетон',
    'x.evapObs': '{s} испарился с датчика; минимальная температура была на {d} °C ниже комнатной.',
    'x.ans_most': 'наибольшее охлаждение', 'x.ans_middle': 'среднее охлаждение', 'x.ans_least': 'наименьшее охлаждение',
    'x.k113.title': 'K1.13 · Испарение и межмолекулярные взаимодействия',
    'x.k113.goal': 'Сравните охлаждение при испарении воды, этанола и ацетона в одинаковых условиях, учитывая летучесть и межмолекулярные взаимодействия.',
    'x.k113.desc': 'Измерьте падение температуры при испарении одинаковых плёнок жидкости с трёх стальных датчиков.',
    'x.lab.k113': 'Наденьте очки. Убедитесь, что все источники пламени и зажигания выключены. В реальной лаборатории используйте малые количества и предусмотренную оценкой риска вентиляцию.|Налейте около 30 мл воды в A, этанола в B и ацетона в C.|Поместите T1 в A, T2 в B и T3 в C. Дождитесь устойчивых и близких показаний.|Выньте все три датчика и оставьте их при одинаковом движении воздуха. Наблюдайте испарение плёнки и запишите минимальную температуру.|Расположите жидкости по величине охлаждения и объясните порядок летучестью и межмолекулярными взаимодействиями.',
    'x.lab.k113.done': 'Верно для смоделированных одинаковых условий: сильнее всего охлаждает ацетон, затем этанол, слабее всего — вода. Испарение поглощает энергию. Ацетон очень летуч и не образует водородные связи между своими молекулами как донор; этанол и вода образуют водородные связи, причём у воды сеть более развита. Результат зависит и от скорости испарения, и от энтальпии парообразования.',
    'x.lab.k113.sensory': 'Запишите начальную и минимальную температуры и время испарения. Все жидкости прозрачны и бесцветны; пузырьков, дыма или пламени быть не должно. Никогда не нюхайте растворители непосредственно.'
  });
  Object.assign(I18N.et, {
    'topic.bond': 'Keemiline side ja füüsikalised omadused',
    'x.cond': 'Madalpingeline juhtivustester', 'x.condIn': 'Juhtivuselektroodid asetati keeduklaasi {v}.',
    'x.condB_off': 'ei sütti', 'x.condB_faint': 'hõõgub vaevu', 'x.condB_dim': 'hõõgub tuhmilt', 'x.condB_bright': 'särab eredalt',
    'x.condObs': 'Juhtivustester: lamp {b}.', 'x.condRod': '{r}: testeri lamp {b}.',
    'x.ans_bright': 'lamp särab eredalt', 'x.ans_faint': 'lamp hõõgub vaevu', 'x.ans_off': 'lamp ei sütti',
    'x.observeFirst': 'Tee ja salvesta enne järelduse kontrollimist kõik vaatlused; puudu on {n}.', 'x.extinguishFirst': 'Kustuta piirituslamp enne lõpliku järelduse salvestamist.',
    'x.k111.title': 'K1.11 · Millised ained juhivad elektrit?',
    'x.k111.goal': 'Võrdle kuiva naatriumkloriidi, deioniseeritud vett, naatriumkloriidi lahust ja sahharoosilahust ning selgita tulemusi liikuvate ioonidega.',
    'x.k111.desc': 'Seosta madalpingelise lambitesteri abil tahkiste ja lahuste elektrijuhtivus liikuvate ioonidega.',
    'x.lab.k111': 'Pane kaitseprillid ette. Kasuta ainult madalpingelist testrit; alusta puhaste ja kuivade elektroodidega.|Pane kaks spaatlitäit kuiva naatriumkloriidi keeduklaasi A ilma veeta ja suru elektroodid kristallidesse.|Vala B-sse umbes 30 mL deioniseeritud vett ja kontrolli seda. Puhas vesi ei peaks lampi süütama; lisandid võivad põhjustada nõrga helenduse.|Vala C-sse naatriumkloriidi lahust ja kontrolli seda. Loputa elektroode proovide vahel deioniseeritud veega ning kuivata tupsutades.|Vala D-sse vett, lisa sahharoosi, sega lahustumiseni ja kontrolli. Loputa ja kuivata elektroodid uuesti.|Pane iga proovi lambi reaktsioon kirja ja vali järeldused.',
    'x.lab.k111.done': 'Õige. Tahkes naatriumkloriidis on ioonid paigal, lahuses saavad need liikuda ja laengut kanda. Sahharoos lahustub neutraalsete molekulidena. Ideaalselt puhas vesi juhib selle lambi süütamiseks liiga nõrgalt, kuigi lisandid võivad anda nõrga helenduse.',
    'x.lab.k111.sensory': 'Pane kirja lambi heledus ja see, kas proov on kuiv tahkis või selge lahus. Gaasi, leeki, suitsu, lõhna ega värvimuutust ei ole oodata.',
    'x.k111.row.dry': 'Kuiv naatriumkloriid', 'x.k111.row.water': 'Deioniseeritud vesi', 'x.k111.row.nacl': 'Naatriumkloriidi lahus', 'x.k111.row.sugar': 'Sahharoosilahus',
    'x.man.cond.t': 'Madalpingeline juhtivustester', 'x.man.cond.app': 'Liiguta testrit sinisest korpusest ja kasta mõlemad grafiitelektroodid proovi. Lambi reaktsioon salvestatakse päevikusse.',
    'x.man.cond.real': 'Kasuta heakskiidetud madalpingelist õpperinget. Lülita see proovide vahel välja ning loputa ja kuivata elektroodid, et vältida ristsaastumist. Ära kunagi kasuta võrgupinget.',
    'x.rod_cu': 'Vaskvarras', 'x.rod_al': 'Alumiiniumvarras', 'x.rod_fe': 'Raudvarras', 'x.rod_glass': 'Klaasvarras',
    'x.rigNote': 'Vahamärgid asuvad messingist keskmest 5, 10 ja 15 cm kaugusel. Katseta painutamist ainult külmade varrastega; seejärel kuumuta keskosa ja jälgi.',
    'x.bend': 'Katseta painutamist', 'x.rigTooHot': 'Ära puuduta ega painuta varrast pärast kuumutamist. Kustuta lamp ja lase seadmel jahtuda.',
    'x.bendMetal': '{r} paindub ja jääb paindunuks: kihid saavad nihkuda, samal ajal kui metalliline side säilib.', 'x.bendGlass': 'Külm klaas on habras ja võib paindumise asemel murduda. Ära rakenda jõudu.',
    'x.rigHeat': 'Leek on õigesti keskosa all; kuumutamine algas.', 'x.rigCool': 'Keskosa enam ei kuumutata.',
    'x.waxObs': '{r}: esimene vahamärk ({d} cm keskmest) sulas ja kukkus {t} s pärast.', 'x.waxGlass': 'Klaasvarras: vaatlusaja jooksul ei sulanud ükski vahamärk.',
    'x.ans_r1': '1.', 'x.ans_r2': '2.', 'x.ans_r3': '3.', 'x.ans_r4': 'Viimane / ei toimunud',
    'x.k112.title': 'K1.12 · Metallide elektrilised, soojuslikud ja mehaanilised omadused',
    'x.k112.goal': 'Võrdle vase, alumiiniumi, raua ja klaasi elektrijuhtivust, soojusülekannet ning külmalt painutamist; seosta tulemused ehituse ja metallilise sidemega.',
    'x.k112.desc': 'Katseta esmalt külmi vardaid, seejärel võrdle vahamärkidega seadmel ohutult elektri- ja soojusjuhtivust.',
    'x.lab.k112': 'Pane prillid ette. Uuri nelja külma varrast ja kasuta enne kuumutamist igaühe puhul nuppu „Katseta painutamist”; ära rakenda klaasile jõudu.|Puuduta iga külma varrast testeri mõlema elektroodiga ja märgi, kas lamp süttib.|Ava ja süüta piirituslamp tikuga ning aseta leek messingist keskosa alla. Hoia tuleohtlikud ained eemal.|Jälgi vahamärke. Vask peaks soojust kõige kiiremini edasi kandma, seejärel alumiinium ja raud; klaas reageerib palju aeglasemalt.|Kata piirituslamp korgiga. Ära puuduta seadet; päris seadmel lase enne käsitsemist jahtuda.|Järjesta vardad soojusülekande kiiruse järgi ja kirjuta järeldus.',
    'x.lab.k112.done': 'Õige. Liikuvad elektronid annavad metallidele elektrijuhtivuse ja kannavad olulisel määral soojust; soojust edastavad ka võrevõnkumised. Neis tingimustes juhib vask soojust kiiremini kui alumiinium, seejärel raud, samal ajal kui klaas on habras elektri- ja soojusisolaator.',
    'x.lab.k112.sensory': 'Pane kirja lambi reaktsioon, vahamärkide kukkumise järjekord ja aeg, pinna välimus ning külma proovi painutamise tulemus. Märgi stabiilne leek. Ära kontrolli kuuma varrast puudutades.',
    'x.solv_water': 'Vesi', 'x.solv_ethanol': 'Etanool', 'x.solv_acetone': 'Atsetoon',
    'x.evapObs': '{s} aurustus sondilt; minimaalne näit oli toatemperatuurist {d} °C madalam.',
    'x.ans_most': 'suurim jahutus', 'x.ans_middle': 'keskmine jahutus', 'x.ans_least': 'väikseim jahutus',
    'x.k113.title': 'K1.13 · Aurustumine ja molekulidevahelised jõud',
    'x.k113.goal': 'Võrdle vee, etanooli ja atsetooni aurustumisel tekkivat jahutust samades tingimustes, arvestades lenduvust ja molekulidevahelisi jõude.',
    'x.k113.desc': 'Mõõda temperatuuri langust, kui võrdsed vedelikukiled aurustuvad kolmelt terassondilt.',
    'x.lab.k113': 'Pane prillid ette. Veendu, et kõik leegid ja süüteallikad on kustutatud. Päris laboris kasuta väikseid koguseid ja riskihinnangus määratud ventilatsiooni.|Vala umbes 30 mL vett A-sse, etanooli B-sse ja atsetooni C-sse.|Aseta T1 A-sse, T2 B-sse ja T3 C-sse. Oota, kuni näidud on stabiilsed ja sarnased.|Võta kõik kolm sondi välja ja jäta need ühesuguse õhuvoolu kätte. Jälgi vedelikukile aurustumist ja märgi minimaalne temperatuur.|Järjesta vedelikud jahutuse järgi ning selgita järjestust nii lenduvuse kui ka molekulidevaheliste jõududega.',
    'x.lab.k113.done': 'Õige modelleeritud võrdsetes tingimustes: kõige rohkem jahutab atsetoon, etanool on vahepealne ja vesi jahutab kõige vähem. Aurustumine võtab energiat. Atsetoon on väga lenduv ega saa enda molekulidega doonorina vesiniksidemeid moodustada; etanool ja vesi moodustavad vesiniksidemeid ning vee võrgustik on ulatuslikum. Tulemus sõltub nii aurustumiskiirusest kui ka aurustumisentalpiast.',
    'x.lab.k113.sensory': 'Pane kirja alg- ja miinimumtemperatuur ning aurustumisaeg. Kõik vedelikud on selged ja värvitud; mulle, suitsu ega leeki ei tohiks tekkida. Ära nuusuta lahusteid otse.'
  });
  Object.assign(I18N.uk, {
    'topic.bond': 'Хімічний зв’язок і фізичні властивості',
    'x.cond': 'Низьковольтний тестер провідності', 'x.condIn': 'Електроди тестера занурено у склянку {v}.',
    'x.condB_off': 'не світиться', 'x.condB_faint': 'ледь світиться', 'x.condB_dim': 'світиться тьмяно', 'x.condB_bright': 'світиться яскраво',
    'x.condObs': 'Тестер провідності: лампа {b}.', 'x.condRod': '{r}: лампа тестера {b}.',
    'x.ans_bright': 'лампа світиться яскраво', 'x.ans_faint': 'лампа ледь світиться', 'x.ans_off': 'лампа не світиться',
    'x.observeFirst': 'Спочатку виконайте й запишіть усі спостереження: залишилося {n}.', 'x.extinguishFirst': 'Загасіть спиртівку перед остаточним висновком.',
    'x.k111.title': 'K1.11 · Які речовини проводять електричний струм?',
    'x.k111.goal': 'Порівняйте сухий натрій хлорид, деіонізовану воду, розчин натрій хлориду та розчин сахарози й поясніть результат рухливими йонами.',
    'x.k111.desc': 'Пов’яжіть електропровідність твердих речовин і розчинів із наявністю рухливих йонів.',
    'x.lab.k111': 'Надягніть окуляри. Використовуйте лише низьковольтний тестер; електроди мають бути чистими й сухими.|Покладіть дві порції сухого натрій хлориду у склянку A без води та занурте електроди в кристали.|Налийте приблизно 30 мл деіонізованої води у B і перевірте. Чиста вода не повинна засвітити лампу; домішки можуть дати слабке світіння.|Налийте розчин натрій хлориду у C і перевірте. Між пробами промивайте електроди деіонізованою водою та промокайте.|Налийте воду у D, додайте сахарозу, перемішайте до розчинення й перевірте. Знову промийте та промокніть електроди.|Запишіть реакцію лампи для кожної проби та виберіть висновки.',
    'x.lab.k111.done': 'Правильно. У кристалі натрій хлориду йони закріплені, а в розчині рухаються й переносять заряд. Сахароза розчиняється нейтральними молекулами. Ідеально чиста вода проводить надто слабко для цієї лампи, хоча домішки можуть спричинити слабке світіння.',
    'x.lab.k111.sensory': 'Запишіть яскравість лампи та стан зразка. Газу, полум’я, диму, запаху чи зміни кольору не очікується.',
    'x.k111.row.dry': 'Сухий натрій хлорид', 'x.k111.row.water': 'Деіонізована вода', 'x.k111.row.nacl': 'Розчин натрій хлориду', 'x.k111.row.sugar': 'Розчин сахарози',
    'x.man.cond.t': 'Низьковольтний тестер провідності', 'x.man.cond.app': 'Переміщуйте тестер за синій корпус і занурте обидва графітові електроди у пробу. Реакція лампи потрапить у журнал.',
    'x.man.cond.real': 'Користуйтеся дозволеним низьковольтним колом. Вимикайте між пробами, промивайте й промокайте електроди. Ніколи не використовуйте мережеву напругу.',
    'x.rod_cu': 'Мідний стрижень', 'x.rod_al': 'Алюмінієвий стрижень', 'x.rod_fe': 'Залізний стрижень', 'x.rod_glass': 'Скляна паличка',
    'x.rigNote': 'Воскові мітки розміщено за 5, 10 і 15 см від центра. Перевіряйте згинання лише до нагрівання.', 'x.bend': 'Перевірити згинання',
    'x.rigTooHot': 'Не торкайтеся й не згинайте нагрітий стрижень. Загасіть спиртівку й дайте приладу охолонути.',
    'x.bendMetal': '{r} згинається і зберігає форму: шари можуть зміщуватися без руйнування металічного зв’язку.', 'x.bendGlass': 'Холодне скло крихке й може зламатися замість згинання. Не прикладайте силу.',
    'x.rigHeat': 'Полум’я розташоване під центром; нагрівання почалося.', 'x.rigCool': 'Центр більше не нагрівається.',
    'x.waxObs': '{r}: перша воскова мітка ({d} см від центра) розплавилася й упала через {t} с.', 'x.waxGlass': 'Скляна паличка: за час спостереження віск не розплавився.',
    'x.ans_r1': '1-й', 'x.ans_r2': '2-й', 'x.ans_r3': '3-й', 'x.ans_r4': 'Останній / не відбулося',
    'x.k112.title': 'K1.12 · Електричні, теплові й механічні властивості металів',
    'x.k112.goal': 'Порівняйте мідь, алюміній, залізо і скло за електропровідністю, передаванням тепла та згинанням у холодному стані.',
    'x.k112.desc': 'Спочатку перевірте холодні стрижні, потім безпечно порівняйте провідність на установці з восковими мітками.',
    'x.lab.k112': 'Надягніть окуляри. До нагрівання натисніть «Перевірити згинання» для кожного холодного стрижня; не прикладайте сили до скла.|Торкніться кожного холодного стрижня обома електродами тестера й запишіть, чи світиться лампа.|Відкрийте й запаліть спиртівку сірником, поставте полум’я під латунний центр. Приберіть легкозаймисті речовини.|Спостерігайте воскові мітки: найшвидше тепло має передавати мідь, потім алюміній і залізо; скло — значно повільніше.|Накрийте спиртівку ковпачком. Не торкайтеся установки; реальному приладу дайте охолонути.|Розташуйте стрижні від найшвидшого до найповільнішого передавання тепла й запишіть висновок.',
    'x.lab.k112.done': 'Правильно. Рухливі електрони забезпечують електропровідність металів і значною мірою переносять тепло; тепло також передається коливаннями ґратки. За цих умов порядок: мідь, алюміній, залізо; скло є крихким електричним і тепловим ізолятором.',
    'x.lab.k112.sensory': 'Запишіть реакцію лампи, порядок і час падіння воску, вигляд поверхні та результат згинання холодного зразка. Не перевіряйте температуру дотиком.',
    'x.solv_water': 'Вода', 'x.solv_ethanol': 'Етанол', 'x.solv_acetone': 'Ацетон',
    'x.evapObs': '{s} випарувався із зонда; мінімальна температура була на {d} °C нижча за кімнатну.',
    'x.ans_most': 'найбільше охолодження', 'x.ans_middle': 'середнє охолодження', 'x.ans_least': 'найменше охолодження',
    'x.k113.title': 'K1.13 · Випаровування і міжмолекулярні взаємодії',
    'x.k113.goal': 'Порівняйте охолодження під час випаровування води, етанолу й ацетону за однакових умов, ураховуючи леткість і міжмолекулярні взаємодії.',
    'x.k113.desc': 'Виміряйте падіння температури під час випаровування однакових плівок рідини зі сталевих зондів.',
    'x.lab.k113': 'Надягніть окуляри. Вимкніть усі джерела займання. У реальній лабораторії використовуйте малі кількості й вентиляцію за оцінкою ризику.|Налийте приблизно 30 мл води у A, етанолу у B та ацетону у C.|Помістіть T1 у A, T2 у B і T3 у C. Дочекайтеся стабільних близьких показів.|Вийміть усі три зонди й залиште за однакового руху повітря. Спостерігайте випаровування плівки та запишіть мінімальну температуру.|Розташуйте рідини за величиною охолодження й поясніть результат леткістю та міжмолекулярними взаємодіями.',
    'x.lab.k113.done': 'Правильно для змодельованих однакових умов: найбільше охолоджує ацетон, далі етанол, найменше — вода. Випаровування забирає енергію. Ацетон дуже леткий і не утворює між власними молекулами водневих зв’язків як донор; етанол і вода утворюють водневі зв’язки, причому у воді мережа розвиненіша. Результат залежить і від швидкості випаровування, і від ентальпії пароутворення.',
    'x.lab.k113.sensory': 'Запишіть початкові та мінімальні температури й час випаровування. Рідини прозорі й безбарвні; бульбашок, диму чи полум’я бути не повинно. Не нюхайте розчинники безпосередньо.',
  });
})();

// Bench inspection and spill controls share the same four supported languages.
(() => {
  const rows = {
    full: ['Beaker {v} is full; excess liquid has spilled onto the bench.', 'Keeduklaas {v} on täis; liigne vedelik voolas lauale.', 'Стакан {v} полон; избыток жидкости пролился на стол.', 'Склянка {v} повна; надлишок рідини пролився на стіл.'],
    sampleInspect: ['Inspect sample', 'Uuri proovi', 'Исследовать пробу', 'Дослідити пробу'],
    sampleRefresh: ['Refresh', 'Värskenda', 'Обновить', 'Оновити'],
    sampleLiquid: ['Liquid sample', 'Vedel proov', 'Жидкая проба', 'Рідка проба'],
    sampleSolid: ['Solid residue', 'Tahke jääk', 'Твёрдый остаток', 'Твердий залишок'],
    sampleEmpty: ['Empty vessel', 'Tühi anum', 'Пустой сосуд', 'Порожня посудина'],
    sampleComponents: ['Analytical totals and concentrations (including any precipitate)', 'Aine üldkogused ja kontsentratsioonid (ka sade)', 'Общие количества и концентрации (включая осадок)', 'Загальні кількості та концентрації (включно з осадом)'],
    sampleSolvents: ['Organic solvent amounts', 'Orgaaniliste lahustite kogused', 'Количество органических растворителей', 'Кількість органічних розчинників'],
    sampleIndicators: ['Indicators', 'Indikaatorid', 'Индикаторы', 'Індикатори'],
    cleanSpills: ['Clean liquid spills', 'Korista vedelikuleke', 'Убрать пролитую жидкость', 'Прибрати пролиту рідину'],
    spillStatus: ['Spilled: {v} mL · Collected waste: {w} mL', 'Lekkinud: {v} mL · Kogutud jäätmed: {w} mL', 'Пролито: {v} мл · Собрано отходов: {w} мл', 'Пролито: {v} мл · Зібрано відходів: {w} мл'],
    spillCleaned: ['Collected {v} mL of spilled liquid as waste; the trial is unchanged.', 'Koguti {v} mL lekkinud vedelikku jäätmeteks; katse jätkub.', 'Собрано {v} мл пролитой жидкости; опыт продолжается.', 'Зібрано {v} мл пролитої рідини; дослід триває.'],
    closeCap: ['Close bottle cap', 'Sulge pudeli kork', 'Закрыть крышку бутылки', 'Закрити кришку пляшки'],
    openCap: ['Open bottle cap', 'Ava pudeli kork', 'Открыть крышку бутылки', 'Відкрити кришку пляшки']
  };
  for (const [index, lang] of ['en', 'et', 'ru', 'uk'].entries()) for (const [key, values] of Object.entries(rows)) I18N[lang]['x.' + key] = values[index];
})();

// Keep new phase strings after legacy language fallback blocks.
(() => {
  const rows = {
    solubilityUnknown: ['Solubility is not modelled for these solvent or temperature conditions.', 'Nendel lahusti- või temperatuuritingimustel lahustuvust ei modelleerita.', 'Растворимость при этих условиях растворителя или температуры не моделируется.', 'Розчинність за цих умов розчинника або температури не моделюється.'],
    phaseUnknown: ['Liquid layers are not modelled for this solvent combination.', 'Selle lahustite kombinatsiooni vedelikukihte ei modelleerita.', 'Слои для этой смеси растворителей не моделируются.', 'Шари для цієї суміші розчинників не моделюються.'],
    phaseSingle: ['One liquid phase', 'Üks vedelfaas', 'Одна жидкая фаза', 'Одна рідка фаза'],
    phaseSeparated: ['Two separated liquid phases', 'Kaks eraldunud vedelfaasi', 'Две разделённые жидкие фазы', 'Дві розділені рідкі фази'],
    phaseSeparating: ['Dispersed liquid phases; allow to separate', 'Hajutatud vedelfaasid; lase eralduda', 'Жидкие фазы перемешаны; дайте им разделиться', 'Рідкі фази перемішані; дайте їм розділитися'],
    phaseBottom: ['Bottom', 'All', 'Снизу', 'Знизу'],
    phaseTop: ['Top', 'Ülal', 'Сверху', 'Зверху'],
    agclSettled: ['AgCl: settled white precipitate', 'AgCl: settinud valge sade', 'AgCl: осевший белый осадок', 'AgCl: осілий білий осад'],
    agclSuspended: ['AgCl: white precipitate in suspension', 'AgCl: valge sade suspensioonis', 'AgCl: белый осадок во взвеси', 'AgCl: білий осад у зависі'],
    shakeSample: ['Shake sample', 'Loksuta proovi', 'Встряхнуть пробу', 'Струсити пробу']
  };
  for (const [index, lang] of ['en', 'et', 'ru', 'uk'].entries()) for (const [key, values] of Object.entries(rows)) I18N[lang]['x.' + key] = values[index];
})();

// K3-11 and mounted separator controls.
(() => {
 const rows = {
  "k311.title": [
    "K3-11 · Salt in water and hexane",
    "K3-11 · Sool vees ja heksaanis",
    "K3-11 · Соль в воде и гексане",
    "K3-11 · Сіль у воді та гексані"
  ],
  "k311.goal": [
    "Compare equal salt doses in two solvents and explain the result using polarity and ion hydration.",
    "Võrdle võrdseid soolakoguseid kahes lahustis ning selgita tulemust polaarsuse ja ioonide hüdratatsiooni abil.",
    "Сравните равные навески соли в двух растворителях и объясните результат полярностью и гидратацией ионов.",
    "Порівняйте рівні наважки солі у двох розчинниках і поясніть результат полярністю та гідратацією іонів."
  ],
  "k311.desc": [
    "A measured bench comparison with solvent blanks, solid residue and an evidence-based conclusion.",
    "Mõõdetav katse lahusti nullproovide, tahke jäägi ja tõenduspõhise järeldusega.",
    "Опыт с холостыми пробами растворителей, твёрдым остатком и выводом по наблюдениям.",
    "Дослід із холостими пробами розчинників, твердим залишком і висновком за спостереженнями."
  ],
  "k311.steps": [
    "Wear goggles, switch on the hood fan and keep flames away from hexane.|Predict which solvent dissolves ionic NaCl. Keep solvent volume, salt mass, temperature and stirring comparable.|A contains 40 mL water; B contains 40 mL hexane at 22 °C. Record the solvent blanks before adding salt.|Use the spatula and balance to deliver 0.50 g NaCl to each (accepted: 0.45–0.55 g). Let all grains land.|Stir each sample comparably. Wait until the salt in water has dissolved; inspect the solid remaining in hexane.|Record the comparison. Choose the supported conclusion: polar water hydrates Na⁺ and Cl⁻; nonpolar hexane does not. Reset to repeat.",
    "Pane kaitseprillid ette, lülita tõmbekapi ventilaator sisse ja hoia leegid heksaanist eemal.|Ennusta, kumb lahusti lahustab ioonilist NaCl. Hoia lahusti ruumala, soola mass, temperatuur ja segamine võrreldavad.|A-s on 40 mL vett; B-s 40 mL heksaani temperatuuril 22 °C. Salvesta lahustite nullproovid enne soola lisamist.|Lisa spaatli ja kaalu abil kummassegi 0,50 g NaCl (lubatud 0,45–0,55 g). Lase teradel põhja langeda.|Sega mõlemat võrreldavalt. Oota soola lahustumist vees; vaata heksaani jäävat tahket soola.|Salvesta võrdlus ja vali põhjendatud järeldus: polaarne vesi hüdreerib Na⁺ ja Cl⁻ ioone; mittepolaarne heksaan ei hüdreeri. Kordamiseks lähtesta.",
    "Наденьте очки, включите вытяжку и уберите пламя от гексана.|Предскажите, какой растворитель растворит ионный NaCl. Сравнивайте при равных объёмах, массе соли, температуре и перемешивании.|В A — 40 мл воды; в B — 40 мл гексана при 22 °C. Запишите холостые пробы до добавления соли.|Шпателем и весами отмерьте по 0,50 г NaCl (допуск 0,45–0,55 г). Дождитесь оседания всех крупинок.|Одинаково перемешайте пробы. Дождитесь растворения соли в воде; рассмотрите остаток в гексане.|Запишите сравнение и выберите вывод: полярная вода гидратирует Na⁺ и Cl⁻; неполярный гексан — нет. Сбросьте опыт для повтора.",
    "Надягніть окуляри, увімкніть витяжку й віддаліть полум’я від гексану.|Передбачте, який розчинник розчинить йонний NaCl. Порівнюйте за рівних об’ємів, маси солі, температури й перемішування.|В A — 40 мл води; у B — 40 мл гексану при 22 °C. Запишіть холості проби до додавання солі.|Шпателем і терезами відміряйте по 0,50 г NaCl (допуск 0,45–0,55 г). Дочекайтеся осідання всіх крупинок.|Однаково перемішайте проби. Дочекайтеся розчинення солі у воді; розгляньте залишок у гексані.|Запишіть порівняння та виберіть висновок: полярна вода гідратує Na⁺ і Cl⁻; неполярний гексан — ні. Скиньте дослід для повтору."
  ],
  "k311.start": [
    "K3-11 reference comparison started: A water, B hexane; record blanks first.",
    "K3-11 võrdlus algas: A vesi, B heksaan; esmalt salvesta nullproovid.",
    "Начато сравнение K3-11: A вода, B гексан; сначала запишите холостые пробы.",
    "Розпочато порівняння K3-11: A вода, B гексан; спочатку запишіть холості проби."
  ],
  "k311.done": [
    "Comparison and conclusion verified. This NaCl reference does not predict every substance’s solubility.",
    "Võrdlus ja järeldus kontrollitud. See NaCl näidiskatse ei ennusta kõigi ainete lahustuvust.",
    "Сравнение и вывод проверены. Этот пример с NaCl не предсказывает растворимость всех веществ.",
    "Порівняння й висновок перевірено. Цей приклад із NaCl не передбачає розчинність усіх речовин."
  ],
  "k311.sensory": [
    "Observe dissolved material and solid residue; never smell or ignite hexane.",
    "Vaata lahustumist ja tahket jääki; ära nuusuta ega süüta heksaani.",
    "Наблюдайте растворение и твёрдый остаток; не нюхайте и не поджигайте гексан.",
    "Спостерігайте розчинення й твердий залишок; не нюхайте й не підпалюйте гексан."
  ],
  "k311.blank": [
    "Record solvent blanks",
    "Salvesta lahustite nullproovid",
    "Записать холостые пробы",
    "Записати холості проби"
  ],
  "k311.compare": [
    "Record comparison",
    "Salvesta võrdlus",
    "Записать сравнение",
    "Записати порівняння"
  ],
  "k311.row.outcome": [
    "Which conclusion fits your observations?",
    "Milline järeldus sobib vaatlustega?",
    "Какой вывод соответствует наблюдениям?",
    "Який висновок відповідає спостереженням?"
  ],
  "k311.option.water": [
    "Water hydrates the salt ions.",
    "Vesi hüdreerib soola ioone.",
    "Вода гидратирует ионы соли.",
    "Вода гідратує йони солі."
  ],
  "k311.option.hexane": [
    "Nonpolar hexane dissolves more.",
    "Mittepolaarne heksaan lahustab rohkem.",
    "Неполярный гексан растворяет больше.",
    "Неполярний гексан розчиняє більше."
  ],
  "k311.option.same": [
    "Both solvents dissolve the same amount.",
    "Mõlemad lahustid lahustavad sama koguse.",
    "Оба растворителя растворяют одинаковое количество.",
    "Обидва розчинники розчиняють однакову кількість."
  ],
  "k311.measurement": [
    "{v}: {volume} mL · {temp} °C · added {dose} g · dissolved {dissolved} g · residue {residue} g",
    "{v}: {volume} mL · {temp} °C · lisatud {dose} g · lahustunud {dissolved} g · jääk {residue} g",
    "{v}: {volume} мл · {temp} °C · добавлено {dose} г · растворено {dissolved} г · остаток {residue} г",
    "{v}: {volume} мл · {temp} °C · додано {dose} г · розчинено {dissolved} г · залишок {residue} г"
  ],
  "k311.notReady": [
    "Record blanks first. Use 40 mL of each pure solvent, 0.45–0.55 g salt each, 22 ± 2 °C (within 1 °C of each other), and wait for water to dissolve its dose.",
    "Salvesta esmalt nullproovid. Kasuta kumbagi puhast lahustit 40 mL, soola 0,45–0,55 g, temperatuuri 22 ± 2 °C (erinevus kuni 1 °C) ning oota soola lahustumist vees.",
    "Сначала запишите холостые пробы. Нужно по 40 мл чистых растворителей и 0,45–0,55 г соли, 22 ± 2 °C (разница до 1 °C); дождитесь растворения соли в воде.",
    "Спочатку запишіть холості проби. Потрібно по 40 мл чистих розчинників і 0,45–0,55 г солі, 22 ± 2 °C (різниця до 1 °C); дочекайтеся розчинення солі у воді."
  ],
  "k311.safety": [
    "Wear goggles and switch on the hood fan.",
    "Pane kaitseprillid ette ja lülita tõmbekapi ventilaator sisse.",
    "Наденьте очки и включите вытяжку.",
    "Надягніть окуляри й увімкніть витяжку."
  ],
  "sepOpen": [
    "Open separator stopcock",
    "Ava jaotuslehtri kraan",
    "Открыть кран воронки",
    "Відкрити кран лійки"
  ],
  "sepClose": [
    "Close separator stopcock",
    "Sulge jaotuslehtri kraan",
    "Закрыть кран воронки",
    "Закрити кран лійки"
  ],
  "sepOn": [
    "open",
    "avatud",
    "открыт",
    "відкритий"
  ],
  "sepOff": [
    "closed",
    "suletud",
    "закрыт",
    "закритий"
  ],
  "sepStatus": [
    "Sample: {v} / {cap} mL · Stopcock {state}",
    "Proov: {v} / {cap} mL · Kraan {state}",
    "Проба: {v} / {cap} мл · Кран {state}",
    "Проба: {v} / {cap} мл · Кран {state}"
  ],
  "sepReceiver": [
    "Place beaker {v} under outlet",
    "Aseta keeduklaas {v} väljalaske alla",
    "Поставить стакан {v} под выход",
    "Поставити склянку {v} під вихід"
  ],
  "sepHelp": [
    "Pour into the top opening. Let layers settle, then open the stopcock. It closes at the interface; change receiver before reopening. Layer tint is a guide, not natural solvent colour.",
    "Vala ülemisse avasse. Lase kihtidel eralduda ja ava kraan. Kraan sulgub piirpinnal; vaheta vastuvõtuanum enne uuesti avamist. Kihi toon on abimärgis, mitte lahusti loomulik värvus.",
    "Налейте через верх. Дождитесь разделения слоёв и откройте кран. На границе фаз он закроется; замените приёмник перед повторным открытием. Цвет слоёв условный.",
    "Налийте через верх. Дочекайтеся розділення шарів і відкрийте кран. На межі фаз він закриється; замініть приймач перед повторним відкриттям. Колір шарів умовний."
  ],
  "sepUnsupported": [
    "Reference model: water with hexane or DCM and aqueous NaCl only. Other solutes, indicators, solids and mixed organic solvents cannot be separated here.",
    "Näidismudel: vesi heksaani või DCM-iga ja NaCl vesilahus. Muid lahustunud aineid, indikaatoreid, tahkiseid ega orgaaniliste lahustite segusid siin ei eraldata.",
    "Модель: вода с гексаном или ДХМ и водный NaCl. Другие вещества, индикаторы, твёрдые частицы и смеси органических растворителей здесь не разделяются.",
    "Модель: вода з гексаном або ДХМ і водний NaCl. Інші речовини, індикатори, тверді частинки й суміші органічних розчинників тут не розділяються."
  ],
  "sepEmptyFirst": [
    "Empty the separator into labelled receivers before returning it.",
    "Tühjenda jaotuslehter märgistatud anumatesse enne tagasipanekut.",
    "Слейте пробу в подписанные приёмники перед возвратом воронки.",
    "Злийте пробу в підписані приймачі перед поверненням лійки."
  ],
  "sepNotReady": [
    "Place a beaker below the outlet, stop moving the funnel and allow supported layers to settle.",
    "Aseta keeduklaas väljalaske alla, lõpeta lehtri liigutamine ja lase toetatud kihtidel eralduda.",
    "Поставьте стакан под выход, прекратите движение воронки и дождитесь разделения поддерживаемых фаз.",
    "Поставте склянку під вихід, припиніть рух лійки й дочекайтеся розділення підтримуваних фаз."
  ],
  "sepBoundary": [
    "Collected lower phase {phase} into {v}. Stopcock closed at the phase boundary; change receiver.",
    "Alumine faas {phase} koguti anumasse {v}. Kraan sulgus faaside piirpinnal; vaheta anumat.",
    "Нижняя фаза {phase} собрана в {v}. Кран закрыт на границе фаз; смените приёмник.",
    "Нижня фаза {phase} зібрана в {v}. Кран закрито на межі фаз; змініть приймач."
  ]
};
 for (const [index, lang] of ["en", "et", "ru", "uk"].entries()) for (const [key, values] of Object.entries(rows)) I18N[lang]["x." + key] = values[index];
})();

(() => {
 const rows={sepWaste:['Collect separator sample as waste','Kogu jaotuslehtri proov jäätmeteks','Собрать пробу из воронки в отходы','Зібрати пробу з лійки у відходи'],sepWasteCollected:['Collected separator sample: {v} mL of waste.','Jaotuslehtrist koguti {v} mL jäätmeid.','Из воронки собрано {v} мл отходов.','Із лійки зібрано {v} мл відходів.']};
 for(const [i,lang] of ['en','et','ru','uk'].entries()) for(const [key,values] of Object.entries(rows)) I18N[lang]['x.'+key]=values[i];
})();

// Evidence-first K3-11 and independent copper hydroxide observations.
(() => {
 const rows = {
  "k311.hypothesisTitle": [
    "Your prediction before adding salt",
    "Sinu ennustus enne soola lisamist",
    "Ваш прогноз до добавления соли",
    "Ваш прогноз до додавання солі"
  ],
  "k311.predict": [
    "Which solvent will dissolve more NaCl?",
    "Kumb lahusti lahustab rohkem NaCl?",
    "Какой растворитель растворит больше NaCl?",
    "Який розчинник розчинить більше NaCl?"
  ],
  "k311.reason": [
    "Why? Write 8–500 characters.",
    "Miks? Kirjuta 8–500 tähemärki.",
    "Почему? Напишите 8–500 символов.",
    "Чому? Напишіть 8–500 символів."
  ],
  "k311.saveHypothesis": [
    "Save prediction",
    "Salvesta ennustus",
    "Сохранить прогноз",
    "Зберегти прогноз"
  ],
  "k311.hypothesisLocked": [
    "Prediction saved and locked",
    "Ennustus salvestatud ja lukustatud",
    "Прогноз сохранён и закреплён",
    "Прогноз збережено й зафіксовано"
  ],
  "k311.savedAt": [
    "Recorded at {t} s, before salt delivery.",
    "Salvestatud ajal {t} s, enne soola lisamist.",
    "Записано на {t} с, до переноса соли.",
    "Записано на {t} с, до перенесення солі."
  ],
  "k311.hypothesisFirst": [
    "Save a prediction and reason with clean solvent blanks before delivering any salt. If salt was already delivered, reset and retry; an incorrect prediction is welcome.",
    "Salvesta ennustus ja põhjendus puhaste lahustitega enne soola lisamist. Kui sool on juba lisatud, lähtesta ja proovi uuesti; vale ennustus on lubatud.",
    "Сохраните прогноз и объяснение на чистых растворителях до переноса соли. Если соль уже добавлена, начните заново; ошибочный прогноз допустим.",
    "Збережіть прогноз і пояснення на чистих розчинниках до перенесення солі. Якщо сіль уже додано, почніть заново; помилковий прогноз допустимий."
  ],
  "k311.hypothesisSaved": [
    "Prediction: {prediction} Reason: {reason}",
    "Ennustus: {prediction} Põhjendus: {reason}",
    "Прогноз: {prediction} Объяснение: {reason}",
    "Прогноз: {prediction} Пояснення: {reason}"
  ],
  "k311.predictionSupported": [
    "Your recorded comparison supports your prediction. Use the measured amounts to justify the conclusion.",
    "Salvestatud võrdlus toetab sinu ennustust. Põhjenda järeldust mõõdetud kogustega.",
    "Записанное сравнение подтверждает ваш прогноз. Обоснуйте вывод измеренными количествами.",
    "Записане порівняння підтверджує ваш прогноз. Обґрунтуйте висновок виміряними кількостями."
  ],
  "k311.predictionRevised": [
    "Your recorded comparison differs from your prediction. Revise your explanation using the measured amounts; the original prediction stays in the notebook.",
    "Salvestatud võrdlus erineb sinu ennustusest. Muuda selgitust mõõdetud koguste põhjal; algne ennustus jääb päevikusse.",
    "Сравнение отличается от вашего прогноза. Пересмотрите объяснение по измерениям; исходный прогноз остаётся в журнале.",
    "Порівняння відрізняється від вашого прогнозу. Перегляньте пояснення за вимірюваннями; початковий прогноз залишається в журналі."
  ],
  "k311.explainTitle": [
    "Explain your recorded result",
    "Selgita salvestatud tulemust",
    "Объясните записанный результат",
    "Поясніть записаний результат"
  ],
  "k311.view.water": [
    "Ion hydration",
    "Ioonide hüdratatsioon",
    "Гидратация ионов",
    "Гідратація йонів"
  ],
  "k311.view.hexane": [
    "Nonpolar solvent",
    "Mittepolaarne lahusti",
    "Неполярный растворитель",
    "Неполярний розчинник"
  ],
  "k311.view.hbond": [
    "Water–water bonds",
    "Vee molekulide vahel",
    "Связи между молекулами воды",
    "Зв’язки між молекулами води"
  ],
  "k311.diagram.water": [
    "Hydration: water oxygen faces Na+, water hydrogen faces Cl−. Dashed lines show ion–dipole attractions.",
    "Hüdratatsioon: vee hapnik on Na+ ja vesinik Cl− poole. Katkendjooned näitavad iooni-dipooli tõmmet.",
    "Гидратация: кислород воды обращён к Na+, водород — к Cl−. Пунктир показывает ион-дипольное притяжение.",
    "Гідратація: кисень води спрямований до Na+, водень — до Cl−. Пунктир показує йон-дипольне притягання."
  ],
  "k311.diagram.hexane": [
    "Nonpolar hexane molecules above an ionic NaCl solid; no water hydration shell.",
    "Mittepolaarsed heksaani molekulid ioonilise NaCl tahkise kohal; vee hüdratatsioonikihti pole.",
    "Неполярные молекулы гексана над твёрдым ионным NaCl; водной гидратной оболочки нет.",
    "Неполярні молекули гексану над твердим йонним NaCl; водної гідратної оболонки немає."
  ],
  "k311.diagram.hbond": [
    "A hydrogen bond from a water hydrogen to another water oxygen, distinct from the covalent O–H bonds.",
    "Vesinikside vee vesiniku ja teise vee hapniku vahel, eraldi kovalentsetest O–H sidemetest.",
    "Водородная связь между водородом одной молекулы воды и кислородом другой; она отличается от ковалентных O–H.",
    "Водневий зв’язок між воднем однієї молекули води й киснем іншої; він відрізняється від ковалентних O–H."
  ],
  "k311.explain.water": [
    "In your recorded A sample the salt dissolved. Polar water orients Oδ− toward Na⁺ and Hδ+ toward Cl⁻: ion–dipole hydration stabilises dispersed ions. NaCl is an ionic lattice, not separate NaCl molecules.",
    "Salvestatud A-proovis sool lahustus. Polaarses vees on Oδ− Na⁺ ja Hδ+ Cl⁻ poole: iooni-dipooli hüdratatsioon stabiliseerib lahustunud ioone. NaCl on ioonvõre, mitte eraldi NaCl molekulid.",
    "В записанной пробе A соль растворилась. Полярная вода направляет Oδ− к Na⁺, Hδ+ к Cl⁻: ион-дипольная гидратация стабилизирует ионы. NaCl — ионная решётка, а не отдельные молекулы NaCl.",
    "У записаній пробі A сіль розчинилася. Полярна вода спрямовує Oδ− до Na⁺, Hδ+ до Cl⁻: йон-дипольна гідратація стабілізує йони. NaCl — йонна ґратка, а не окремі молекули NaCl."
  ],
  "k311.explain.hexane": [
    "Your B sample retained solid NaCl. Nonpolar hexane does not provide water-like ion hydration. The reference model treats NaCl dissolution in pure hexane as negligible; it is not a universal rule for every solute.",
    "B-proovi jäi tahke NaCl. Mittepolaarne heksaan ei hüdreeri ioone nagu vesi. Näidismudel käsitleb NaCl lahustumist puhtas heksaanis tühisena; see ei ole kõigi ainete üldreegel.",
    "В пробе B остался твёрдый NaCl. Неполярный гексан не гидратирует ионы подобно воде. Модель считает растворение NaCl в чистом гексане пренебрежимо малым; это не общее правило для всех веществ.",
    "У пробі B залишився твердий NaCl. Неполярний гексан не гідратує йони подібно до води. Модель вважає розчинення NaCl у чистому гексані нехтовно малим; це не загальне правило для всіх речовин."
  ],
  "k311.explain.hbond": [
    "Water molecules also form hydrogen bonds with each other. Solid lines show covalent O–H bonds; the dashed H⋯O line is intermolecular. For the NaCl result above, use ion–dipole hydration rather than calling all attractions hydrogen bonds.",
    "Vee molekulid moodustavad ka omavahel vesiniksidemeid. Pidevjooned on kovalentsed O–H sidemed, katkendlik H⋯O on molekulide vahel. NaCl tulemuse selgitamisel kasuta iooni-dipooli hüdratatsiooni, mitte ära nimeta kõiki tõmbeid vesiniksidemeteks.",
    "Молекулы воды также образуют водородные связи друг с другом. Сплошные линии — ковалентные O–H; пунктир H⋯O — межмолекулярная связь. Результат с NaCl объясняйте ион-дипольной гидратацией, не называя все взаимодействия водородными связями.",
    "Молекули води також утворюють водневі зв’язки між собою. Суцільні лінії — ковалентні O–H; пунктир H⋯O — міжмолекулярний зв’язок. Результат із NaCl пояснюйте йон-дипольною гідратацією, не називаючи всі взаємодії водневими зв’язками."
  ],
  "k311.schematic": [
    "Schematic explanation, not to scale or particle count. Read the actual amounts above.",
    "Selgitav skeem; mõõtkava ega osakeste arv ei ole tegelik. Tegelikud kogused on ülal.",
    "Схема: масштаб и число частиц условные. Реальные количества приведены выше.",
    "Схема: масштаб і число частинок умовні. Реальні кількості наведено вище."
  ],
  "k311.evidenceChanged": [
    "The sample conditions changed. Restore the controlled comparison and record it again to use this explanation.",
    "Proovi tingimused muutusid. Taasta kontrollitud võrdlus ja salvesta uuesti, et kasutada selgitust.",
    "Условия пробы изменились. Восстановите контролируемое сравнение и запишите его снова для объяснения.",
    "Умови проби змінилися. Відновіть контрольоване порівняння й запишіть його знову для пояснення."
  ],
  "k311.source": [
    "Reference: OpenStax · Electrolytes",
    "Allikas: OpenStax · Elektrolüüdid",
    "Источник: OpenStax · Электролиты",
    "Джерело: OpenStax · Електроліти"
  ],
  "cuoh2Settled": [
    "Cu(OH)₂: settled blue precipitate",
    "Cu(OH)₂: settinud sinine sade",
    "Cu(OH)₂: осевший синий осадок",
    "Cu(OH)₂: осілий синій осад"
  ],
  "cuoh2Suspended": [
    "Cu(OH)₂: blue precipitate in suspension",
    "Cu(OH)₂: sinine sade suspensioonis",
    "Cu(OH)₂: синий осадок во взвеси",
    "Cu(OH)₂: синій осад у зависі"
  ]
};
 for (const [i,lang] of ["en","et","ru","uk"].entries()) for (const [key,values] of Object.entries(rows)) I18N[lang]["x."+key]=values[i];
})();

for (const [lang, step] of Object.entries({en:'Predict which solvent dissolves ionic NaCl and save your prediction with a reason before delivering salt. Keep volume, mass, temperature and stirring comparable.',et:'Ennusta, kumb lahusti lahustab ioonilist NaCl, ning salvesta ennustus ja põhjendus enne soola lisamist. Hoia ruumala, mass, temperatuur ja segamine võrreldavad.',ru:'Предскажите растворимость ионного NaCl и сохраните прогноз с объяснением до переноса соли. Сравнивайте при равных объёмах, массе, температуре и перемешивании.',uk:'Передбачте розчинність йонного NaCl і збережіть прогноз із поясненням до перенесення солі. Порівнюйте за рівних об’ємів, маси, температури й перемішування.'})) { const steps=I18N[lang]['x.k311.steps'].split('|'); steps[1]=step; I18N[lang]['x.k311.steps']=steps.join('|'); }

// Native copper-cycle lab and controlled repeat investigations.
(() => {const rows={
  "course.general": [
    "K1 · General chemistry",
    "K1 · Üldine keemia",
    "K1 · Общая химия",
    "K1 · Загальна хімія"
  ],
  "copper.title": [
    "K1-17 · Copper precipitate and acid recovery",
    "K1-17 · Vasksade ja lahustamine happega",
    "K1-17 · Осадок меди и растворение кислотой",
    "K1-17 · Осад міді й розчинення кислотою"
  ],
  "copper.goal": [
    "Investigate ion reactions with matched controls, then explain precipitation and acid redissolution with net ionic equations (K1-18).",
    "Uuri ioonreaktsioone võrdlusproovidega ning selgita sadenemist ja happes lahustumist taandatud ioonvõrranditega (K1-18).",
    "Исследуйте реакции ионов с контрольной пробой и объясните осаждение и растворение кислотой сокращёнными ионными уравнениями (K1-18).",
    "Дослідіть реакції йонів із контрольною пробою й поясніть осадження та розчинення кислотою скороченими йонними рівняннями (K1-18)."
  ],
  "copper.desc": [
    "A new measured investigation: matched copper samples, a no-base control, a blue precipitate and acid recovery.",
    "Uus mõõdetav katse: võrdsed vaseproovid, aluseta kontrollproov, sinine sade ja happega lahustamine.",
    "Измеряемый опыт: одинаковые пробы меди, контроль без щёлочи, синий осадок и растворение кислотой.",
    "Вимірюваний дослід: однакові проби міді, контроль без лугу, синій осад і розчинення кислотою."
  ],
  "copper.steps": [
    "Wear goggles and gloves. A and B each contain 20 mL of 0.10 M CuSO₄ with 0.010 M HCl, so both start identically and clear.|Record both baselines before dosing. B is the no-added-base control. Use clean pipettes between reagents.|Add 10.0 mL water to B and 10.0 mL 0.50 M NaOH to A. Both now contain 30 mL. Observe the blue Cu(OH)₂ precipitate only in A.|Record the precipitate and control comparison. Let A settle or shake it to distinguish sediment from dissolved copper.|Add 12.0 mL water to B and 12.0 mL 0.50 M HCl to A. Both now contain 42 mL. Mix and observe A until the precipitate redissolves.|Record acid recovery and the control. Choose both net ionic equations from the evidence, then check your answers. Start over clears the samples and evidence.",
    "Pane kaitseprillid ja kindad. A-s ja B-s on kummaski 20 mL 0,10 M CuSO₄ koos 0,010 M HCl-ga: algtingimused on võrdsed ja lahused selged.|Salvesta mõlema algseis enne doseerimist. B on lisatud aluseta kontrollproov. Kasuta eri reaktiivide jaoks puhtaid pipette.|Lisa B-sse 10,0 mL vett ja A-sse 10,0 mL 0,50 M NaOH. Mõlemas on nüüd 30 mL. Vaata sinist Cu(OH)₂ sadet ainult A-s.|Salvesta sademe ja kontrolli võrdlus. Lase A-l settida või loksuta, et eristada sadet lahustunud vasest.|Lisa B-sse 12,0 mL vett ja A-sse 12,0 mL 0,50 M HCl. Mõlemas on nüüd 42 mL. Sega ja jälgi A-d, kuni sade lahustub.|Salvesta happes lahustumine ja kontroll. Vali tõendite põhjal mõlemad taandatud ioonvõrrandid ja kontrolli vastust. Lähtestamine kustutab proovid ja vaatlused.",
    "Наденьте очки и перчатки. В A и B по 20 мл 0,10 M CuSO₄ с 0,010 M HCl: обе пробы одинаковые и прозрачные.|Запишите исходное состояние обеих проб до дозирования. B — контроль без добавленной щёлочи. Используйте чистые пипетки для разных реагентов.|Добавьте 10,0 мл воды в B и 10,0 мл 0,50 M NaOH в A. В обеих пробах теперь 30 мл. Наблюдайте синий осадок Cu(OH)₂ только в A.|Запишите сравнение осадка с контролем. Дайте A отстояться или встряхните, чтобы отличить осадок от растворённой меди.|Добавьте 12,0 мл воды в B и 12,0 мл 0,50 M HCl в A. В обеих пробах теперь 42 мл. Перемешайте и дождитесь растворения осадка в A.|Запишите растворение кислотой и контроль. Выберите оба сокращённых ионных уравнения по наблюдениям и проверьте ответы. Сброс очищает пробы и записи.",
    "Надягніть окуляри й рукавички. В A і B по 20 мл 0,10 M CuSO₄ з 0,010 M HCl: обидві проби однакові та прозорі.|Запишіть початковий стан обох проб до дозування. B — контроль без доданого лугу. Використовуйте чисті піпетки для різних реагентів.|Додайте 10,0 мл води в B і 10,0 мл 0,50 M NaOH в A. В обох пробах тепер 30 мл. Спостерігайте синій осад Cu(OH)₂ лише в A.|Запишіть порівняння осаду з контролем. Дайте A відстоятися або струсіть, щоб відрізнити осад від розчиненої міді.|Додайте 12,0 мл води в B і 12,0 мл 0,50 M HCl в A. В обох пробах тепер 42 мл. Перемішайте й дочекайтеся розчинення осаду в A.|Запишіть розчинення кислотою та контроль. Виберіть обидва скорочені йонні рівняння за спостереженнями й перевірте відповіді. Скидання очищає проби й записи."
  ],
  "copper.start": [
    "New K1-17 investigation: record matched acidified copper baselines, precipitation and acid recovery.",
    "Uus K1-17 katse: salvesta võrdsed happelised vaseproovid, sadenemine ja happes lahustumine.",
    "Новый опыт K1-17: запишите одинаковые подкисленные пробы меди, осаждение и растворение кислотой.",
    "Новий дослід K1-17: запишіть однакові підкислені проби міді, осадження й розчинення кислотою."
  ],
  "copper.done": [
    "Copper-cycle evidence and both net ionic equations verified.",
    "Vasekatse vaatlused ja mõlemad taandatud ioonvõrrandid on kontrollitud.",
    "Наблюдения цикла меди и оба сокращённых ионных уравнения проверены.",
    "Спостереження циклу міді й обидва скорочені йонні рівняння перевірено."
  ],
  "copper.sensory": [
    "Observe blue solid, settling/resuspension and its disappearance after acid. A blue solution alone is not proof of a precipitate.",
    "Vaata sinist tahkist, settimist, loksutamist ja happe toimel kadumist. Sinine lahus üksi ei tõesta sadet.",
    "Наблюдайте синий твёрдый осадок, оседание, взмучивание и исчезновение после кислоты. Синий раствор сам по себе не доказывает наличие осадка.",
    "Спостерігайте синій твердий осад, осідання, скаламучування й зникнення після кислоти. Синій розчин сам собою не доводить наявність осаду."
  ],
  "copper.ppe": [
    "Wear goggles and gloves before recording reagent trials.",
    "Pane enne reaktiivikatsete salvestamist kaitseprillid ja kindad.",
    "Наденьте очки и перчатки перед записью опытов с реагентами.",
    "Надягніть окуляри й рукавички перед записом дослідів із реагентами."
  ],
  "copper.notReady": [
    "Follow the staged procedure and matched volumes. Record both baselines, then the precipitate/control, then acid recovery/control. Keep B free of NaOH and other reagents. Reset to retry an incorrect setup.",
    "Järgi etappe ja võrdseid ruumalasid. Salvesta algseis, seejärel sade/kontroll ja siis happes lahustumine/kontroll. Ära lisa B-sse NaOH-d ega muid reaktiive. Vale seadistuse korral lähtesta.",
    "Соблюдайте этапы и равные объёмы. Запишите исходные пробы, затем осадок/контроль, затем растворение/контроль. Не добавляйте в B NaOH или другие реагенты. При ошибке сбросьте опыт.",
    "Дотримуйтеся етапів і рівних об’ємів. Запишіть початкові проби, потім осад/контроль, потім розчинення/контроль. Не додавайте в B NaOH або інші реагенти. За помилки скиньте дослід."
  ],
  "copper.record.baseline": [
    "Record matched baselines",
    "Salvesta võrdsed algproovid",
    "Записать исходные пробы",
    "Записати початкові проби"
  ],
  "copper.record.positive": [
    "Record precipitate and control",
    "Salvesta sade ja kontroll",
    "Записать осадок и контроль",
    "Записати осад і контроль"
  ],
  "copper.record.dissolved": [
    "Record acid recovery and control",
    "Salvesta happes lahustumine ja kontroll",
    "Записать растворение и контроль",
    "Записати розчинення й контроль"
  ],
  "copper.stage.baseline": [
    "Baseline",
    "Algseis",
    "Исходная проба",
    "Початкова проба"
  ],
  "copper.stage.positive": [
    "After base / water control",
    "Pärast alust / veekontroll",
    "После щёлочи / водный контроль",
    "Після лугу / водний контроль"
  ],
  "copper.stage.dissolved": [
    "After acid / water control",
    "Pärast hapet / veekontroll",
    "После кислоты / водный контроль",
    "Після кислоти / водний контроль"
  ],
  "copper.measurement": [
    "{stage} · {v}: {volume} mL · total Cu {cu} mmol · Cu(OH)₂(s) {ppt} mmol · model pH {ph}",
    "{stage} · {v}: {volume} mL · Cu üldkogus {cu} mmol · Cu(OH)₂(s) {ppt} mmol · mudeli pH {ph}",
    "{stage} · {v}: {volume} мл · всего Cu {cu} ммоль · Cu(OH)₂(s) {ppt} ммоль · pH модели {ph}",
    "{stage} · {v}: {volume} мл · усього Cu {cu} ммоль · Cu(OH)₂(s) {ppt} ммоль · pH моделі {ph}"
  ],
  "copper.row.precip": [
    "Net ionic equation for the precipitate",
    "Sademe taandatud ioonvõrrand",
    "Сокращённое ионное уравнение осаждения",
    "Скорочене йонне рівняння осадження"
  ],
  "copper.row.acid": [
    "Net ionic equation for acid recovery",
    "Happes lahustumise taandatud ioonvõrrand",
    "Сокращённое ионное уравнение растворения",
    "Скорочене йонне рівняння розчинення"
  ],
  "copper.option.precipCorrect": [
    "Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)",
    "Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)",
    "Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)",
    "Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)"
  ],
  "copper.option.precipWrong": [
    "Cu²⁺ + OH⁻ → Cu(OH)₂(s)",
    "Cu²⁺ + OH⁻ → Cu(OH)₂(s)",
    "Cu²⁺ + OH⁻ → Cu(OH)₂(s)",
    "Cu²⁺ + OH⁻ → Cu(OH)₂(s)"
  ],
  "copper.option.acidCorrect": [
    "Cu(OH)₂(s) + 2H⁺ → Cu²⁺ + 2H₂O",
    "Cu(OH)₂(s) + 2H⁺ → Cu²⁺ + 2H₂O",
    "Cu(OH)₂(s) + 2H⁺ → Cu²⁺ + 2H₂O",
    "Cu(OH)₂(s) + 2H⁺ → Cu²⁺ + 2H₂O"
  ],
  "copper.option.acidWrong": [
    "Cu(OH)₂(s) + H⁺ → Cu²⁺ + H₂O",
    "Cu(OH)₂(s) + H⁺ → Cu²⁺ + H₂O",
    "Cu(OH)₂(s) + H⁺ → Cu²⁺ + H₂O",
    "Cu(OH)₂(s) + H⁺ → Cu²⁺ + H₂O"
  ],
  "k311.designTitle": [
    "Plan the controlled comparison",
    "Kavanda kontrollitud võrdlus",
    "Спланируйте контролируемое сравнение",
    "Сплануйте контрольоване порівняння"
  ],
  "k311.design.independent": [
    "Independent variable",
    "Sõltumatu muutuja",
    "Независимая переменная",
    "Незалежна змінна"
  ],
  "k311.design.controls": [
    "Keep these quantities matched",
    "Hoia need suurused võrdsed",
    "Сохраняйте эти величины одинаковыми",
    "Зберігайте ці величини однаковими"
  ],
  "k311.designOption.solvent": [
    "Solvent identity",
    "Lahusti liik",
    "Вид растворителя",
    "Вид розчинника"
  ],
  "k311.designOption.dose": [
    "Salt dose",
    "Soola kogus",
    "Навеска соли",
    "Наважка солі"
  ],
  "k311.designOption.temperature": [
    "Temperature",
    "Temperatuur",
    "Температура",
    "Температура"
  ],
  "k311.designOption.volumeDoseTemperature": [
    "Solvent volume, salt dose and temperature",
    "Lahusti ruumala, soola kogus ja temperatuur",
    "Объём растворителя, навеска соли и температура",
    "Об’єм розчинника, наважка солі й температура"
  ],
  "k311.designOption.volumeOnly": [
    "Solvent volume only",
    "Ainult lahusti ruumala",
    "Только объём растворителя",
    "Лише об’єм розчинника"
  ],
  "k311.designOption.none": [
    "No controls",
    "Kontrollitavaid suurusi pole",
    "Без контролируемых величин",
    "Без контрольованих величин"
  ],
  "k311.saveDesign": [
    "Save experiment plan",
    "Salvesta katseplaan",
    "Сохранить план опыта",
    "Зберегти план досліду"
  ],
  "k311.designLocked": [
    "Experiment plan saved",
    "Katseplaan salvestatud",
    "План опыта сохранён",
    "План досліду збережено"
  ],
  "k311.designSaved": [
    "Plan recorded: change solvent identity; match volume, salt dose and temperature.",
    "Plaan salvestatud: muuda lahusti liiki; hoia ruumala, soola kogus ja temperatuur võrdsed.",
    "План записан: меняйте вид растворителя; сохраняйте объём, навеску соли и температуру одинаковыми.",
    "План записано: змінюйте вид розчинника; зберігайте об’єм, наважку солі й температуру однаковими."
  ],
  "k311.designFirst": [
    "Before salt delivery, identify the solvent as the independent variable and match volume, salt dose and temperature. Save the plan while both samples are clean.",
    "Enne soola lisamist vali lahusti liik sõltumatuks muutujaks ning võrdsusta ruumala, soola kogus ja temperatuur. Salvesta plaan puhaste proovidega.",
    "До переноса соли выберите вид растворителя независимой переменной и сохраняйте объём, навеску и температуру. Сохраните план на чистых пробах.",
    "До перенесення солі виберіть вид розчинника незалежною змінною й зберігайте об’єм, наважку та температуру. Збережіть план на чистих пробах."
  ],
  "k311.trialHistory": [
    "Trial comparison · K3-11",
    "Katsete võrdlus · K3-11",
    "Сравнение опытов · K3-11",
    "Порівняння дослідів · K3-11"
  ],
  "k311.trialPrediction": [
    "Trial {n} · Prediction: {prediction} Reason: {reason}",
    "Katse {n} · Ennustus: {prediction} Põhjendus: {reason}",
    "Опыт {n} · Прогноз: {prediction} Объяснение: {reason}",
    "Дослід {n} · Прогноз: {prediction} Пояснення: {reason}"
  ],
  "k311.startRepeat": [
    "Start repeat and retain this trial",
    "Alusta korduskatset ja säilita see katse",
    "Начать повтор с сохранением этого опыта",
    "Почати повтор зі збереженням цього досліду"
  ],
  "k311.repeatNotReady": [
    "Finish a valid observed trial and conclusion before starting a retained repeat.",
    "Lõpeta vaadeldud katse ja järeldus enne säilitatava korduskatse alustamist.",
    "Завершите опыт с наблюдениями и выводом перед сохранённым повтором.",
    "Завершіть дослід зі спостереженнями й висновком перед збереженим повтором."
  ],
  "k311.repeatStarted": [
    "Trial {n} started; earlier measurements, hypothesis and notebook are retained.",
    "Katse {n} algas; varasemad mõõtmised, ennustus ja päevik säilivad.",
    "Начат опыт {n}; предыдущие измерения, прогноз и журнал сохранены.",
    "Розпочато дослід {n}; попередні вимірювання, прогноз і журнал збережено."
  ],
  "k311.repeatHelp": [
    "Repeat retains completed trials in this investigation. Start over clears the investigation and its trial history.",
    "Kordamine säilitab selle uurimistöö lõpetatud katsed. Lähtestamine kustutab uurimistöö ja katsete ajaloo.",
    "Повтор сохраняет завершённые опыты исследования. Сброс очищает исследование и историю опытов.",
    "Повтор зберігає завершені досліди. Скидання очищає дослідження й історію дослідів."
  ],
  "k311.column.trial": [
    "Trial",
    "Katse",
    "Опыт",
    "Дослід"
  ],
  "k311.column.vessel": [
    "Vessel",
    "Anum",
    "Сосуд",
    "Посудина"
  ],
  "k311.column.volume": [
    "Volume / mL",
    "Ruumala / mL",
    "Объём / мл",
    "Об’єм / мл"
  ],
  "k311.column.temperature": [
    "Temperature / °C",
    "Temperatuur / °C",
    "Температура / °C",
    "Температура / °C"
  ],
  "k311.column.dose": [
    "Dose / g",
    "Kogus / g",
    "Навеска / г",
    "Наважка / г"
  ],
  "k311.column.dissolved": [
    "Dissolved / g",
    "Lahustunud / g",
    "Растворено / г",
    "Розчинено / г"
  ],
  "k311.column.residue": [
    "Residue / g",
    "Jääk / g",
    "Остаток / г",
    "Залишок / г"
  ]
};
 for(const [i,lang] of ["en","et","ru","uk"].entries())for(const [key,values]of Object.entries(rows))I18N[lang]["x."+key]=values[i];})();

for(const [lang,text]of Object.entries({en:'Scroll the table sideways to compare salt dose, dissolved amount and residue; arrow keys work when the table is focused.',et:'Keri tabelit külgsuunas, et võrrelda soola kogust, lahustunud kogust ja jääki; fookuses tabelit saab kerida nooleklahvidega.',ru:'Прокрутите таблицу по горизонтали для сравнения навески, растворённой массы и остатка; в фокусе таблицы работают клавиши со стрелками.',uk:'Прокрутіть таблицю горизонтально для порівняння наважки, розчиненої маси й залишку; у фокусі таблиці працюють клавіші зі стрілками.'}))I18N[lang]['x.k311.scrollTable']=text;

for(const [i,lang]of ['en','et','ru','uk'].entries()) {
 I18N[lang]['topic.ionreactions']=['Ion reactions and ionic equations','Ioonreaktsioonid ja ioonvõrrandid','Реакции ионов и ионные уравнения','Реакції йонів і йонні рівняння'][i];
 I18N[lang]['topic.solubility']=['Solubility','Lahustuvus','Растворимость','Розчинність'][i];
}

// Chloride investigation, aggregate salt recovery and local report controls.
(()=>{const rows={
  "chloride.title": [
    "K1-17 · Chloride detective",
    "K1-17 · Kloriidi detektiiv",
    "K1-17 · Детектив хлоридов",
    "K1-17 · Детектив хлоридів"
  ],
  "chloride.goal": [
    "Identify blinded sodium chloride/nitrate samples using matched silver-nitrate tests, a positive control and a nitrate blank. Support the conclusion with observations and a net ionic equation.",
    "Tuvasta varjatud naatriumkloriidi ja -nitraadi proovid hõbenitraadiga, kasutades positiivset kontrolli ja nitraadi nullproovi. Põhjenda järeldust vaatluste ja taandatud ioonvõrrandiga.",
    "Определите скрытые пробы хлорида и нитрата натрия с помощью нитрата серебра, положительного контроля и нитратной холостой пробы. Обоснуйте вывод наблюдениями и сокращённым ионным уравнением.",
    "Визначте приховані проби хлориду й нітрату натрію нітратом срібла, використовуючи позитивний контроль і нітратну холосту пробу. Обґрунтуйте висновок спостереженнями й скороченим йонним рівнянням."
  ],
  "chloride.desc": [
    "Two blinded samples, matched controls and real dropwise precipitation evidence.",
    "Kaks varjatud proovi, võrdsed kontrolltingimused ja tilgutamisel tekkiva sademe vaatlused.",
    "Две скрытые пробы, одинаковые контрольные условия и наблюдение осаждения при добавлении капель.",
    "Дві приховані проби, однакові контрольні умови й спостереження осадження під час додавання крапель."
  ],
  "chloride.steps": [
    "Wear goggles and gloves. A and B are blinded 0.10 M NaCl/NaNO₃ samples, one of each. C is known NaCl; D is the NaNO₃ blank. All contain 20 mL with the same dilute nitric-acid background.|Record all four baselines before adding reagent. Unknown identities are withheld from the inspector until you reach a conclusion.|Place the 0.10 M AgNO₃ dropper over each beaker and press its bulb four times. Keep the tip above the liquid. Each simulated drop is 0.05 mL: four drops add 0.20 mL; real drop size is not assumed exact.|Allow the drops to land. Compare white solid in the positive control C with clear blank D, then observe A and B. Colourless liquid alone does not show whether a precipitate formed.|Record the controls and unknowns, identify A and B, and choose the balanced net ionic equation. Reset deals a fresh unknown order and clears evidence. This conclusion applies to the two specified candidate salts, not every possible interference.",
    "Pane kaitseprillid ja kindad. A ja B on varjatud 0,10 M NaCl/NaNO₃ proovid, kumbagi üks. C on teadaolev NaCl; D on NaNO₃ nullproov. Kõigis on 20 mL sama lahja lämmastikhappe taustaga.|Salvesta kõigi nelja algseis enne reaktiivi lisamist. Tundmatute koostis jääb inspektoris varjatuks kuni järelduseni.|Aseta 0,10 M AgNO₃ tilguti iga keeduklaasi kohale ja vajuta kummiosa neli korda. Hoia ots vedeliku kohal. Mudeli tilk on 0,05 mL: neli tilka lisavad 0,20 mL; tegelikku tilgasuurust ei eeldata täpseks.|Lase tilkadel langeda. Võrdle valget tahkist kontrollis C selge nullprooviga D ning vaata A-d ja B-d. Värvitu vedelik üksi ei tõesta sademe puudumist.|Salvesta kontrollid ja tundmatud, tuvasta A ja B ning vali tasakaalustatud taandatud ioonvõrrand. Lähtestamine määrab uue proovide järjekorra ja kustutab vaatlused. Järeldus kehtib kahe antud soola kohta, mitte kõigi segavate ainete puhul.",
    "Наденьте очки и перчатки. A и B — скрытые 0,10 M NaCl/NaNO₃, по одной пробе каждого. C — известный NaCl; D — холостая проба NaNO₃. Во всех по 20 мл с одинаковым фоном разбавленной азотной кислоты.|Запишите исходное состояние всех четырёх до реагента. Состав неизвестных скрыт в инспекторе до вывода.|Поместите капельницу 0,10 M AgNO₃ над каждым стаканом и нажмите грушу четыре раза. Держите кончик над жидкостью. Капля модели — 0,05 мл: четыре добавляют 0,20 мл; реальный размер капли не считается точным.|Дождитесь падения капель. Сравните белый осадок положительного контроля C с прозрачной холостой пробой D, затем A и B. Бесцветность жидкости сама по себе не доказывает отсутствие осадка.|Запишите контроли и неизвестные, определите A и B и выберите уравнение. Сброс меняет порядок неизвестных и очищает записи. Вывод относится к двум указанным солям, а не ко всем возможным помехам.",
    "Надягніть окуляри й рукавички. A і B — приховані 0,10 M NaCl/NaNO₃, по одній пробі кожного. C — відомий NaCl; D — холоста проба NaNO₃. У всіх по 20 мл з однаковим фоном розбавленої азотної кислоти.|Запишіть початковий стан усіх чотирьох до реагенту. Склад невідомих прихований в інспекторі до висновку.|Розмістіть крапельницю 0,10 M AgNO₃ над кожною склянкою й натисніть грушу чотири рази. Тримайте кінчик над рідиною. Крапля моделі — 0,05 мл: чотири додають 0,20 мл; реальний розмір краплі не вважається точним.|Дочекайтеся падіння крапель. Порівняйте білий осад позитивного контролю C з прозорою холостою пробою D, потім A і B. Безбарвність рідини сама собою не доводить відсутності осаду.|Запишіть контролі й невідомі, визначте A і B та виберіть рівняння. Скидання змінює порядок невідомих і очищає записи. Висновок стосується двох указаних солей, а не всіх можливих перешкод."
  ],
  "chloride.start": [
    "Chloride detective: observe the blinded samples and matched controls.",
    "Kloriidi detektiiv: vaatle varjatud proove ja kontrollproove.",
    "Детектив хлоридов: наблюдайте скрытые пробы и контроли.",
    "Детектив хлоридів: спостерігайте приховані проби й контролі."
  ],
  "chloride.done": [
    "Unknown identities and AgCl equation match the recorded evidence.",
    "Tundmatute koostis ja AgCl võrrand vastavad salvestatud vaatlustele.",
    "Состав неизвестных и уравнение AgCl соответствуют наблюдениям.",
    "Склад невідомих і рівняння AgCl відповідають спостереженням."
  ],
  "chloride.sensory": [
    "Look for white solid, settling and a clear blank. Do not smell or taste reagents.",
    "Vaata valget tahkist, settimist ja selget nullproovi. Ära nuusuta ega maitse reaktiive.",
    "Наблюдайте белый осадок, оседание и прозрачную холостую пробу. Не нюхайте и не пробуйте реагенты.",
    "Спостерігайте білий осад, осідання й прозору холосту пробу. Не нюхайте й не куштуйте реагенти."
  ],
  "chloride.unknown": [
    "Unknown",
    "Tundmatu",
    "Неизвестная проба",
    "Невідома проба"
  ],
  "chloride.positive": [
    "NaCl positive control",
    "NaCl positiivne kontroll",
    "Положительный контроль NaCl",
    "Позитивний контроль NaCl"
  ],
  "chloride.blank": [
    "NaNO₃ blank",
    "NaNO₃ nullproov",
    "Холостая проба NaNO₃",
    "Холоста проба NaNO₃"
  ],
  "chloride.hidden": [
    "Unknown analytical identities are hidden until your evidence-based conclusion.",
    "Tundmatu analüütiline koostis on varjatud kuni tõenduspõhise järelduseni.",
    "Аналитический состав неизвестного скрыт до вывода по наблюдениям.",
    "Аналітичний склад невідомого прихований до висновку за спостереженнями."
  ],
  "chloride.notReady": [
    "Record clean baselines first, then add exactly four simulated AgNO₃ drops to every sample. Check both controls and retry after reset if a wrong reagent was added.",
    "Salvesta esmalt puhtad algseisud ja lisa igasse proovi täpselt neli mudeli AgNO₃ tilka. Kontrolli mõlemat kontrollproovi; vale reaktiivi korral lähtesta ja proovi uuesti.",
    "Сначала запишите чистые исходные пробы, затем добавьте в каждую ровно четыре модельные капли AgNO₃. Проверьте оба контроля; после неверного реагента начните заново.",
    "Спочатку запишіть чисті початкові проби, потім додайте в кожну рівно чотири модельні краплі AgNO₃. Перевірте обидва контролі; після неправильного реагенту почніть заново."
  ],
  "chloride.record.baseline": [
    "Record four baselines",
    "Salvesta neli algproovi",
    "Записать четыре исходные пробы",
    "Записати чотири початкові проби"
  ],
  "chloride.record.tested": [
    "Record silver-nitrate tests",
    "Salvesta hõbenitraadikatsed",
    "Записать пробы с нитратом серебра",
    "Записати проби з нітратом срібла"
  ],
  "chloride.stage.baseline": [
    "Baseline",
    "Algseis",
    "Исходная проба",
    "Початкова проба"
  ],
  "chloride.stage.tested": [
    "After AgNO₃",
    "Pärast AgNO₃",
    "После AgNO₃",
    "Після AgNO₃"
  ],
  "chloride.precipitate": [
    "White precipitate",
    "Valge sade",
    "Белый осадок",
    "Білий осад"
  ],
  "chloride.clear": [
    "No precipitate",
    "Sadet ei ole",
    "Осадка нет",
    "Осаду немає"
  ],
  "chloride.measurement": [
    "{stage} · {v}: {volume} mL · {appearance} · model AgCl(s) {ppt} mmol",
    "{stage} · {v}: {volume} mL · {appearance} · mudeli AgCl(s) {ppt} mmol",
    "{stage} · {v}: {volume} мл · {appearance} · AgCl(s) модели {ppt} ммоль",
    "{stage} · {v}: {volume} мл · {appearance} · AgCl(s) моделі {ppt} ммоль"
  ],
  "chloride.row.A": [
    "Identify A",
    "Tuvasta A",
    "Определите A",
    "Визначте A"
  ],
  "chloride.row.B": [
    "Identify B",
    "Tuvasta B",
    "Определите B",
    "Визначте B"
  ],
  "chloride.row.equation": [
    "Net ionic equation",
    "Taandatud ioonvõrrand",
    "Сокращённое ионное уравнение",
    "Скорочене йонне рівняння"
  ],
  "chloride.option.chloride": [
    "Sodium chloride",
    "Naatriumkloriid",
    "Хлорид натрия",
    "Хлорид натрію"
  ],
  "chloride.option.nitrate": [
    "Sodium nitrate",
    "Naatriumnitraat",
    "Нитрат натрия",
    "Нітрат натрію"
  ],
  "chloride.option.agclCorrect": [
    "Ag⁺ + Cl⁻ → AgCl(s)",
    "Ag⁺ + Cl⁻ → AgCl(s)",
    "Ag⁺ + Cl⁻ → AgCl(s)",
    "Ag⁺ + Cl⁻ → AgCl(s)"
  ],
  "chloride.option.agclWrong": [
    "2Ag⁺ + Cl⁻ → AgCl(s)",
    "2Ag⁺ + Cl⁻ → AgCl(s)",
    "2Ag⁺ + Cl⁻ → AgCl(s)",
    "2Ag⁺ + Cl⁻ → AgCl(s)"
  ],
  "cleanSalt": [
    "Collect spilled NaCl",
    "Kogu lekkinud NaCl",
    "Собрать рассыпанный NaCl",
    "Зібрати розсипаний NaCl"
  ],
  "solidCollected": [
    "Collected {g} g NaCl as solid waste.",
    "Koguti {g} g NaCl tahkete jäätmetena.",
    "Собрано {g} г NaCl в твёрдые отходы.",
    "Зібрано {g} г NaCl у тверді відходи."
  ],
  "solidStatus": [
    "NaCl on bench: {g} g · Collected: {w} g · In sink: {s} g",
    "NaCl laual: {g} g · Kogutud: {w} g · Kraanikausis: {s} g",
    "NaCl на столе: {g} г · Собрано: {w} г · В раковине: {s} г",
    "NaCl на столі: {g} г · Зібрано: {w} г · У раковині: {s} г"
  ],
  "saltToBench": [
    "NaCl poured from {v} onto the bench.",
    "NaCl valati anumast {v} lauale.",
    "NaCl высыпан из {v} на стол.",
    "NaCl висипано з {v} на стіл."
  ],
  "report.download.md": [
    "Download report (.md)",
    "Laadi aruanne alla (.md)",
    "Скачать отчёт (.md)",
    "Завантажити звіт (.md)"
  ],
  "report.download.json": [
    "Download data (.json)",
    "Laadi andmed alla (.json)",
    "Скачать данные (.json)",
    "Завантажити дані (.json)"
  ],
  "report.course": [
    "Course",
    "Kursus",
    "Курс",
    "Курс"
  ],
  "report.skills": [
    "Skills",
    "Oskused",
    "Умения",
    "Уміння"
  ],
  "report.path": [
    "Catalogue path",
    "Kataloogi asukoht",
    "Путь в каталоге",
    "Шлях у каталозі"
  ],
  "report.status": [
    "Status",
    "Olek",
    "Статус",
    "Статус"
  ],
  "report.source": [
    "Simulation data",
    "Simulatsiooni andmed",
    "Данные модели",
    "Дані моделі"
  ],
  "report.observations": [
    "Observations",
    "Vaatlused",
    "Наблюдения",
    "Спостереження"
  ],
  "report.trial": [
    "Trial",
    "Katse",
    "Опыт",
    "Дослід"
  ],
  "report.hypothesis": [
    "Hypothesis",
    "Hüpotees",
    "Гипотеза",
    "Гіпотеза"
  ],
  "report.reason": [
    "Reason",
    "Põhjendus",
    "Объяснение",
    "Пояснення"
  ],
  "report.controls": [
    "Experiment plan",
    "Katseplaan",
    "План опыта",
    "План досліду"
  ],
  "report.answers": [
    "Answers",
    "Vastused",
    "Ответы",
    "Відповіді"
  ],
  "report.notebook": [
    "Notebook",
    "Päevik",
    "Журнал",
    "Журнал"
  ]
};for(const [i,lang]of ["en","et","ru","uk"].entries())for(const [key,values]of Object.entries(rows))I18N[lang]["x."+key]=values[i];})();

(()=>{const rows={vessel:['Vessel','Anum','Сосуд','Посудина'],volume:['Volume','Ruumala','Объём','Об’єм'],temperature:['Temperature','Temperatuur','Температура','Температура'],dose:['Salt dose','Soola kogus','Навеска соли','Наважка солі'],dissolved:['Dissolved','Lahustunud','Растворено','Розчинено'],residue:['Residue','Jääk','Остаток','Залишок'],copper:['Total Cu','Cu üldkogus','Всего Cu','Усього Cu'],precipitate:['Precipitate','Sade','Осадок','Осад'],pH:['Model pH','Mudeli pH','pH модели','pH моделі'],status_complete:['Complete','Lõpetatud','Завершено','Завершено'],status_in_progress:['In progress','Pooleli','В процессе','У процесі']};for(const [i,lang]of ['en','et','ru','uk'].entries())for(const [key,values]of Object.entries(rows))I18N[lang]['x.report.'+key]=values[i];})();

(()=>{const rows={
  "mixing.title": [
    "Water and organic solvents: one phase or two?",
    "Vesi ja orgaanilised lahustid: üks või kaks faasi?",
    "Вода и органические растворители: одна фаза или две?",
    "Вода й органічні розчинники: одна фаза чи дві?"
  ],
  "mixing.goal": [
    "K3-11 · Compare ethanol and hexane mixing with water and explain the difference from molecular structure.",
    "K3-11 · Võrdle etanooli ja heksaani segunemist veega ning selgita erinevust molekuli ehitusega.",
    "K3-11 · Сравните смешивание этанола и гексана с водой и объясните различие строением молекул.",
    "K3-11 · Порівняйте змішування етанолу й гексану з водою та поясніть відмінність будовою молекул."
  ],
  "mixing.desc": [
    "Matched water samples, controlled solvent additions, shaking, phase observations and a structure-based conclusion.",
    "Võrdsed veeproovid, kontrollitud lahustikogused, loksutamine, faaside vaatlus ja ehitusel põhinev järeldus.",
    "Равные пробы воды, заданные добавки растворителей, встряхивание, наблюдение фаз и вывод о строении.",
    "Однакові проби води, контрольовані добавки розчинників, струшування, спостереження фаз і висновок про будову."
  ],
  "mixing.steps": [
    "Wear goggles and gloves; switch on the hood fan. Keep solvents away from flames and heating. A and B each contain 20 mL water; C contains 20 mL pure ethanol and D 20 mL hexane in this reference simulation.|Record the matched water baselines before adding anything. Keep the samples at 20–25 °C and at the same temperature.|Use the 10 mL pipette to transfer exactly 10 mL from C into A. Empty and rinse the pipette into the sink, then transfer exactly 10 mL from D into B. Keep the remaining donor samples; use the same water and solvent volumes in both comparisons.|Select A in Inspect sample and press Shake sample, then do the same for B. Wait for B to separate and refresh its inspection. Record the settled mixtures. A and B must each contain 30 mL.|Choose the observed number of phases in A and B, then a structure-based explanation. Ethanol has a polar OH group that can hydrogen-bond with water; hexane is nonpolar. Density determines layer order, not whether liquids mix.|This binary room-temperature model uses additive volumes and neglects mutual solubility and contraction. One phase is not proof of a chemical reaction. Other solvents and ratios need their own evidence. Start over clears the trial.",
    "Pane ette kaitseprillid ja kätte kindad; lülita sisse tõmbekapi ventilaator. Hoia lahustid eemal leegist ja kuumutamisest. A ja B sisaldavad kumbki 20 mL vett, C 20 mL puhast etanooli ja D 20 mL heksaani selles mudelkatses.|Salvesta võrdsed veeproovid enne lisamist. Hoia proovide temperatuur sama ja vahemikus 20–25 °C.|Kanna 10 mL pipetiga täpselt 10 mL C-st A-sse. Tühjenda ja loputa pipett kraanikaussi, siis kanna täpselt 10 mL D-st B-sse. Säilita lähteproovide jäägid; kasuta mõlemas võrdluses võrdseid vee- ja lahustikoguseid.|Vali proovi vaatest A ja vajuta Loksuta proovi, seejärel tee sama B-ga. Oota B kihistumist ja värskenda vaatlust. Salvesta rahunenud segud. A ja B peavad sisaldama kumbki 30 mL.|Vali A ja B vaadeldud faaside arv ning ehitusel põhinev seletus. Etanooli polaarne OH-rühm saab moodustada veega vesiniksidemeid; heksaan on mittepolaarne. Tihedus määrab kihtide järjekorra, mitte segunemise.|Toatemperatuuri kahekomponentne mudel liidab ruumalad ning eirab vastastikust lahustuvust ja kontraktsiooni. Üks faas ei tõesta keemilist reaktsiooni. Muud lahustid ja vahekorrad vajavad eraldi tõendeid. Alusta uuesti kustutab katse.",
    "Наденьте очки и перчатки, включите вентилятор вытяжки. Держите растворители вдали от огня и нагрева. В A и B по 20 мл воды; C содержит 20 мл чистого этанола, D — 20 мл гексана в этой модельной работе.|Запишите исходные равные пробы воды до добавок. Поддерживайте одинаковую температуру 20–25 °C.|Пипеткой на 10 мл перенесите ровно 10 мл из C в A. Опорожните и промойте пипетку в раковину, затем перенесите ровно 10 мл из D в B. Сохраните остатки исходных проб; сравнивайте равные объёмы воды и растворителя.|Выберите A в просмотре пробы и нажмите Встряхнуть пробу, затем повторите для B. Дождитесь разделения B и обновите просмотр. Запишите установившиеся смеси. В A и B должно быть по 30 мл.|Выберите наблюдаемое число фаз в A и B и объяснение через строение молекул. Полярная OH-группа этанола образует водородные связи с водой; гексан неполярен. Плотность задаёт порядок слоёв, а не смешиваемость.|Модель двух компонентов при комнатной температуре складывает объёмы и не учитывает взаимную растворимость и контракцию. Одна фаза не доказывает химическую реакцию. Для других растворителей и соотношений нужны отдельные данные. Начать заново очищает опыт.",
    "Надягніть окуляри й рукавички, увімкніть вентилятор витяжки. Тримайте розчинники подалі від вогню й нагрівання. У A та B по 20 мл води; C містить 20 мл чистого етанолу, D — 20 мл гексану в цьому модельному досліді.|Запишіть початкові однакові проби води до добавок. Підтримуйте однакову температуру 20–25 °C.|Піпеткою на 10 мл перенесіть рівно 10 мл із C до A. Спорожніть і промийте піпетку в раковину, потім перенесіть рівно 10 мл із D до B. Збережіть залишки вихідних проб; порівнюйте однакові об’єми води й розчинника.|Виберіть A у перегляді проби й натисніть Струсити пробу, потім повторіть для B. Зачекайте розділення B й оновіть перегляд. Запишіть усталені суміші. У A та B має бути по 30 мл.|Виберіть спостережуване число фаз у A та B і пояснення через будову молекул. Полярна OH-група етанолу утворює водневі зв’язки з водою; гексан неполярний. Густина визначає порядок шарів, а не змішуваність.|Модель двох компонентів за кімнатної температури додає об’єми й не враховує взаємну розчинність і контракцію. Одна фаза не доводить хімічної реакції. Для інших розчинників і співвідношень потрібні окремі дані. Почати знову очищає дослід."
  ],
  "mixing.start": [
    "Record the clean baselines first.",
    "Salvesta esmalt puhtad lähteproovid.",
    "Сначала запишите чистые исходные пробы.",
    "Спочатку запишіть чисті вихідні проби."
  ],
  "mixing.done": [
    "Observed: ethanol/water forms one phase; hexane/water forms two. The structure-based conclusion matches your evidence.",
    "Vaadeldud: etanool/vesi annab ühe, heksaan/vesi kaks faasi. Ehitusel põhinev järeldus vastab tõenditele.",
    "Наблюдение: этанол/вода — одна фаза, гексан/вода — две. Вывод о строении согласуется с данными.",
    "Спостереження: етанол/вода — одна фаза, гексан/вода — дві. Висновок про будову узгоджується з даними."
  ],
  "mixing.sensory": [
    "Observe phases; do not smell or taste solvents.",
    "Vaatle faase; ära nuusuta ega maitse lahusteid.",
    "Наблюдайте фазы; не нюхайте и не пробуйте растворители.",
    "Спостерігайте фази; не нюхайте й не куштуйте розчинники."
  ],
  "mixing.notReady": [
    "Use PPE and the fan. Check the recorded baseline, clean samples, matched volumes and temperatures, both shakes and settled B. Keep donor residues.",
    "Kasuta kaitsevahendeid ja ventilaatorit. Kontrolli lähteproovi kirjet, puhtust, võrdseid koguseid ja temperatuure, mõlema proovi loksutamist ning B kihistumist. Säilita lähteproovide jäägid.",
    "Нужны СИЗ и вытяжка. Проверьте исходную запись, чистоту, объёмы и температуры, встряхивание обеих проб и разделение B. Сохраните остатки исходных проб.",
    "Потрібні ЗІЗ і витяжка. Перевірте початковий запис, чистоту, об’єми й температури, струшування обох проб і розділення B. Збережіть залишки вихідних проб."
  ],
  "mixing.record.baseline": [
    "Record water baselines",
    "Salvesta vee lähteproovid",
    "Записать исходные пробы воды",
    "Записати початкові проби води"
  ],
  "mixing.record.mixed": [
    "Record settled mixtures",
    "Salvesta rahunenud segud",
    "Записать установившиеся смеси",
    "Записати усталені суміші"
  ],
  "mixing.stage.baseline": [
    "Baseline",
    "Lähteproov",
    "Исходная проба",
    "Початкова проба"
  ],
  "mixing.stage.mixed": [
    "After mixing",
    "Pärast segamist",
    "После смешивания",
    "Після змішування"
  ],
  "mixing.measurement": [
    "{stage} · {v}: {volume} mL · {temp} °C · phases: {phases} · water {water} mL · organic solvent {organic} mL",
    "{stage} · {v}: {volume} mL · {temp} °C · faase: {phases} · vett {water} mL · orgaanilist lahustit {organic} mL",
    "{stage} · {v}: {volume} мл · {temp} °C · фаз: {phases} · вода {water} мл · органический растворитель {organic} мл",
    "{stage} · {v}: {volume} мл · {temp} °C · фаз: {phases} · вода {water} мл · органічний розчинник {organic} мл"
  ],
  "mixing.row.A": [
    "Phases in A: water + ethanol",
    "A faasid: vesi + etanool",
    "Фазы в A: вода + этанол",
    "Фази в A: вода + етанол"
  ],
  "mixing.row.B": [
    "Phases in B: water + hexane",
    "B faasid: vesi + heksaan",
    "Фазы в B: вода + гексан",
    "Фази в B: вода + гексан"
  ],
  "mixing.row.reason": [
    "Explanation from molecular structure",
    "Seletus molekuli ehituse põhjal",
    "Объяснение строением молекул",
    "Пояснення будовою молекул"
  ],
  "mixing.option.one": [
    "One phase",
    "Üks faas",
    "Одна фаза",
    "Одна фаза"
  ],
  "mixing.option.two": [
    "Two phases",
    "Kaks faasi",
    "Две фазы",
    "Дві фази"
  ],
  "mixing.option.polarity": [
    "Ethanol can hydrogen-bond with water; nonpolar hexane cannot",
    "Etanool saab moodustada veega vesiniksidemeid; mittepolaarne heksaan ei saa",
    "Этанол образует водородные связи с водой; неполярный гексан — нет",
    "Етанол утворює водневі зв’язки з водою; неполярний гексан — ні"
  ],
  "mixing.option.density": [
    "Density alone determines whether two liquids mix",
    "Ainult tihedus määrab, kas vedelikud segunevad",
    "Только плотность определяет смешиваемость жидкостей",
    "Лише густина визначає змішуваність рідин"
  ],
  "saltStock": [
    "NaCl stock: {stock} g · On spatula: {carried} g",
    "NaCl varu: {stock} g · Spaatlil: {carried} g",
    "Запас NaCl: {stock} г · На шпателе: {carried} г",
    "Запас NaCl: {stock} г · На шпателі: {carried} г"
  ],
  "chloride.reportLimits": [
    "Candidates: sodium chloride and sodium nitrate only. A/B are blinded unknowns; C is known chloride positive and D the nitrate matrix blank. These observations do not identify arbitrary anions.",
    "Võimalikud ained on ainult naatriumkloriid ja naatriumnitraat. A/B on tundmatud, C kloriidi positiivne kontroll ja D nitraadi maatrikstühiproov. Vaatlused ei tuvasta kõiki anioone.",
    "Возможны только хлорид и нитрат натрия. A/B неизвестны, C — известный хлоридный положительный контроль, D — нитратная холостая проба. Наблюдения не определяют произвольные анионы.",
    "Можливі лише хлорид і нітрат натрію. A/B невідомі, C — відомий хлоридний позитивний контроль, D — нітратна холоста проба. Спостереження не визначають довільні аніони."
  ],
  "report.appearance": [
    "Appearance",
    "Välimus",
    "Внешний вид",
    "Вигляд"
  ],
  "report.candidateLimits": [
    "Candidate and control limits",
    "Võimalike ainete ja kontrollide piirid",
    "Ограничения кандидатов и контролей",
    "Обмеження кандидатів і контролів"
  ]
};for(const [i,lang]of ["en","et","ru","uk"].entries())for(const [key,values]of Object.entries(rows))I18N[lang]["x."+key]=values[i];})();

(()=>{const rows={
  "carbonate.title": [
    "Carbonate and acid: where does the gas come from?",
    "Karbonaat ja hape: kust tuleb gaas?",
    "Карбонат и кислота: откуда газ?",
    "Карбонат і кислота: звідки газ?"
  ],
  "carbonate.goal": [
    "K1-17 · Compare a carbonate/acid reaction with a matched no-carbonate control and use recorded CO₂ evidence to justify a conclusion.",
    "K1-17 · Võrdle karbonaadi ja happe reaktsiooni karbonaadita kontrolliga ning põhjenda järeldust CO₂ tõenditega.",
    "K1-17 · Сравните реакцию карбоната с кислотой с контролем без карбоната и обоснуйте вывод данными о CO₂.",
    "K1-17 · Порівняйте реакцію карбонату з кислотою з контролем без карбонату й обґрунтуйте висновок даними про CO₂."
  ],
  "carbonate.desc": [
    "Matched volumes and sodium amounts, acid dosing, real engine CO₂ release and conserved carbon.",
    "Võrdsed ruumalad ja naatriumikogused, happe lisamine, mudeli tegelik CO₂ eraldumine ja süsinikubilanss.",
    "Равные объёмы и количества натрия, добавка кислоты, фактическое выделение CO₂ в модели и баланс углерода.",
    "Однакові об’єми й кількості натрію, добавка кислоти, фактичне виділення CO₂ в моделі й баланс вуглецю."
  ],
  "carbonate.steps": [
    "Wear goggles and gloves. Use open beakers; do not stopper a gas-producing reaction, heat it, smell it or taste it.|A contains 20 mL 0.10 M Na₂CO₃ (2.000 mmol carbon); B contains 20 mL 0.20 M NaCl with no carbonate. Both contain 4.000 mmol sodium. Record their clean baselines at the same room temperature before adding acid.|Use the 10 mL pipette to add exactly 10 mL of the supplied 0.50 M HCl to A. Empty and rinse the pipette into the sink, then add exactly 10 mL of the same acid to B. Both final volumes must be 30 mL.|Observe A and B and record the acid comparison. The cumulative model CO₂ counter keeps the evidence after visible bubbles fade. Total carbon in A is remaining dissolved carbon plus released CO₂; compare this with its 2.000 mmol baseline.|Select the sample that released gas and the balanced net ionic equation. Carbonate reacts with acid to form CO₂ and water; adding this acid to the NaCl control gives no CO₂. This known-sample comparison does not identify an arbitrary unknown gas.|Model release occurs only above the existing dissolved-CO₂ threshold. The counter is simulation evidence in mmol, not measured gas volume, collection efficiency or a gas identification test. Bubble appearance is illustrative. Start over clears the entire trial.",
    "Pane ette kaitseprillid ja kätte kindad. Kasuta avatud klaase; ära sulge gaasi tekitavat reaktsiooni, kuumuta, nuusuta ega maitse.|A sisaldab 20 mL 0,10 M Na₂CO₃ (2,000 mmol süsinikku); B sisaldab 20 mL 0,20 M NaCl ilma karbonaadita. Mõlemas on 4,000 mmol naatriumi. Salvesta puhtad lähteproovid samal toatemperatuuril enne happe lisamist.|Lisa 10 mL pipetiga A-sse täpselt 10 mL kaasas olevat 0,50 M HCl. Tühjenda ja loputa pipett kraanikaussi ning lisa B-sse täpselt 10 mL sama hapet. Mõlema lõppmaht peab olema 30 mL.|Vaatle A-d ja B-d ning salvesta happevõrdlus. Mudeli kumulatiivne CO₂ loendur säilitab tõendi pärast mullide kadumist. A kogu süsinik on allesjäänud lahustunud süsiniku ja eraldunud CO₂ summa; võrdle seda algse 2,000 mmol-ga.|Vali gaasi eraldanud proov ja tasakaalustatud lühendatud ioonvõrrand. Karbonaat reageerib happega, andes CO₂ ja vee; NaCl kontrollile selle happe lisamine CO₂ ei anna. Teadaolevate proovide võrdlus ei tuvasta suvalist tundmatut gaasi.|Mudelis eraldub gaas alles olemasoleva lahustunud CO₂ piiri ületamisel. Loendur näitab mudeli mmol-e, mitte mõõdetud gaasimahtu, kogumise tõhusust ega gaasi tuvastamise katset. Mullid on illustratiivsed. Alusta uuesti kustutab kogu katse.",
    "Наденьте очки и перчатки. Используйте открытые стаканы; не закрывайте газообразующую реакцию пробкой, не нагревайте, не нюхайте и не пробуйте.|A содержит 20 мл 0,10 М Na₂CO₃ (2,000 ммоль углерода); B — 20 мл 0,20 М NaCl без карбоната. В обоих по 4,000 ммоль натрия. Запишите чистые исходные пробы при одинаковой комнатной температуре до добавления кислоты.|Пипеткой на 10 мл добавьте в A ровно 10 мл имеющейся 0,50 М HCl. Опорожните и промойте пипетку в раковину, затем добавьте в B ровно 10 мл той же кислоты. Оба конечных объёма должны быть 30 мл.|Наблюдайте A и B и запишите сравнение после кислоты. Накопительный счётчик CO₂ модели сохраняет данные после исчезновения пузырьков. Углерод в A — сумма оставшегося растворённого углерода и выделившегося CO₂; сравните с исходными 2,000 ммоль.|Выберите пробу, выделившую газ, и уравненное сокращённое ионное уравнение. Карбонат с кислотой даёт CO₂ и воду; добавка этой кислоты к контролю NaCl не даёт CO₂. Сравнение известных проб не определяет произвольный неизвестный газ.|Газ в модели выделяется только выше существующего порога растворённого CO₂. Счётчик — данные симуляции в ммоль, а не измеренный объём газа, эффективность сбора или качественная проба на газ. Пузырьки иллюстративны. Начать заново очищает весь опыт.",
    "Надягніть окуляри й рукавички. Використовуйте відкриті склянки; не закривайте реакцію з виділенням газу пробкою, не нагрівайте, не нюхайте й не куштуйте.|A містить 20 мл 0,10 М Na₂CO₃ (2,000 ммоль вуглецю); B — 20 мл 0,20 М NaCl без карбонату. В обох по 4,000 ммоль натрію. Запишіть чисті початкові проби за однакової кімнатної температури до додавання кислоти.|Піпеткою на 10 мл додайте до A рівно 10 мл наявної 0,50 М HCl. Спорожніть і промийте піпетку в раковину, потім додайте до B рівно 10 мл тієї самої кислоти. Обидва кінцеві об’єми мають бути 30 мл.|Спостерігайте A та B й запишіть порівняння після кислоти. Накопичувальний лічильник CO₂ моделі зберігає дані після зникнення бульбашок. Вуглець у A — сума залишеного розчиненого вуглецю й виділеного CO₂; порівняйте з початковими 2,000 ммоль.|Виберіть пробу, що виділила газ, і зрівняне скорочене йонне рівняння. Карбонат із кислотою дає CO₂ і воду; добавка цієї кислоти до контролю NaCl не дає CO₂. Порівняння відомих проб не визначає довільний невідомий газ.|Газ у моделі виділяється лише вище наявного порога розчиненого CO₂. Лічильник — дані симуляції в ммоль, а не виміряний об’єм газу, ефективність збору чи якісна проба на газ. Бульбашки ілюстративні. Почати знову очищає весь дослід."
  ],
  "carbonate.start": [
    "Record both baselines before acid delivery.",
    "Salvesta mõlemad lähteproovid enne happe lisamist.",
    "Запишите обе исходные пробы до кислоты.",
    "Запишіть обидві початкові проби до кислоти."
  ],
  "carbonate.done": [
    "Recorded CO₂ and conserved carbon support your carbonate/acid conclusion.",
    "Salvestatud CO₂ ja süsinikubilanss toetavad järeldust karbonaadi ja happe kohta.",
    "Записанные CO₂ и баланс углерода подтверждают вывод о карбонате с кислотой.",
    "Записані CO₂ і баланс вуглецю підтверджують висновок про карбонат із кислотою."
  ],
  "carbonate.sensory": [
    "Observe bubbles and the model record; never identify a gas by smelling it.",
    "Vaatle mulle ja mudeli kirjet; ära tuvasta gaasi nuusutades.",
    "Наблюдайте пузырьки и запись модели; не определяйте газ по запаху.",
    "Спостерігайте бульбашки й запис моделі; не визначайте газ за запахом."
  ],
  "carbonate.notReady": [
    "Check PPE, recorded baselines, correct acid in both samples, clean 30 mL final volumes and the conserved carbon inventory.",
    "Kontrolli kaitsevahendeid, lähteproovide kirjeid, õiget hapet mõlemas proovis, puhtaid 30 mL lõppmahte ja süsinikubilanssi.",
    "Проверьте СИЗ, исходные записи, правильную кислоту в обеих пробах, чистоту, объёмы 30 мл и баланс углерода.",
    "Перевірте ЗІЗ, початкові записи, правильну кислоту в обох пробах, чистоту, об’єми 30 мл і баланс вуглецю."
  ],
  "carbonate.record.baseline": [
    "Record carbonate/control baselines",
    "Salvesta karbonaadi ja kontrolli lähteproovid",
    "Записать исходные карбонат и контроль",
    "Записати початкові карбонат і контроль"
  ],
  "carbonate.record.acid": [
    "Record acid comparison",
    "Salvesta happevõrdlus",
    "Записать сравнение после кислоты",
    "Записати порівняння після кислоти"
  ],
  "carbonate.stage.baseline": [
    "Baseline",
    "Lähteproov",
    "Исходная проба",
    "Початкова проба"
  ],
  "carbonate.stage.acid": [
    "After acid",
    "Pärast hapet",
    "После кислоты",
    "Після кислоти"
  ],
  "carbonate.measurement": [
    "{stage} · {v}: {volume} mL · {appearance} · model CO₂ released {gas} mmol · carbon remaining {remaining} mmol · total carbon {total} mmol",
    "{stage} · {v}: {volume} mL · {appearance} · mudeli eraldunud CO₂ {gas} mmol · süsinikku alles {remaining} mmol · kogu süsinik {total} mmol",
    "{stage} · {v}: {volume} мл · {appearance} · CO₂ выделилось в модели {gas} ммоль · углерода осталось {remaining} ммоль · всего углерода {total} ммоль",
    "{stage} · {v}: {volume} мл · {appearance} · CO₂ виділилося в моделі {gas} ммоль · вуглецю залишилось {remaining} ммоль · усього вуглецю {total} ммоль"
  ],
  "carbonate.gas": [
    "Gas released",
    "Gaas eraldus",
    "Газ выделился",
    "Газ виділився"
  ],
  "carbonate.noGas": [
    "No CO₂ released",
    "CO₂ ei eraldunud",
    "CO₂ не выделился",
    "CO₂ не виділився"
  ],
  "carbonate.row.gas": [
    "Which sample released CO₂?",
    "Milline proov eraldas CO₂?",
    "Какая проба выделила CO₂?",
    "Яка проба виділила CO₂?"
  ],
  "carbonate.row.equation": [
    "Net ionic equation",
    "Lühendatud ioonvõrrand",
    "Сокращённое ионное уравнение",
    "Скорочене йонне рівняння"
  ],
  "carbonate.option.A": [
    "A only",
    "Ainult A",
    "Только A",
    "Лише A"
  ],
  "carbonate.option.B": [
    "B only",
    "Ainult B",
    "Только B",
    "Лише B"
  ],
  "carbonate.option.both": [
    "Both samples",
    "Mõlemad proovid",
    "Обе пробы",
    "Обидві проби"
  ],
  "carbonate.option.neither": [
    "Neither sample",
    "Kumbki proov ei eraldanud",
    "Ни одна проба",
    "Жодна проба"
  ],
  "carbonate.option.correct": [
    "CO₃²⁻ + 2H⁺ → CO₂ + H₂O",
    "CO₃²⁻ + 2H⁺ → CO₂ + H₂O",
    "CO₃²⁻ + 2H⁺ → CO₂ + H₂O",
    "CO₃²⁻ + 2H⁺ → CO₂ + H₂O"
  ],
  "carbonate.option.wrong": [
    "CO₃²⁻ + H⁺ → CO₂ + H₂O",
    "CO₃²⁻ + H⁺ → CO₂ + H₂O",
    "CO₃²⁻ + H⁺ → CO₂ + H₂O",
    "CO₃²⁻ + H⁺ → CO₂ + H₂O"
  ],
  "mixing.reportLimits": [
    "Binary reference at 20–25 °C. Volumes are additive; contraction, mutual-solubility calculations and mixing enthalpy are not modelled. Layer order is bottom to top.",
    "Kahekomponentne võrdlus 20–25 °C juures. Ruumalad liituvad; kontraktsiooni, vastastikust lahustuvust ja segunemisentalpiat ei arvutata. Kihtide järjekord on alt üles.",
    "Двухкомпонентный пример при 20–25 °C. Объёмы складываются; контракция, взаимная растворимость и энтальпия смешения не рассчитываются. Слои перечислены снизу вверх.",
    "Двокомпонентний приклад за 20–25 °C. Об’єми додаються; контракція, взаємна розчинність і ентальпія змішування не розраховуються. Шари перелічені знизу вгору."
  ],
  "report.modelLimits": [
    "Model limits",
    "Mudeli piirid",
    "Ограничения модели",
    "Обмеження моделі"
  ],
  "report.shaking": [
    "Shaking recorded",
    "Loksutamine salvestatud",
    "Встряхивание записано",
    "Струшування записане"
  ],
  "report.yes": [
    "yes",
    "jah",
    "да",
    "так"
  ],
  "report.no": [
    "no",
    "ei",
    "нет",
    "ні"
  ],
  "report.water": [
    "Water",
    "Vesi",
    "Вода",
    "Вода"
  ],
  "report.organic": [
    "Organic solvent",
    "Orgaaniline lahusti",
    "Органический растворитель",
    "Органічний розчинник"
  ],
  "report.phaseCount": [
    "Phase count",
    "Faaside arv",
    "Число фаз",
    "Кількість фаз"
  ],
  "report.layerOrder": [
    "Layers: bottom to top",
    "Kihid alt üles",
    "Слои снизу вверх",
    "Шари знизу вгору"
  ]
};for(const [i,lang]of ["en","et","ru","uk"].entries())for(const [key,values]of Object.entries(rows))I18N[lang]["x."+key]=values[i];})();

(()=>{const rows={solv_hexane:["Hexane","Heksaan","Гексан","Гексан"],solv_dcm:["Dichloromethane","Diklorometaan","Дихлорметан","Дихлорометан"]};for(const [i,lang]of ["en","et","ru","uk"].entries())for(const [key,values]of Object.entries(rows))I18N[lang]["x."+key]=values[i];})();

(()=>{const rows={"neutral.title": ["Neutralisation or dilution?", "Neutralisatsioon või lahjendamine?", "Нейтрализация или разбавление?", "Нейтралізація чи розбавлення?"], "neutral.goal": ["K1-17 · Compare base addition with a matched water control using recorded model pH and temperature.", "K1-17 · Võrdle aluse lisamist võrdse veekontrolliga mudeli pH ja temperatuuri põhjal.", "K1-17 · Сравните добавление основания с равной добавкой воды по записям pH и температуры модели.", "K1-17 · Порівняйте додавання основи з однаковою добавкою води за записами pH і температури моделі."], "neutral.desc": ["Two matched acid samples, base versus water, before/after evidence and a justified conclusion.", "Kaks võrdset happeproovi, alus või vesi, enne/pärast tõendid ja põhjendatud järeldus.", "Две равные пробы кислоты, основание или вода, данные до/после и обоснованный вывод.", "Дві однакові проби кислоти, основа чи вода, дані до/після й обґрунтований висновок."], "neutral.steps": ["Wear goggles and gloves. A and B each contain 20 mL 0.10 M HCl. Keep both at the same room temperature, with no heating or added indicators. Record both baselines.|Use the 10 mL pipette to add exactly 3.00 mL of 0.50 M NaOH to A. Empty and rinse the pipette into the sink, then add exactly 3.00 mL water to B. Both samples must end at 23.00 mL.|Record the comparison promptly, before the warmth dissipates. The guide records actual model pH and sample temperature; supplied thermometers can be used to explore temperature separately. Refresh the sample inspector as needed.|Identify which sample underwent neutralisation and justify it using both the pH and temperature comparison. B is a no-base dilution control: the water addition alone does not consume acid. A consumes part of the acid and remains acidic.|These are simulation observations, not a physical pH measurement or validated reaction-enthalpy experiment. Equal-volume controls do not make real heat losses identical. If you wait too long or change the setup, Start over clears the trial and prepares fresh samples.", "Pane ette prillid ja kätte kindad. A ja B sisaldavad kumbki 20 mL 0,10 M HCl. Hoia need samal toatemperatuuril, kuumutamata ja indikaatorita. Salvesta mõlemad lähteproovid.|Lisa 10 mL pipetiga A-sse täpselt 3,00 mL 0,50 M NaOH. Tühjenda ja loputa pipett kraanikaussi ning lisa B-sse täpselt 3,00 mL vett. Mõlema lõppmaht peab olema 23,00 mL.|Salvesta võrdlus kohe, enne soojuse hajumist. Juhend salvestab mudeli tegeliku pH ja proovi temperatuuri; kaasasolevate termomeetritega saab temperatuuri eraldi uurida. Vajadusel värskenda proovi vaatlust.|Tuvasta neutraliseerunud proov ja põhjenda seda nii pH kui ka temperatuuri võrdlusega. B on aluseta lahjenduskontroll: ainult vee lisamine hapet ei kuluta. A-s kulub osa happest ning proov jääb happeliseks.|Need on mudeli vaatlused, mitte füüsiline pH mõõtmine ega valideeritud reaktsioonientalpia katse. Võrdsed mahud ei taga tegelikus katses võrdset soojuskadu. Liigse ootamise või muudetud katse korral alusta värskete proovidega uuesti.", "Наденьте очки и перчатки. В A и B по 20 мл 0,10 М HCl. Держите их при одинаковой комнатной температуре без нагрева и индикатора. Запишите исходные пробы.|Пипеткой на 10 мл добавьте в A ровно 3,00 мл 0,50 М NaOH. Опорожните и промойте пипетку в раковину, затем добавьте в B ровно 3,00 мл воды. Оба конечных объёма — 23,00 мл.|Запишите сравнение сразу, пока тепло не рассеялось. Руководство записывает фактические pH модели и температуру пробы; имеющиеся термометры позволяют отдельно исследовать температуру. При необходимости обновляйте просмотр пробы.|Укажите нейтрализованную пробу и обоснуйте ответ сравнением pH и температуры. B — контроль разбавления без основания: одна вода не расходует кислоту. В A расходуется часть кислоты, и проба остаётся кислой.|Это наблюдения симуляции, а не физическое измерение pH или проверенный опыт по энтальпии реакции. Равные объёмы не гарантируют одинаковых реальных теплопотерь. При долгом ожидании или изменении условий начните заново со свежими пробами.", "Надягніть окуляри й рукавички. У A та B по 20 мл 0,10 М HCl. Тримайте їх за однакової кімнатної температури без нагрівання й індикатора. Запишіть початкові проби.|Піпеткою на 10 мл додайте до A рівно 3,00 мл 0,50 М NaOH. Спорожніть і промийте піпетку в раковину, потім додайте до B рівно 3,00 мл води. Обидва кінцеві об’єми — 23,00 мл.|Запишіть порівняння одразу, поки тепло не розсіялося. Інструкція записує фактичні pH моделі й температуру проби; наявні термометри дають змогу окремо дослідити температуру. За потреби оновлюйте перегляд проби.|Вкажіть нейтралізовану пробу й обґрунтуйте відповідь порівнянням pH і температури. B — контроль розбавлення без основи: сама вода не витрачає кислоту. У A витрачається частина кислоти, і проба лишається кислою.|Це спостереження симуляції, а не фізичне вимірювання pH чи перевірений дослід з ентальпії реакції. Рівні об’єми не гарантують однакових реальних тепловтрат. За довгого очікування чи змінених умов почніть знову зі свіжими пробами."], "neutral.start": ["Record matched acid baselines.", "Salvesta võrdsed happe lähteproovid.", "Запишите равные исходные пробы кислоты.", "Запишіть однакові початкові проби кислоти."], "neutral.done": ["Your recorded comparison supports neutralisation in A and dilution in B.", "Salvestatud võrdlus toetab A neutraliseerumist ja B lahjendamist.", "Записанное сравнение подтверждает нейтрализацию в A и разбавление в B.", "Записане порівняння підтверджує нейтралізацію в A й розбавлення в B."], "neutral.sensory": ["Use recorded pH and temperature, not taste or touch.", "Kasuta salvestatud pH-d ja temperatuuri, ära maitse ega puutu.", "Используйте записи pH и температуры, не вкус или прикосновение.", "Використовуйте записи pH й температури, не смак чи дотик."], "neutral.notReady": ["Check PPE, baselines, correct base/water destinations, 23 mL final samples and prompt temperature recording. Start over if samples have cooled or changed.", "Kontrolli kaitsevahendeid, lähteproove, aluse/vee sihtkohti, 23 mL lõppmahte ja õigeaegset temperatuurikirjet. Jahtunud või muudetud proovidega alusta uuesti.", "Проверьте СИЗ, исходные записи, основание/воду в нужных пробах, объёмы 23 мл и своевременную температуру. Остывшие или изменённые пробы требуют перезапуска.", "Перевірте ЗІЗ, початкові записи, основу/воду в потрібних пробах, об’єми 23 мл і своєчасну температуру. Охололі чи змінені проби потребують перезапуску."], "neutral.record.baseline": ["Record acid baselines", "Salvesta happe lähteproovid", "Записать исходные пробы кислоты", "Записати початкові проби кислоти"], "neutral.record.compared": ["Record base/water comparison", "Salvesta aluse/vee võrdlus", "Записать сравнение основания и воды", "Записати порівняння основи й води"], "neutral.measurement": ["{v}: {volume} mL · model pH {ph} · {temp} °C · change {delta} °C", "{v}: {volume} mL · mudeli pH {ph} · {temp} °C · muutus {delta} °C", "{v}: {volume} мл · pH модели {ph} · {temp} °C · изменение {delta} °C", "{v}: {volume} мл · pH моделі {ph} · {temp} °C · зміна {delta} °C"], "neutral.row.reaction": ["Which sample underwent neutralisation?", "Millises proovis toimus neutralisatsioon?", "В какой пробе шла нейтрализация?", "У якій пробі відбулася нейтралізація?"], "neutral.row.reason": ["Evidence-based explanation", "Tõenditel põhinev seletus", "Объяснение на основе данных", "Пояснення на основі даних"], "neutral.option.A": ["A only", "Ainult A", "Только A", "Лише A"], "neutral.option.both": ["Both A and B", "Nii A kui B", "Обе A и B", "Обидві A та B"], "neutral.option.evidence": ["A has a larger pH rise and warms; B has little temperature change. Both remain acidic.", "A pH tõuseb rohkem ja proov soojeneb; B temperatuur peaaegu ei muutu. Mõlemad jäävad happeliseks.", "В A pH растёт сильнее и проба теплеет; температура B почти не меняется. Обе остаются кислыми.", "У A pH зростає більше й проба теплішає; температура B майже не змінюється. Обидві лишаються кислими."], "neutral.option.dilution": ["Any equal liquid addition neutralises acid", "Igasugune võrdne vedelikulisand neutraliseerib happe", "Любая равная добавка жидкости нейтрализует кислоту", "Будь-яка однакова добавка рідини нейтралізує кислоту"], "pipetteWaste": ["Pipette waste: {v} mL · sink {s} mL · put down {p} mL", "Pipetijääk: {v} mL · kraanikaussi {s} mL · mahapanekul {p} mL", "Отходы пипетки: {v} мл · в раковину {s} мл · при укладке {p} мл", "Відходи піпетки: {v} мл · до раковини {s} мл · при покладанні {p} мл"], "pipSpill": ["Remaining aliquot {a} collected as pipette waste.", "Allesjäänud kogus {a} koguti pipetijäägiks.", "Остаток {a} собран как отходы пипетки.", "Залишок {a} зібрано як відходи піпетки."], "mixing.prediction": ["Predict A/B phases before transferring solvent; explain why (10–500 characters).", "Ennusta A/B faase enne lahusti ülekannet; põhjenda (10–500 märki).", "Предскажите фазы A/B до переноса растворителя; обоснуйте (10–500 знаков).", "Передбачте фази A/B до перенесення розчинника; обґрунтуйте (10–500 знаків)."], "mixing.predict.oneTwo": ["A: one; B: two", "A: üks; B: kaks", "A: одна; B: две", "A: одна; B: дві"], "mixing.predict.bothOne": ["Both one phase", "Mõlemad üks faas", "Обе одна фаза", "Обидві одна фаза"], "mixing.predict.bothTwo": ["Both two phases", "Mõlemad kaks faasi", "Обе две фазы", "Обидві дві фази"], "mixing.predict.twoOne": ["A: two; B: one", "A: kaks; B: üks", "A: две; B: одна", "A: дві; B: одна"], "mixing.savePrediction": ["Save prediction", "Salvesta ennustus", "Сохранить прогноз", "Зберегти прогноз"], "mixing.predictionFirst": ["Record clean baselines and save a prediction with a reason before any transfer. A saved prediction cannot be edited; reset for a new trial.", "Salvesta puhtad lähteproovid ning põhjendatud ennustus enne ülekannet. Salvestatud ennustust ei saa muuta; uueks katseks alusta uuesti.", "Запишите чистые исходные пробы и сохраните обоснованный прогноз до переноса. Сохранённый прогноз не редактируется; для нового опыта начните заново.", "Запишіть чисті початкові проби й збережіть обґрунтований прогноз до перенесення. Збережений прогноз не редагується; для нового досліду почніть знову."], "mixing.predictionSaved": ["Prediction saved: {prediction}. Reason: {reason}", "Ennustus salvestatud: {prediction}. Põhjendus: {reason}", "Прогноз сохранён: {prediction}. Обоснование: {reason}", "Прогноз збережено: {prediction}. Обґрунтування: {reason}"], "mixing.predictionSupported": ["Your recorded phases support the original prediction.", "Salvestatud faasid toetavad algset ennustust.", "Записанные фазы подтверждают исходный прогноз.", "Записані фази підтверджують початковий прогноз."], "mixing.predictionRevised": ["Your recorded phases call for revising the prediction. An incorrect prediction is valid inquiry; use evidence for your final explanation.", "Salvestatud faasid nõuavad ennustuse muutmist. Vale ennustus on uurimuses lubatud; lõppseletus põhinegu tõenditel.", "Записанные фазы требуют пересмотра прогноза. Неверный прогноз допустим в исследовании; итоговое объяснение опирается на данные.", "Записані фази потребують перегляду прогнозу. Хибний прогноз допустимий у дослідженні; підсумкове пояснення спирається на дані."]};for(const [i,lang]of ["en","et","ru","uk"].entries())for(const [key,values]of Object.entries(rows))I18N[lang]["x."+key]=values[i];for(const lang of ["en","et","ru","uk"]){const parts=I18N[lang]["x.mixing.steps"].split("|");parts.splice(2,0,I18N[lang]["x.mixing.predictionFirst"]);I18N[lang]["x.mixing.steps"]=parts.join("|");}})();

(()=>{const rows={
  "agclSeries.title": [
    "When does the precipitate stop increasing?",
    "Millal sademe kogus enam ei kasva?",
    "Когда количество осадка перестаёт расти?",
    "Коли кількість осаду перестає зростати?"
  ],
  "agclSeries.goal": [
    "K1-17 · Use a controlled silver-nitrate dose series to identify the limiting ion from actual precipitate and dissolved-ion evidence.",
    "K1-17 · Tuvasta piirav ioon hõbenitraadi kontrollitud doosiseeria, sademe ja lahustunud ioonide tõendite põhjal.",
    "K1-17 · Определите лимитирующий ион по контролируемой серии добавок нитрата серебра, осадку и растворённым ионам.",
    "K1-17 · Визначте лімітуючий йон за контрольованою серією добавок нітрату срібла, осадом і розчиненими йонами."
  ],
  "agclSeries.desc": [
    "Three equal AgNO₃ additions, a matched water control, recorded growth/plateau and conserved silver/chloride.",
    "Kolm võrdset AgNO₃ lisandit, võrdne veekontroll, kasvu/platoo kirjed ja hõbeda/kloriidi bilanss.",
    "Три равные добавки AgNO₃, равный водный контроль, записи роста/плато и баланс серебра/хлорида.",
    "Три однакові добавки AgNO₃, однаковий водний контроль, записи зростання/плато й баланс срібла/хлориду."
  ],
  "agclSeries.steps": [
    "Wear goggles and gloves. A and B each contain 20 mL 0.050 M NaCl (1.000 mmol chloride), with a matched dilute nitric-acid background. C contains 20 mL 0.10 M AgNO₃. Record all three baselines; keep the donors and controls.|Use the 10 mL pipette to transfer exactly 5.00 mL from C to A. Empty and rinse into the sink, then add 5.00 mL water to B. Record the first dose at matched 25 mL volumes.|Repeat the same 5.00 mL AgNO₃ and 5.00 mL water additions. Record the second dose at 30 mL each. C must now retain 10 mL. Compare the actual model AgCl amount and dissolved chloride.|Repeat once more, recording the third dose at 35 mL each; C must retain 5 mL. Does extra AgNO₃ still make appreciably more precipitate? Use dissolved Ag⁺ and Cl⁻ amounts to explain the plateau.|Choose the limiting ion and an evidence-based explanation. Record every stage in order. The water control must stay free of AgCl; settling changes appearance, not total precipitate amount. Ag⁺ + Cl⁻ → AgCl(s).|The guide shows equilibrium-model amounts in mmol, not measured sediment mass or a physically filtered supernatant. Trace dissolved ions remain at equilibrium; approximate plateaus are not exact zero-solubility claims. No complexation, filtration, kinetics or photochemistry is modelled here. Start over clears the trial.",
    "Pane ette prillid ja kätte kindad. A ja B sisaldavad kumbki 20 mL 0,050 M NaCl (1,000 mmol kloriidi), võrdse lahja lämmastikhappe taustaga. C sisaldab 20 mL 0,10 M AgNO₃. Salvesta kõik lähteproovid ja säilita lähteanumad ning kontroll.|Kanna 10 mL pipetiga C-st A-sse täpselt 5,00 mL. Tühjenda ja loputa kraanikaussi ning lisa B-sse 5,00 mL vett. Salvesta esimene doos võrdsetel 25 mL ruumaladel.|Korda 5,00 mL AgNO₃ ja 5,00 mL vee lisamist. Salvesta teine doos 30 mL juures. C-s peab säilima 10 mL. Võrdle mudeli tegelikku AgCl kogust ja lahustunud kloriidi.|Korda veel kord ja salvesta kolmas doos 35 mL juures; C-s peab säilima 5 mL. Kas lisa-AgNO₃ annab veel märgatavalt sadet? Selgita platood lahustunud Ag⁺ ja Cl⁻ kogustega.|Vali piirav ioon ja tõenditel põhinev seletus. Salvesta etapid järjekorras. Veekontrollis ei tohi AgCl tekkida; settimine muudab välimust, mitte sademe üldkogust. Ag⁺ + Cl⁻ → AgCl(s).|Juhend näitab tasakaalumudeli mmol-e, mitte mõõdetud sette massi või füüsiliselt filtreeritud lahust. Tasakaalus säilivad ioonide jäljed; ligikaudne platoo ei tähenda null-lahustuvust. Komplekse, filtreerimist, kineetikat ega fotokeemiat siin ei modelleerita. Alusta uuesti kustutab katse.",
    "Наденьте очки и перчатки. В A и B по 20 мл 0,050 М NaCl (1,000 ммоль хлорида) с одинаковым фоном разбавленной азотной кислоты. C содержит 20 мл 0,10 М AgNO₃. Запишите все исходные пробы; сохраните донор и контроль.|Пипеткой на 10 мл перенесите ровно 5,00 мл из C в A. Опорожните и промойте в раковину, затем добавьте 5,00 мл воды в B. Запишите первую добавку при равных объёмах 25 мл.|Повторите добавки 5,00 мл AgNO₃ и 5,00 мл воды. Запишите второй этап при 30 мл. В C должно остаться 10 мл. Сравните фактическое количество AgCl в модели и растворённый хлорид.|Повторите ещё раз и запишите третий этап при 35 мл; в C должно остаться 5 мл. Даёт ли избыток AgNO₃ заметно больше осадка? Объясните плато количествами растворённых Ag⁺ и Cl⁻.|Выберите лимитирующий ион и объяснение на основе данных. Записывайте этапы по порядку. В водном контроле AgCl не образуется; оседание меняет вид, а не общее количество осадка. Ag⁺ + Cl⁻ → AgCl(s).|Руководство показывает количества равновесной модели в ммоль, а не измеренную массу осадка или физически отфильтрованный раствор. Следы ионов остаются в равновесии; приблизительное плато не означает нулевую растворимость. Комплексообразование, фильтрация, кинетика и фотохимия здесь не моделируются. Начать заново очищает опыт.",
    "Надягніть окуляри й рукавички. У A та B по 20 мл 0,050 М NaCl (1,000 ммоль хлориду) з однаковим фоном розбавленої азотної кислоти. C містить 20 мл 0,10 М AgNO₃. Запишіть усі початкові проби; збережіть донор і контроль.|Піпеткою на 10 мл перенесіть рівно 5,00 мл із C до A. Спорожніть і промийте до раковини, потім додайте 5,00 мл води до B. Запишіть першу добавку за однакових об’ємів 25 мл.|Повторіть добавки 5,00 мл AgNO₃ і 5,00 мл води. Запишіть другий етап за 30 мл. У C має лишитися 10 мл. Порівняйте фактичну кількість AgCl у моделі й розчинений хлорид.|Повторіть ще раз і запишіть третій етап за 35 мл; у C має лишитися 5 мл. Чи дає надлишок AgNO₃ помітно більше осаду? Поясніть плато кількостями розчинених Ag⁺ та Cl⁻.|Виберіть лімітуючий йон і пояснення на основі даних. Записуйте етапи за порядком. У водному контролі AgCl не утворюється; осідання змінює вигляд, а не загальну кількість осаду. Ag⁺ + Cl⁻ → AgCl(s).|Інструкція показує кількості рівноважної моделі в ммоль, а не виміряну масу осаду чи фізично відфільтрований розчин. Сліди йонів лишаються в рівновазі; приблизне плато не означає нульову розчинність. Комплексоутворення, фільтрація, кінетика й фотохімія тут не моделюються. Почати знову очищає дослід."
  ],
  "agclSeries.start": [
    "Record all baselines before the first dose.",
    "Salvesta kõik lähteproovid enne esimest doosi.",
    "Запишите все исходные пробы до первой добавки.",
    "Запишіть усі початкові проби до першої добавки."
  ],
  "agclSeries.done": [
    "The recorded plateau and dissolved-ion evidence support chloride as the limiting ion.",
    "Salvestatud platoo ja lahustunud ioonid toetavad kloriidi kui piirava iooni järeldust.",
    "Записанные плато и растворённые ионы подтверждают, что лимитирует хлорид.",
    "Записані плато й розчинені йони підтверджують, що лімітує хлорид."
  ],
  "agclSeries.sensory": [
    "Observe particles and recorded amounts; do not touch or taste reagents.",
    "Vaatle osakesi ja salvestatud koguseid; ära puutu ega maitse reagente.",
    "Наблюдайте частицы и записи; не трогайте и не пробуйте реактивы.",
    "Спостерігайте частинки й записи; не торкайтеся й не куштуйте реактиви."
  ],
  "agclSeries.notReady": [
    "Check PPE, stage order, clean samples, correct C-to-A doses and B water controls, matched volumes and donor residue.",
    "Kontrolli kaitsevahendeid, etappide järjekorda, proove, C→A doose, B veekontrolli, võrdseid ruumalasid ja lähteproovi jääki.",
    "Проверьте СИЗ, порядок этапов, чистоту, дозы C→A, водный контроль B, равные объёмы и остаток донора.",
    "Перевірте ЗІЗ, порядок етапів, чистоту, дози C→A, водний контроль B, однакові об’єми й залишок донора."
  ],
  "agclSeries.measurement": [
    "{stage} · {v}: {volume} mL · model AgCl {ppt} mmol · dissolved Ag⁺ {ag} mmol · dissolved Cl⁻ {cl} mmol",
    "{stage} · {v}: {volume} mL · mudeli AgCl {ppt} mmol · lahustunud Ag⁺ {ag} mmol · lahustunud Cl⁻ {cl} mmol",
    "{stage} · {v}: {volume} мл · AgCl модели {ppt} ммоль · растворено Ag⁺ {ag} ммоль · растворено Cl⁻ {cl} ммоль",
    "{stage} · {v}: {volume} мл · AgCl моделі {ppt} ммоль · розчинено Ag⁺ {ag} ммоль · розчинено Cl⁻ {cl} ммоль"
  ],
  "agclSeries.row.limit": [
    "Which ion limits further precipitation?",
    "Milline ioon piirab edasist sadenemist?",
    "Какой ион ограничивает дальнейшее осаждение?",
    "Який йон обмежує подальше осадження?"
  ],
  "agclSeries.row.evidence": [
    "Explanation from recorded amounts",
    "Seletus salvestatud kogustest",
    "Объяснение по записанным количествам",
    "Пояснення за записаними кількостями"
  ],
  "agclSeries.option.chloride": [
    "Chloride",
    "Kloriid",
    "Хлорид",
    "Хлорид"
  ],
  "agclSeries.option.silver": [
    "Silver",
    "Hõbe",
    "Серебро",
    "Срібло"
  ],
  "agclSeries.option.plateau": [
    "AgCl approaches a plateau while excess dissolved silver remains",
    "AgCl läheneb platoole, samal ajal jääb lahusesse hõbeda liig",
    "AgCl выходит на плато, а избыток серебра остаётся растворённым",
    "AgCl виходить на плато, а надлишок срібла лишається розчиненим"
  ],
  "agclSeries.option.settling": [
    "Settling destroyed chloride so less solid is visible",
    "Settimine hävitas kloriidi, mistõttu sadet on vähem näha",
    "Оседание уничтожило хлорид, поэтому видно меньше осадка",
    "Осідання знищило хлорид, тому видно менше осаду"
  ],
  "pipetteReturnBlocked": [
    "Return to stock blocked. Keep the aliquot for a receiving vessel or discharge it to waste.",
    "Varupudelisse tagastamine blokeeriti. Kanna kogus vastuvõtuanumasse või jäätmetesse.",
    "Возврат в запас заблокирован. Перенесите порцию в приёмный сосуд или в отходы.",
    "Повернення до запасу заблоковане. Перенесіть порцію до приймальної посудини або у відходи."
  ],
  "neutral.stage.baseline": [
    "Baseline",
    "Lähteproov",
    "Исходная проба",
    "Початкова проба"
  ],
  "neutral.stage.compared": [
    "After base/water",
    "Pärast alust/vett",
    "После основания/воды",
    "Після основи/води"
  ],
  "neutral.reportLimits": [
    "pH and temperature are simulation observations, not physical instrument readings or validated reaction enthalpy. Both final samples remain acidic after partial neutralisation. Dose volumes below are derived from recorded sample-volume changes; protocol values are nominal.",
    "pH ja temperatuur on mudeli vaatlused, mitte füüsilise mõõteriista näidud ega valideeritud reaktsioonientalpia. Mõlemad lõpp-proovid jäävad osalise neutralisatsiooni järel happeliseks. Lisatud ruumalad leitakse salvestatud proovimahu muutusest; protokolliväärtused on nominaalsed.",
    "pH и температура — наблюдения симуляции, не показания физических приборов или проверенная энтальпия реакции. Обе конечные пробы остаются кислыми после частичной нейтрализации. Объёмы добавок выведены из записанных изменений объёма пробы; значения протокола номинальны.",
    "pH і температура — спостереження симуляції, не покази фізичних приладів чи перевірена ентальпія реакції. Обидві кінцеві проби лишаються кислими після часткової нейтралізації. Об’єми добавок виведено із записаних змін об’єму проби; значення протоколу номінальні."
  ],
  "report.deltaTemperature": [
    "Temperature change",
    "Temperatuuri muutus",
    "Изменение температуры",
    "Зміна температури"
  ],
  "report.sodium": [
    "Total Na",
    "Na üldkogus",
    "Всего Na",
    "Усього Na"
  ],
  "report.chloride": [
    "Total Cl",
    "Cl üldkogus",
    "Всего Cl",
    "Усього Cl"
  ],
  "report.neutralised": [
    "Neutralised equivalents",
    "Neutraliseeritud ekvivalendid",
    "Нейтрализованные эквиваленты",
    "Нейтралізовані еквіваленти"
  ],
  "report.additions": [
    "Recorded additions",
    "Salvestatud lisandid",
    "Записанные добавки",
    "Записані добавки"
  ],
  "report.reagent": [
    "Reagent",
    "Reagent",
    "Реактив",
    "Реактив"
  ],
  "report.baseMmol": [
    "Added base equivalents",
    "Lisatud aluse ekvivalendid",
    "Добавленные эквиваленты основания",
    "Додані еквіваленти основи"
  ],
  "agclSeries.stage.baseline": [
    "Baseline",
    "Lähteproov",
    "Исходная проба",
    "Початкова проба"
  ],
  "agclSeries.record.baseline": [
    "Record Baseline",
    "Salvesta: Lähteproov",
    "Записать: Исходная проба",
    "Записати: Початкова проба"
  ],
  "agclSeries.stage.first": [
    "First dose",
    "Esimene doos",
    "Первая добавка",
    "Перша добавка"
  ],
  "agclSeries.record.first": [
    "Record First dose",
    "Salvesta: Esimene doos",
    "Записать: Первая добавка",
    "Записати: Перша добавка"
  ],
  "agclSeries.stage.equivalent": [
    "Second dose",
    "Teine doos",
    "Вторая добавка",
    "Друга добавка"
  ],
  "agclSeries.record.equivalent": [
    "Record Second dose",
    "Salvesta: Teine doos",
    "Записать: Вторая добавка",
    "Записати: Друга добавка"
  ],
  "agclSeries.stage.excess": [
    "Third dose",
    "Kolmas doos",
    "Третья добавка",
    "Третя добавка"
  ],
  "agclSeries.record.excess": [
    "Record Third dose",
    "Salvesta: Kolmas doos",
    "Записать: Третья добавка",
    "Записати: Третя добавка"
  ]
};for(const [i,lang]of ["en","et","ru","uk"].entries())for(const [key,values]of Object.entries(rows))I18N[lang]["x."+key]=values[i];})();
// Dose-series report fields preserve model inventories, including donor C.
for (const [lang, words] of Object.entries({
 en:['Stage','Total silver','Total chloride','Dissolved silver','Dissolved chloride','Silver added','Donor volume','Donor silver remaining','Control water added','Recorded dose progression','Equilibrium inventories in mmol, not measured solid mass or filtered solution. No complexation, kinetic or photochemical model.'],
 et:['Etapp','Hõbedat kokku','Kloriidi kokku','Lahustunud hõbe','Lahustunud kloriid','Lisatud hõbe','Doonori ruumala','Doonoris alles hõbe','Kontrollile lisatud vesi','Registreeritud lisamiste käik','Tasakaalulised ainehulgad millimoolides, mitte mõõdetud tahke aine mass ega filtreeritud lahus. Komplekside, kineetika ja fotokeemia mudel puudub.'],
 ru:['Этап','Всего серебра','Всего хлорида','Растворённое серебро','Растворённый хлорид','Добавленное серебро','Объём донора','Серебро в доноре','Вода для контроля','Записанная последовательность добавлений','Равновесные количества в ммоль, не измеренная масса осадка или фильтрованный раствор. Без моделирования комплексов, кинетики и фотохимии.'],
 uk:['Етап','Усього срібла','Усього хлориду','Розчинене срібло','Розчинений хлорид','Додане срібло','Об’єм донора','Срібло в донорі','Вода для контролю','Записана послідовність додавань','Рівноважні кількості в ммоль, не виміряна маса осаду чи фільтрований розчин. Без моделювання комплексів, кінетики та фотохімії.']
})){
 const keys=['stage','silverTotal','chlorideTotal','dissolvedSilver','dissolvedChloride','silverAdded','donorVolume','donorSilver','waterAdded','doseProgression'];
 keys.forEach((key,i)=>I18N[lang]['x.report.'+key]=words[i]);I18N[lang]['x.agclSeries.reportLimits']=words[10];
}

(()=>{const rows={"title": ["Plan a food-acid dilution experiment", "Kavanda toiduhappe lahjendamise katse", "Спланируйте опыт по разбавлению пищевой кислоты", "Сплануйте дослід із розбавлення харчової кислоти"], "goal": ["K3-19 · Plan, control, repeat and justify a practical organic investigation.", "K3-19 · Kavanda, kontrolli ja korda orgaanilise keemia katset ning põhjenda järeldust.", "K3-19 · Спланируйте органический опыт с контролем, повторами и обоснованием.", "K3-19 · Сплануйте органічний дослід із контролем, повторами та обґрунтуванням."], "desc": ["Does adding water change an organic acid’s pH? Plan a controlled comparison and repeat it.", "Kas vee lisamine muudab orgaanilise happe pH-d? Kavanda kontrollkatse ja korda seda.", "Меняет ли вода pH органической кислоты? Спланируйте сравнение и повторите его.", "Чи змінює вода pH органічної кислоти? Сплануйте порівняння й повторіть його."], "steps": ["Wear goggles and gloves. A contains 20 mL 0.10 M ethanoic acid; B contains 20 mL water. Keep both at the same room temperature (20–25 °C), without heating, indicator or other reagents.|Write your question and edit the safe procedure. Select the independent variable, controls and apparatus; save the plan before changing either sample. Your written plan is retained for teacher review.|Record the baseline. With the 10 mL pipette, add two 10 mL portions of water to A and two to B. Both must reach 40 mL. Do not remove any sample. Record diluted pH from the model and retain the trial.|Start a fresh repeat using the same plan, then record baseline, add the same water volumes, record the diluted samples and retain the second trial. Compare both saved trials before answering.|Explain why A remains acidic although its pH rises, using unchanged acid amount and increased volume. Use B to check that water alone stays near pH 7. These deterministic model repeats check the procedure; they do not estimate real measurement uncertainty.", "Pane ette prillid ja kätte kindad. A sisaldab 20 mL 0,10 M etaanhapet, B 20 mL vett. Hoia mõlemad samal toatemperatuuril (20–25 °C), ilma kuumutamise, indikaatori ja muude reaktiivideta.|Kirjuta küsimus ja muuda ohutut tööjuhendit. Vali sõltumatu muutuja, kontrollid ja vahendid ning salvesta kava enne proovide muutmist. Kirjutatud kava säilib õpetajale ülevaatamiseks.|Salvesta lähteolukord. Lisa 10 mL pipetiga A-sse kaks 10 mL portsjonit vett ja B-sse samuti kaks. Mõlema maht peab olema 40 mL. Ära eemalda proovi. Salvesta lahjendatud proovide mudeli pH ja katsekord.|Alusta sama kavaga värsket korduskatset: salvesta algseis, lisa samad veekogused, salvesta lahjendatud proovid ja teine katsekord. Võrdle mõlemat salvestatud katset enne vastamist.|Põhjenda, miks A jääb happeliseks, kuigi pH tõuseb: happe hulk säilib ja maht suureneb. B näitab, et vesi püsib pH 7 lähedal. Deterministlikud mudelikordused kontrollivad töövõtet, mitte tegelikku mõõtemääramatust.", "Наденьте очки и перчатки. В A — 20 мл 0,10 М этановой кислоты, в B — 20 мл воды. Держите их при одинаковой комнатной температуре (20–25 °C), без нагрева, индикатора и других реактивов.|Напишите вопрос, отредактируйте безопасную процедуру. Выберите независимую переменную, контроль и приборы; сохраните план до изменения проб. Текст плана сохраняется для проверки учителем.|Запишите исходные данные. Пипеткой на 10 мл добавьте в A две порции воды по 10 мл и столько же в B. Объём каждой пробы — 40 мл. Не отбирайте пробу. Запишите pH разбавленных проб из модели и сохраните опыт.|Начните свежий повтор по тому же плану: запишите исходные данные, добавьте те же объёмы воды, запишите разбавленные пробы и сохраните второй опыт. Перед ответом сравните оба опыта.|Объясните, почему A остаётся кислой при росте pH: количество кислоты прежнее, объём больше. B проверяет, что вода остаётся около pH 7. Детерминированные повторы модели проверяют процедуру, но не оценивают погрешность реальных измерений.", "Надягніть окуляри й рукавички. В A — 20 мл 0,10 М етанової кислоти, у B — 20 мл води. Тримайте їх за однакової кімнатної температури (20–25 °C), без нагрівання, індикатора й інших реактивів.|Напишіть запитання, відредагуйте безпечну процедуру. Виберіть незалежну змінну, контроль та обладнання; збережіть план до зміни проб. Текст плану зберігається для перевірки вчителем.|Запишіть початкові дані. Піпеткою на 10 мл додайте в A дві порції води по 10 мл і стільки ж у B. Об’єм кожної проби — 40 мл. Не відбирайте пробу. Запишіть pH розбавлених проб із моделі та збережіть дослід.|Почніть свіжий повтор за тим самим планом: запишіть початкові дані, додайте ті самі об’єми води, запишіть розбавлені проби й збережіть другий дослід. Перед відповіддю порівняйте обидва досліди.|Поясніть, чому A залишається кислою за зростання pH: кількість кислоти та сама, об’єм більший. B перевіряє, що вода залишається біля pH 7. Детерміновані повтори моделі перевіряють процедуру, але не оцінюють похибку реальних вимірювань."], "start": ["Save a plan, record two fresh trials and explain the actual comparison.", "Salvesta kava ja kaks värsket katset ning põhjenda tegelikku võrdlust.", "Сохраните план и два свежих опыта, объясните фактическое сравнение.", "Збережіть план і два свіжі досліди, поясніть фактичне порівняння."], "done": ["Two controlled trials retained; the dilution conclusion is supported by current evidence.", "Kaks kontrollitud katset salvestatud; lahjendamise järeldust toetavad praegused tõendid.", "Два контролируемых опыта сохранены; вывод о разбавлении подтверждён текущими данными.", "Два контрольовані досліди збережено; висновок про розбавлення підтверджено поточними даними."], "scope": ["Ethanoic acid occurs in vinegar: this is a short food-chemistry connection. The sample is a labelled pure-acid-in-water reference, not a food mixture or biochemical pathway. pH is a simulation result from acetate equilibrium; ideal additive volumes, no real instrument readings or uncertainty estimate. No tasting or direct smelling.", "Etaanhapet leidub äädikas: see on lühike seos toidukeemiaga. Proov on märgistatud happe vesilahuse mudel, mitte toidusegu ega biokeemiline rada. pH tuleb atsetaadi tasakaalumudelist; mahud liituvad ideaalselt. Tegelikku mõõteriista ega määramatust ei modelleerita. Maitsmist ega otsest nuusutamist ei ole.", "Этановая кислота есть в уксусе: это краткая связь с химией пищи. Проба — обозначенный раствор чистой кислоты, не пищевая смесь и не биохимический путь. pH рассчитан моделью равновесия ацетата; объёмы идеально складываются. Нет реальных показаний прибора или оценки погрешности. Не пробуйте и не нюхайте напрямую.", "Етанова кислота є в оцті: це короткий зв’язок із хімією їжі. Проба — позначений розчин чистої кислоти, не харчова суміш і не біохімічний шлях. pH розраховано моделлю рівноваги ацетату; об’єми ідеально додаються. Немає реальних показів приладу чи оцінки похибки. Не куштуйте й не нюхайте безпосередньо."], "plan": ["Your practical plan", "Sinu katsekava", "Ваш план опыта", "Ваш план досліду"], "question": ["Research question (12–300 characters)", "Uurimisküsimus (12–300 märki)", "Вопрос исследования (12–300 знаков)", "Дослідницьке запитання (12–300 знаків)"], "procedure": ["Editable safe procedure (24–800 characters)", "Muudetav ohutu tööjuhend (24–800 märki)", "Редактируемая безопасная процедура (24–800 знаков)", "Редагована безпечна процедура (24–800 знаків)"], "procedureDefault": ["Wear goggles and gloves. Record both baselines at the same room temperature. Add two 10 mL water portions to each sample with the pipette; do not remove sample. Record both diluted samples, retain the trial and repeat with fresh samples.", "Kanna prille ja kindaid. Salvesta mõlema proovi algseis samal toatemperatuuril. Lisa pipetiga mõlemasse kaks 10 mL portsjonit vett; ära eemalda proovi. Salvesta lahjendatud proovid ja katsekord ning korda värskete proovidega.", "Наденьте очки и перчатки. Запишите исходные данные при одинаковой комнатной температуре. Пипеткой добавьте в каждую пробу две порции воды по 10 мл; не отбирайте пробу. Запишите разбавленные пробы, сохраните опыт и повторите со свежими пробами.", "Надягніть окуляри й рукавички. Запишіть початкові дані за однакової кімнатної температури. Піпеткою додайте в кожну пробу дві порції води по 10 мл; не відбирайте пробу. Запишіть розбавлені проби, збережіть дослід і повторіть зі свіжими пробами."], "independent": ["Independent variable", "Sõltumatu muutuja", "Независимая переменная", "Незалежна змінна"], "controls": ["Controlled conditions and blank", "Püsitingimused ja tühiproov", "Постоянные условия и холостая проба", "Сталі умови й холоста проба"], "equipment": ["Apparatus and observation", "Vahendid ja vaatlus", "Оборудование и наблюдение", "Обладнання й спостереження"], "save": ["Save plan before dosing", "Salvesta kava enne lisamist", "Сохранить план до добавления", "Зберегти план до додавання"], "planSaved": ["Plan saved and locked", "Kava salvestatud ja lukus", "План сохранён и закрыт", "План збережено й зафіксовано"], "planReview": ["Question and procedure text are retained for teacher review; automatic checks assess selected design, actual setup, repeats and the evidence-based explanation.", "Küsimus ja tööjuhend säilivad õpetajale; automaatkontroll hindab valitud katseplaani, tegelikku seadet, kordusi ja tõenduspõhist selgitust.", "Вопрос и процедура сохраняются для учителя; автоматически проверяются выбранный план, фактическая установка, повторы и объяснение по данным.", "Запитання й процедура зберігаються для вчителя; автоматично перевіряються обраний план, фактична установка, повтори та пояснення за даними."], "planFirst": ["Wear PPE, complete the question/procedure and select the valid design before changing samples. Start over if you dosed first.", "Kanna kaitsevahendeid, täida küsimus/tööjuhend ja vali sobiv katseplaan enne proovide muutmist. Kui lisasid varem, alusta uuesti.", "Наденьте защиту, заполните вопрос/процедуру и выберите верный план до изменения проб. Если уже добавляли, начните заново.", "Надягніть захист, заповніть запитання/процедуру й виберіть правильний план до зміни проб. Якщо вже додавали, почніть заново."], "notReady": ["Check PPE, saved plan, baseline, volumes, unchanged acid amount and matched room temperature. Retain only current evidence once.", "Kontrolli kaitsevahendeid, kava, algseisu, mahtusid, happe säilinud hulka ja ühtlast toatemperatuuri. Salvesta praegused tõendid ühe korra.", "Проверьте защиту, план, исходные данные, объёмы, сохранение кислоты и одинаковую комнатную температуру. Сохраняйте текущие данные один раз.", "Перевірте захист, план, початкові дані, об’єми, збереження кислоти й однакову кімнатну температуру. Зберігайте поточні дані один раз."], "baseline": ["Before dilution", "Enne lahjendamist", "До разбавления", "До розбавлення"], "diluted": ["After dilution", "Pärast lahjendamist", "После разбавления", "Після розбавлення"], "record.baseline": ["Record baseline", "Salvesta algseis", "Записать исходные данные", "Записати початкові дані"], "record.diluted": ["Record diluted samples", "Salvesta lahjendatud proovid", "Записать разбавленные пробы", "Записати розбавлені проби"], "blank": ["water blank", "vee tühiproov", "водная холостая проба", "водна холоста проба"], "measurement": ["{stage} · {v}: {volume} mL; acid {acid} mmol; model pH {ph}; {temp} °C", "{stage} · {v}: {volume} mL; hapet {acid} mmol; mudeli pH {ph}; {temp} °C", "{stage} · {v}: {volume} мл; кислота {acid} ммоль; pH модели {ph}; {temp} °C", "{stage} · {v}: {volume} мл; кислота {acid} ммоль; pH моделі {ph}; {temp} °C"], "retain": ["Retain this trial", "Säilita katsekord", "Сохранить этот опыт", "Зберегти цей дослід"], "retained": ["Trial {n} retained independently", "Katsekord {n} eraldi säilitatud", "Опыт {n} сохранён независимо", "Дослід {n} збережено незалежно"], "repeat": ["Start fresh repeat", "Alusta värsket korduskatset", "Начать свежий повтор", "Почати свіжий повтор"], "trial": ["Retained trial {n}", "Säilitatud katsekord {n}", "Сохранённый опыт {n}", "Збережений дослід {n}"], "needRepeats": ["Retain two fresh controlled trials and keep the current setup unchanged before checking your conclusion. Model repeats do not establish real measurement precision.", "Salvesta kaks värsket kontrollitud katset ja hoia praegune seadistus enne järelduse kontrolli muutmata. Mudelikordused ei tõenda tegelikku mõõtetäpsust.", "Сохраните два свежих контролируемых опыта и не меняйте текущую установку перед проверкой вывода. Повторы модели не устанавливают точность реальных измерений.", "Збережіть два свіжі контрольовані досліди й не змінюйте поточну установку перед перевіркою висновку. Повтори моделі не встановлюють точність реальних вимірювань."], "column.vessel": ["Sample", "Proov", "Проба", "Проба"], "column.volume": ["Volume / mL", "Maht / mL", "Объём / мл", "Об’єм / мл"], "column.pH": ["Model pH", "Mudeli pH", "pH модели", "pH моделі"], "column.acidMmol": ["Acid / mmol", "Hapet / mmol", "Кислота / ммоль", "Кислота / ммоль"], "option.waterAdded": ["Water added to each sample", "Mõlemale proovile lisatav vesi", "Добавляемая в обе пробы вода", "Додана в обидві проби вода"], "option.acidAdded": ["Extra acid added", "Lisatav lisahape", "Добавляемая кислота", "Додана кислота"], "option.volumeTemperature": ["Matched initial/final volumes and temperature; conserved acid in A; water blank B", "Võrdsed alg-/lõppmahud ja temperatuur; happe säilimine A-s; vee tühiproov B", "Равные начальные/конечные объёмы и температура; сохранение кислоты в A; водный контроль B", "Однакові початкові/кінцеві об’єми й температура; збереження кислоти в A; водний контроль B"], "option.colour": ["Only the beaker colour", "Ainult keeduklaasi värv", "Только цвет стакана", "Лише колір склянки"], "option.pipettePh": ["Beakers, 10 mL pipette and recorded model pH", "Keeduklaasid, 10 mL pipett ja salvestatud mudeli pH", "Стаканы, пипетка 10 мл и записанный pH модели", "Склянки, піпетка 10 мл і записаний pH моделі"], "option.spoon": ["Unmeasured spoon and tasting", "Mõõtmata lusikas ja maitsmine", "Ложка без измерений и проба на вкус", "Ложка без вимірювань і куштування"], "row.outcome": ["What do both trials show for A?", "Mida näitavad mõlemad katsed A kohta?", "Что показывают оба опыта для A?", "Що показують обидва досліди для A?"], "row.reason": ["Which explanation uses A and the blank evidence?", "Milline selgitus kasutab A ja tühiproovi tõendeid?", "Какое объяснение использует данные A и контроля?", "Яке пояснення використовує дані A й контролю?"], "row.repeat": ["What do these model repeats establish?", "Mida need mudelikordused kinnitavad?", "Что устанавливают эти повторы модели?", "Що встановлюють ці повтори моделі?"], "option.rises": ["pH rises but A remains acidic; B stays near pH 7", "pH tõuseb, A jääb happeliseks; B on pH 7 lähedal", "pH растёт, A остаётся кислой; B около pH 7", "pH зростає, A залишається кислою; B біля pH 7"], "option.neutral": ["Water neutralises A to pH 7", "Vesi neutraliseerib A pH-ni 7", "Вода нейтрализует A до pH 7", "Вода нейтралізує A до pH 7"], "option.concentration": ["A keeps 2 mmol acid in twice the volume; B checks water alone. Dilution lowers acid concentration without consuming acid.", "A-s säilib 2 mmol hapet kahekordses mahus; B kontrollib puhast vett. Lahjendamisel väheneb kontsentratsioon, hapet ei kulu.", "В A те же 2 ммоль кислоты в двойном объёме; B проверяет воду. Разбавление снижает концентрацию, не расходуя кислоту.", "В A ті самі 2 ммоль кислоти в подвійному об’ємі; B перевіряє воду. Розбавлення знижує концентрацію, не витрачаючи кислоту."], "option.lost": ["The acid disappears when water is added", "Vee lisamisel hape kaob", "При добавлении воды кислота исчезает", "Під час додавання води кислота зникає"], "option.model": ["Repeatable model comparison; real precision needs physical measurements", "Korratav mudelivõrdlus; tegelik täpsus vajab füüsilisi mõõtmisi", "Повторяемое сравнение модели; реальная точность требует физических измерений", "Повторюване порівняння моделі; реальна точність потребує фізичних вимірювань"], "option.measured": ["Identical model numbers prove zero experimental uncertainty", "Samad mudeliarvud tõendavad nullmääramatust", "Одинаковые числа модели доказывают нулевую погрешность", "Однакові числа моделі доводять нульову похибку"]};for(const [key,values]of Object.entries(rows)){if(values.length!==4||values.some(v=>!v))throw Error("Food-acid translation: "+key);["en","et","ru","uk"].forEach((lang,i)=>I18N[lang]["x.food."+key]=values[i]);}})();

for(const [i,lang]of ['en','et','ru','uk'].entries())Object.assign(I18N[lang],{'x.food.initial.A':['Start: 20 mL · 0.10 M','Algul: 20 mL · 0,10 M','Исходно: 20 мл · 0,10 М','Спочатку: 20 мл · 0,10 М'][i],'x.food.initial.B':['Start: 20 mL water','Algul: 20 mL vett','Исходно: 20 мл воды','Спочатку: 20 мл води'][i]});

(()=>{const rows={"title": ["Dilution bench: make a half-strength salt solution", "Lahjenduspink: valmista poole kontsentratsiooniga soolalahus", "Разбавление: приготовьте солевой раствор половинной концентрации", "Розбавлення: приготуйте сольовий розчин половинної концентрації"], "goal": ["K1-16 · Use actual solute amount and final solution volume to calculate molar concentration.", "K1-16 · Arvuta molaarne kontsentratsioon tegeliku ainehulga ja lahuse lõppmahu põhjal.", "K1-16 · Рассчитайте молярную концентрацию по фактическому количеству вещества и конечному объёму раствора.", "K1-16 · Обчисліть молярну концентрацію за фактичною кількістю речовини й кінцевим об’ємом розчину."], "desc": ["Transfer a measured aliquot from finite NaCl stock, dilute it and check c = n / V.", "Võta piiratud NaCl varulahusest mõõdetud alikvoot, lahjenda ja kontrolli c = n / V.", "Перенесите мерную порцию из конечного запаса NaCl, разбавьте и проверьте c = n / V.", "Перенесіть мірну порцію з обмеженого запасу NaCl, розбавте й перевірте c = n / V."], "steps": ["Wear goggles and gloves. A is empty; C contains 20 mL of pre-prepared 0.10 M NaCl (2 mmol). Keep both at matched room temperature (20–25 °C), without other reagents or indicators. Record the baseline.|Use the 10 mL pipette to take exactly 10 mL from C and deliver it to A. C must decrease to 10 mL; A must contain 10 mL. Record the aliquot before adding water. The aliquot carries 1 mmol NaCl.|Empty and rinse the pipette into the sink. Add exactly 10 mL water to A. Leave C unchanged. Record the diluted state: A has 20 mL final solution and still 1 mmol NaCl; C retains the other 1 mmol.|Convert the actual solute amount to mol and the final solution volume to L. Enter c = n / V in mol/L, choose the correct denominator and explain the conserved solute. Start over clears all evidence.|This exact-volume simulation uses a prepared stock and additive volumes. It is not the separate gravimetric standard-solution or physical volumetric-flask/meniscus practical. Never use starting water volume as the final solution volume.", "Kanna prille ja kindaid. A on tühi; C sisaldab 20 mL eelvalmistatud 0,10 M NaCl lahust (2 mmol). Hoia sama toatemperatuuri (20–25 °C), ilma muude reaktiivide ja indikaatoriteta. Salvesta algseis.|Võta 10 mL pipetiga C-st täpselt 10 mL ja vii A-sse. C-sse peab jääma 10 mL ning A-s olema 10 mL. Salvesta alikvoot enne vee lisamist. Alikvoodis on 1 mmol NaCl.|Tühjenda ja loputa pipett kraanikaussi. Lisa A-sse täpselt 10 mL vett. Ära muuda C-d. Salvesta lahjendatud olek: A lõppmaht on 20 mL ja selles on endiselt 1 mmol NaCl; C-s on teine 1 mmol.|Teisenda tegelik ainehulk moolideks ja lahuse lõppmaht liitriteks. Sisesta c = n / V ühikus mol/L, vali õige nimetaja ja selgita aine säilimist. Uuesti alustamine kustutab tõendid.|See täpse mahu simulatsioon kasutab valmis varulahust ja liituvaid mahtusid. See ei ole eraldi tahkest ainest standardlahuse ega füüsilise mõõtekolvi/meniski katse. Ära kasuta vee algmahtu lahuse lõppmahu asemel.", "Наденьте очки и перчатки. A пустая; C содержит 20 мл готового 0,10 М NaCl (2 ммоль). Поддерживайте одинаковую комнатную температуру (20–25 °C), без других реактивов и индикатора. Запишите исходные данные.|Пипеткой на 10 мл отберите ровно 10 мл из C и перенесите в A. В C должно остаться 10 мл, в A — быть 10 мл. Запишите аликвоту до добавления воды. Она содержит 1 ммоль NaCl.|Опорожните и промойте пипетку в раковину. Добавьте в A ровно 10 мл воды. Не меняйте C. Запишите разбавление: конечный объём A — 20 мл при прежнем 1 ммоль NaCl; в C остаётся другой 1 ммоль.|Переведите фактическое количество в моль, конечный объём раствора — в л. Введите c = n / V в моль/л, выберите верный знаменатель и объясните сохранение вещества. Начало заново очищает данные.|Это модель точных складывающихся объёмов с готовым исходным раствором, не отдельная работа по приготовлению стандартного раствора навеской или с реальной мерной колбой/мениском. Начальный объём воды не равен конечному объёму раствора.", "Надягніть окуляри й рукавички. A порожня; C містить 20 мл готового 0,10 М NaCl (2 ммоль). Підтримуйте однакову кімнатну температуру (20–25 °C), без інших реактивів та індикатора. Запишіть початкові дані.|Піпеткою на 10 мл відберіть рівно 10 мл із C та перенесіть в A. У C має залишитися 10 мл, в A — бути 10 мл. Запишіть аліквоту до додавання води. Вона містить 1 ммоль NaCl.|Спорожніть і промийте піпетку в раковину. Додайте в A рівно 10 мл води. Не змінюйте C. Запишіть розбавлення: кінцевий об’єм A — 20 мл за тієї самої 1 ммоль NaCl; у C залишається інша 1 ммоль.|Переведіть фактичну кількість у моль, кінцевий об’єм розчину — у л. Введіть c = n / V у моль/л, виберіть правильний знаменник і поясніть збереження речовини. Початок заново очищує дані.|Це модель точних об’ємів, що додаються, з готовим вихідним розчином, а не окрема робота з приготування стандартного розчину наважкою чи з реальною мірною колбою/меніском. Початковий об’єм води не дорівнює кінцевому об’єму розчину."], "start": ["Record stock, aliquot and diluted solution before calculating.", "Salvesta varulahus, alikvoot ja lahjendatud lahus enne arvutamist.", "Запишите исходный раствор, аликвоту и разбавление перед расчётом.", "Запишіть вихідний розчин, аліквоту й розбавлення перед обчисленням."], "done": ["Conserved solute and final volume support your concentration calculation.", "Säilinud ainehulk ja lõppmaht toetavad kontsentratsiooni arvutust.", "Сохранение вещества и конечный объём подтверждают расчёт концентрации.", "Збереження речовини й кінцевий об’єм підтверджують обчислення концентрації."], "scope": ["Prepared NaCl stock, native pipette and ideal additive volumes only. Exact model volumes are not a physical volumetric-flask calibration or uncertainty estimate.", "Ainult valmis NaCl varulahus, pipett ja ideaalselt liituvad mahud. Täpsed mudelimahud ei ole füüsilise mõõtekolvi kalibreerimine ega määramatuse hinnang.", "Только готовый NaCl, пипетка и идеально складывающиеся объёмы. Точные объёмы модели не являются калибровкой реальной мерной колбы или оценкой погрешности.", "Лише готовий NaCl, піпетка й об’єми, що ідеально додаються. Точні об’єми моделі не є калібруванням реальної мірної колби чи оцінкою похибки."], "notReady": ["Check PPE, stage order, receiver/donor volumes, conserved Na/Cl and matched room temperature. Edits invalidate final proof; start over after changing recorded samples.", "Kontrolli kaitsevahendeid, etappide järjekorda, proovi/varulahuse mahtusid, Na/Cl säilimist ja sama toatemperatuuri. Muudatus tühistab lõpptõendid; muudetud proovidega alusta uuesti.", "Проверьте защиту, порядок этапов, объёмы приёмника/донора, сохранение Na/Cl и одинаковую комнатную температуру. Изменения отменяют конечные данные; после изменения проб начните заново.", "Перевірте захист, порядок етапів, об’єми приймача/донора, збереження Na/Cl й однакову кімнатну температуру. Зміни скасовують кінцеві дані; після зміни проб почніть заново."], "baseline": ["Stock and empty receiver", "Varulahus ja tühi anum", "Исходный раствор и пустой приёмник", "Вихідний розчин і порожній приймач"], "aliquot": ["Measured aliquot", "Mõõdetud alikvoot", "Мерная аликвота", "Мірна аліквота"], "diluted": ["Diluted solution", "Lahjendatud lahus", "Разбавленный раствор", "Розбавлений розчин"], "record.baseline": ["Record baseline", "Salvesta algseis", "Записать исходные данные", "Записати початкові дані"], "record.aliquot": ["Record aliquot", "Salvesta alikvoot", "Записать аликвоту", "Записати аліквоту"], "record.diluted": ["Record dilution", "Salvesta lahjendamine", "Записать разбавление", "Записати розбавлення"], "measurement": ["{stage} · {v}: {volume} mL; Na {na} mmol; Cl {cl} mmol; c {c} mol/L", "{stage} · {v}: {volume} mL; Na {na} mmol; Cl {cl} mmol; c {c} mol/L", "{stage} · {v}: {volume} мл; Na {na} ммоль; Cl {cl} ммоль; c {c} моль/л", "{stage} · {v}: {volume} мл; Na {na} ммоль; Cl {cl} ммоль; c {c} моль/л"], "receiver": ["receiver", "vastuvõtuanum", "приёмник", "приймач"], "initial.A": ["Start: empty", "Algul: tühi", "Исходно: пусто", "Спочатку: порожньо"], "initial.C": ["Start: 20 mL · 0.10 M", "Algul: 20 mL · 0,10 M", "Исходно: 20 мл · 0,10 М", "Спочатку: 20 мл · 0,10 М"], "calculationHint": ["Use the recorded NaCl amount: 1 mmol = 0.001 mol. Divide by the final solution volume in L, not just the added water.", "Kasuta salvestatud NaCl ainehulka: 1 mmol = 0,001 mol. Jaga lahuse lõppmahuga liitrites, mitte ainult lisatud vee mahuga.", "Используйте записанное количество NaCl: 1 ммоль = 0,001 моль. Делите на конечный объём раствора в л, не только на добавленную воду.", "Використайте записану кількість NaCl: 1 ммоль = 0,001 моль. Діліть на кінцевий об’єм розчину в л, не лише на додану воду."], "calculate": ["Concentration in A / mol L⁻¹", "Kontsentratsioon A-s / mol L⁻¹", "Концентрация в A / моль л⁻¹", "Концентрація в A / моль л⁻¹"], "row.volume": ["Which volume belongs in c = n / V?", "Milline maht kuulub avaldisse c = n / V?", "Какой объём входит в c = n / V?", "Який об’єм входить у c = n / V?"], "row.reason": ["Why is A half as concentrated as the stock?", "Miks on A kontsentratsioon poole väiksem kui varulahusel?", "Почему концентрация A вдвое меньше исходной?", "Чому концентрація A вдвічі менша за вихідну?"], "option.final": ["20 mL final solution = 0.020 L", "20 mL lahuse lõppmaht = 0,020 L", "20 мл конечного раствора = 0,020 л", "20 мл кінцевого розчину = 0,020 л"], "option.water": ["Only the 10 mL water added", "Ainult lisatud 10 mL vett", "Только добавленные 10 мл воды", "Лише додані 10 мл води"], "option.conserved": ["The same 1 mmol solute is in twice the aliquot volume; C retains the other 1 mmol.", "Sama 1 mmol ainet on alikvoodist kaks korda suuremas mahus; C-s säilib teine 1 mmol.", "Тот же 1 ммоль вещества в двойном объёме аликвоты; другой 1 ммоль остаётся в C.", "Та сама 1 ммоль речовини в подвійному об’ємі аліквоти; інша 1 ммоль залишається в C."], "option.lost": ["Half the solute disappears in water", "Pool ainet kaob vees", "Половина вещества исчезает в воде", "Половина речовини зникає у воді"]},report={"question": ["Research question", "Uurimisküsimus", "Вопрос исследования", "Дослідницьке запитання"], "procedure": ["Procedure", "Tööjuhend", "Процедура", "Процедура"], "independent": ["Independent variable", "Sõltumatu muutuja", "Независимая переменная", "Незалежна змінна"], "controls": ["Controlled conditions", "Püsitingimused", "Постоянные условия", "Сталі умови"], "equipment": ["Apparatus", "Vahendid", "Оборудование", "Обладнання"], "currentProof": ["Current evidence valid", "Praegused tõendid kehtivad", "Текущие данные действительны", "Поточні дані чинні"], "recordedRevision": ["Recorded revision", "Salvestatud versioon", "Записанная версия", "Записана версія"], "ready": ["Two-trial assessment ready", "Kahe katse hindamiseks valmis", "Два опыта готовы к оценке", "Два досліди готові до оцінювання"], "planLocked": ["Plan locked before dosing", "Kava lukustatud enne lisamist", "План закрыт до добавления", "План зафіксовано до додавання"], "currentTrial": ["Current trial", "Praegune katsekord", "Текущий опыт", "Поточний дослід"], "currentSamples": ["Current samples", "Praegused proovid", "Текущие пробы", "Поточні проби"], "acidMmol": ["Acid amount", "Happe ainehulk", "Количество кислоты", "Кількість кислоти"], "concentration": ["Concentration", "Kontsentratsioon", "Концентрация", "Концентрація"], "foodLimits": ["Labelled ethanoic-acid/water reference; acetate-equilibrium pH and additive volumes, not full food composition or physical readings. Deterministic repeats do not establish measurement uncertainty. Question/procedure text requires teacher review.", "Märgistatud etaanhappe/vee näide: atsetaadi tasakaalumudeli pH ja liituvad mahud, mitte toidu täielik koostis ega füüsilised mõõtmised. Deterministlikud kordused ei määra mõõtemääramatust. Küsimuse ja tööjuhendi teksti vaatab üle õpetaja.", "Обозначенный пример этановой кислоты/воды: pH равновесия ацетата и складывающиеся объёмы, не полный состав пищи или физические показания. Детерминированные повторы не устанавливают погрешность измерений. Текст вопроса/процедуры проверяет учитель.", "Позначений приклад етанової кислоти/води: pH рівноваги ацетату й об’єми, що додаються, а не повний склад їжі чи фізичні покази. Детерміновані повтори не встановлюють похибку вимірювань. Текст запитання/процедури перевіряє вчитель."], "design.waterAdded": ["Water addition", "Vee lisamine", "Добавление воды", "Додавання води"], "design.initialVolume": ["Initial sample volume", "Proovi algmaht", "Начальный объём пробы", "Початковий об’єм проби"], "design.acidAmount": ["Conserved acid amount", "Happe säiliv ainehulk", "Сохранение количества кислоты", "Збереження кількості кислоти"], "design.addedWater": ["Equal added water", "Võrdne lisatud veekogus", "Одинаковая добавка воды", "Однакова добавка води"], "design.temperature": ["Matched room temperature", "Sama toatemperatuur", "Одинаковая комнатная температура", "Однакова кімнатна температура"], "design.waterBlank": ["Water blank", "Vee tühiproov", "Водная холостая проба", "Водна холоста проба"], "design.beakers": ["Beakers", "Keeduklaasid", "Стаканы", "Склянки"], "design.10mLPipette": ["10 mL pipette", "10 mL pipett", "Пипетка на 10 мл", "Піпетка на 10 мл"], "design.modelPH": ["Recorded model pH", "Salvestatud mudeli pH", "Записанный pH модели", "Записаний pH моделі"], "design.volumeTemperature": ["Matched volumes/temperature, conserved acid and water blank", "Võrdsed mahud/temperatuur, happe säilimine ja vee tühiproov", "Равные объёмы/температура, сохранение кислоты и водный контроль", "Однакові об’єми/температура, збереження кислоти й водний контроль"], "design.pipettePh": ["Beakers, 10 mL pipette and model pH", "Keeduklaasid, 10 mL pipett ja mudeli pH", "Стаканы, пипетка 10 мл и pH модели", "Склянки, піпетка 10 мл і pH моделі"]};for(const [prefix,values]of [["x.dilution.",rows],["x.foodReport.",report]])for(const [key,text]of Object.entries(values)){if(text.length!==4||text.some(v=>!v))throw Error("Dilution/report translation: "+key);["en","et","ru","uk"].forEach((lang,i)=>I18N[lang][prefix+key]=text[i]);}["en","et","ru","uk"].forEach((lang,i)=>I18N[lang]["topic.concentration"]=["Solutions and concentration","Lahused ja kontsentratsioon","Растворы и концентрация","Розчини й концентрація"][i]);})();

['en','et','ru','uk'].forEach((lang,i)=>I18N[lang]['x.dilution.numberWrong']=['Recalculate mol/L from the recorded solute amount in mol and final solution volume in L.','Arvuta mol/L uuesti salvestatud ainehulgast moolides ja lahuse lõppmahust liitrites.','Пересчитайте моль/л по записанному количеству в моль и конечному объёму раствора в л.','Перерахуйте моль/л за записаною кількістю в моль і кінцевим об’ємом розчину в л.'][i]);

['en','et','ru','uk'].forEach((lang,i)=>I18N[lang]['x.foodReport.revision']=['Sample revision','Proovi versioon','Версия пробы','Версія проби'][i]);

(()=>{const rows={"title": ["Serial dilution: make a quarter-strength solution", "Järjestiklahjendus: valmista veerandkontsentratsiooniga lahus", "Серийное разбавление: приготовьте раствор четвертной концентрации", "Серійне розбавлення: приготуйте розчин чвертьової концентрації"], "goal": ["K1-16 · Use the actual intermediate concentration in two consecutive measured dilutions.", "K1-16 · Kasuta kahes järjestikuses mõõdetud lahjenduses tegelikku vahekontsentratsiooni.", "K1-16 · Используйте фактическую промежуточную концентрацию в двух последовательных мерных разбавлениях.", "K1-16 · Використайте фактичну проміжну концентрацію у двох послідовних мірних розбавленнях."], "desc": ["Track C→A→B aliquots, donor loss and conserved solute; explain why B is one quarter of the stock concentration.", "Jälgi C→A→B alikvoote, doonori vähenemist ja aine säilimist; põhjenda B veerandkontsentratsiooni.", "Проследите аликвоты C→A→B, убыль донора и сохранение вещества; объясните четвертную концентрацию B.", "Простежте аліквоти C→A→B, зменшення донора й збереження речовини; поясніть чвертьову концентрацію B."], "steps": ["Wear goggles and gloves. A and B are empty; C contains 20 mL of prepared 0.10 M NaCl (2 mmol). Keep all samples at matched room temperature (20–25 °C), without other reagents or indicators. Record the baseline.|Transfer exactly 10 mL from C to A with the 10 mL pipette. Record the first aliquot: A and C each have 10 mL and 1 mmol NaCl; B stays empty.|Empty and rinse the pipette into the sink. Add 10 mL water to A and record the first dilution. A now has 20 mL at 0.050 M, with the same 1 mmol solute. Do not use C for the next aliquot.|Transfer exactly 10 mL from actual A to B. Record the second aliquot before adding water. A and B each contain 0.5 mmol; C retains 1 mmol. Use A’s intermediate concentration, not the original stock concentration.|Empty and rinse the pipette into the sink, add 10 mL water to B and record the second dilution. Calculate B’s concentration from its actual amount and 20 mL final volume. Explain the source and conserved solute; Start over clears all stages. These are exact additive model volumes, not a physical volumetric-flask calibration or gravimetric preparation.", "Kanna prille ja kindaid. A ja B on tühjad; C sisaldab 20 mL valmis 0,10 M NaCl lahust (2 mmol). Hoia sama toatemperatuuri (20–25 °C), ilma muude reaktiivide ja indikaatoriteta. Salvesta algseis.|Vii 10 mL pipetiga C-st A-sse täpselt 10 mL. Salvesta esimene alikvoot: A-s ja C-s on kummaski 10 mL ja 1 mmol NaCl; B jääb tühjaks.|Tühjenda ja loputa pipett kraanikaussi. Lisa A-sse 10 mL vett ja salvesta esimene lahjendus. A-s on nüüd 20 mL kontsentratsiooniga 0,050 M ning sama 1 mmol ainet. Ära võta järgmist alikvooti C-st.|Vii tegelikust A-st B-sse täpselt 10 mL. Salvesta teine alikvoot enne vee lisamist. A-s ja B-s on kummaski 0,5 mmol; C-s säilib 1 mmol. Kasuta A vahekontsentratsiooni, mitte algset varulahust.|Tühjenda ja loputa pipett kraanikaussi, lisa B-sse 10 mL vett ja salvesta teine lahjendus. Arvuta B kontsentratsioon tegeliku ainehulga ja 20 mL lõppmahu põhjal. Põhjenda lähteproovi ja aine säilimist; uuesti alustamine kustutab etapid. Need on täpsed liituvad mudelimahud, mitte füüsilise mõõtekolvi kalibreerimine ega tahkest ainest lahuse valmistamine.", "Наденьте очки и перчатки. A и B пустые; C содержит 20 мл готового 0,10 М NaCl (2 ммоль). Поддерживайте одинаковую комнатную температуру (20–25 °C), без других реактивов и индикатора. Запишите исходные данные.|Пипеткой на 10 мл перенесите ровно 10 мл из C в A. Запишите первую аликвоту: в A и C по 10 мл и 1 ммоль NaCl; B остаётся пустой.|Опорожните и промойте пипетку в раковину. Добавьте 10 мл воды в A и запишите первое разбавление. В A теперь 20 мл при 0,050 М и прежнем 1 ммоль вещества. Следующую аликвоту не берите из C.|Перенесите ровно 10 мл из фактической A в B. Запишите вторую аликвоту до воды. В A и B по 0,5 ммоль; C сохраняет 1 ммоль. Используйте промежуточную концентрацию A, а не исходную концентрацию запаса.|Опорожните и промойте пипетку в раковину, добавьте 10 мл воды в B и запишите второе разбавление. Рассчитайте концентрацию B по её фактическому количеству и конечным 20 мл. Объясните источник и сохранение вещества; начало заново очищает этапы. Это точные складывающиеся объёмы модели, не калибровка реальной мерной колбы или приготовление по навеске.", "Надягніть окуляри й рукавички. A і B порожні; C містить 20 мл готового 0,10 М NaCl (2 ммоль). Підтримуйте однакову кімнатну температуру (20–25 °C), без інших реактивів та індикатора. Запишіть початкові дані.|Піпеткою на 10 мл перенесіть рівно 10 мл із C в A. Запишіть першу аліквоту: в A і C по 10 мл та 1 ммоль NaCl; B залишається порожньою.|Спорожніть і промийте піпетку в раковину. Додайте 10 мл води в A й запишіть перше розбавлення. В A тепер 20 мл за 0,050 М і та сама 1 ммоль речовини. Наступну аліквоту не беріть із C.|Перенесіть рівно 10 мл із фактичної A в B. Запишіть другу аліквоту до води. В A і B по 0,5 ммоль; C зберігає 1 ммоль. Використайте проміжну концентрацію A, а не вихідну концентрацію запасу.|Спорожніть і промийте піпетку в раковину, додайте 10 мл води в B й запишіть друге розбавлення. Обчисліть концентрацію B за її фактичною кількістю й кінцевими 20 мл. Поясніть джерело та збереження речовини; початок заново очищує етапи. Це точні об’єми моделі, що додаються, а не калібрування реальної мірної колби чи приготування за наважкою."], "start": ["Record all five actual stages, then explain the intermediate aliquot and calculate B.", "Salvesta kõik viis tegelikku etappi, põhjenda vahealikvooti ja arvuta B kontsentratsioon.", "Запишите все пять фактических этапов, объясните промежуточную аликвоту и рассчитайте B.", "Запишіть усі п’ять фактичних етапів, поясніть проміжну аліквоту й обчисліть B."], "done": ["Two actual dilutions and conserved solute support the quarter-strength conclusion.", "Kaks tegelikku lahjendust ja säilinud ainehulk toetavad veerandkontsentratsiooni järeldust.", "Два фактических разбавления и сохранение вещества подтверждают четвертную концентрацию.", "Два фактичні розбавлення й збереження речовини підтверджують чвертьову концентрацію."], "scope": ["Prepared NaCl stock and exact additive model volumes only. A real intermediate transfer is required; physical calibration, uncertainty and gravimetric preparation are not simulated.", "Ainult valmis NaCl varulahus ja täpsed liituvad mudelimahud. Vajalik on tegelik vaheülekanne; füüsilist kalibreerimist, määramatust ega tahkest ainest valmistamist ei simuleerita.", "Только готовый NaCl и точные складывающиеся объёмы модели. Нужен фактический промежуточный перенос; физическая калибровка, погрешность и приготовление по навеске не моделируются.", "Лише готовий NaCl і точні об’єми моделі, що додаються. Потрібне фактичне проміжне перенесення; фізичне калібрування, похибка й приготування за наважкою не моделюються."], "notReady": ["Check PPE, all five stages, correct donors, conserved Na/Cl, volumes and matched room temperature. Changes invalidate final proof even if you return the aliquot; start over after changing recorded samples.", "Kontrolli kaitsevahendeid, viit etappi, õigeid doonoreid, Na/Cl säilimist, mahtusid ja sama toatemperatuuri. Muudatus tühistab lõpptõendid ka alikvoodi tagastamisel; muudetud proovidega alusta uuesti.", "Проверьте защиту, пять этапов, правильных доноров, сохранение Na/Cl, объёмы и одинаковую комнатную температуру. Изменения отменяют конечные данные даже после возврата аликвоты; после изменения проб начните заново.", "Перевірте захист, п’ять етапів, правильних донорів, збереження Na/Cl, об’єми й однакову кімнатну температуру. Зміни скасовують кінцеві дані навіть після повернення аліквоти; після зміни проб почніть заново."], "baseline": ["Stock and empty receivers", "Varulahus ja tühjad anumad", "Исходный раствор и пустые приёмники", "Вихідний розчин і порожні приймачі"], "firstAliquot": ["First aliquot C→A", "Esimene alikvoot C→A", "Первая аликвота C→A", "Перша аліквота C→A"], "firstDilution": ["First dilution in A", "Esimene lahjendus A-s", "Первое разбавление в A", "Перше розбавлення в A"], "secondAliquot": ["Second aliquot A→B", "Teine alikvoot A→B", "Вторая аликвота A→B", "Друга аліквота A→B"], "secondDilution": ["Second dilution in B", "Teine lahjendus B-s", "Второе разбавление в B", "Друге розбавлення в B"], "record.baseline": ["Record baseline", "Salvesta algseis", "Записать исходные данные", "Записати початкові дані"], "record.firstAliquot": ["Record first aliquot", "Salvesta esimene alikvoot", "Записать первую аликвоту", "Записати першу аліквоту"], "record.firstDilution": ["Record first dilution", "Salvesta esimene lahjendus", "Записать первое разбавление", "Записати перше розбавлення"], "record.secondAliquot": ["Record second aliquot", "Salvesta teine alikvoot", "Записать вторую аликвоту", "Записати другу аліквоту"], "record.secondDilution": ["Record second dilution", "Salvesta teine lahjendus", "Записать второе разбавление", "Записати друге розбавлення"], "calculationHint": ["Use the recorded intermediate A concentration and the actual amount delivered to B. Divide B’s amount in mol by its final volume in L; track the remaining solute in A and C too.", "Kasuta salvestatud A vahekontsentratsiooni ja B-sse tegelikult viidud ainehulka. Jaga B ainehulk moolides selle lõppmahuga liitrites; jälgi ka A-sse ja C-sse jäänud ainet.", "Используйте записанную промежуточную концентрацию A и фактически доставленное в B количество. Делите количество в B в моль на конечный объём в л; учитывайте остатки в A и C.", "Використайте записану проміжну концентрацію A й фактично доставлену в B кількість. Діліть кількість у B в моль на кінцевий об’єм у л; врахуйте залишки в A і C."], "calculate": ["Final B concentration / mol L⁻¹", "B lõppkontsentratsioon / mol L⁻¹", "Конечная концентрация B / моль л⁻¹", "Кінцева концентрація B / моль л⁻¹"], "row.source": ["Which concentration determines the second aliquot’s solute?", "Milline kontsentratsioon määrab teise alikvoodi ainehulga?", "Какая концентрация определяет вещество во второй аликвоте?", "Яка концентрація визначає речовину в другій аліквоті?"], "row.reason": ["Why is B one quarter of the original stock concentration?", "Miks on B kontsentratsioon veerand algsest varulahusest?", "Почему концентрация B — четверть исходной?", "Чому концентрація B — чверть вихідної?"], "option.intermediate": ["Actual diluted A: 0.050 mol/L", "Tegelik lahjendatud A: 0,050 mol/L", "Фактическая разбавленная A: 0,050 моль/л", "Фактична розбавлена A: 0,050 моль/л"], "option.original": ["Original C stock: 0.10 mol/L", "Algne C varulahus: 0,10 mol/L", "Исходный запас C: 0,10 моль/л", "Вихідний запас C: 0,10 моль/л"], "option.conserved": ["Two half dilutions: B keeps 0.5 mmol in 20 mL; A and C retain the rest.", "Kaks kahekordset lahjendust: B-s säilib 0,5 mmol 20 mL-s; ülejäänu on A-s ja C-s.", "Два двукратных разбавления: в B остаётся 0,5 ммоль в 20 мл; остальное — в A и C.", "Два двократні розбавлення: у B залишається 0,5 ммоль у 20 мл; решта — в A і C."], "option.lost": ["Water destroys three quarters of the solute", "Vesi hävitab kolm neljandikku ainest", "Вода уничтожает три четверти вещества", "Вода знищує три чверті речовини"]},report={"currentProof": ["Current evidence valid", "Praegused tõendid kehtivad", "Текущие данные действительны", "Поточні дані чинні"], "recordedRevision": ["Recorded revision", "Salvestatud versioon", "Записанная версия", "Записана версія"], "ready": ["Assessment ready", "Hindamiseks valmis", "Готово к оценке", "Готово до оцінювання"], "concentration": ["Concentration", "Kontsentratsioon", "Концентрация", "Концентрація"], "amountMol": ["Solute amount", "Ainehulk", "Количество вещества", "Кількість речовини"], "volumeL": ["Solution volume", "Lahuse maht", "Объём раствора", "Об’єм розчину"], "numericAnswer": ["Entered concentration", "Sisestatud kontsentratsioon", "Введённая концентрация", "Введена концентрація"], "calculation": ["Recorded calculation", "Salvestatud arvutus", "Записанный расчёт", "Записане обчислення"], "currentSamples": ["Current samples", "Praegused proovid", "Текущие пробы", "Поточні проби"], "current": ["Current state", "Praegune olek", "Текущее состояние", "Поточний стан"], "inventoryTotals": ["Conserved ion inventories", "Säilinud ioonide koguhulgad", "Сохранение общего количества ионов", "Збереження загальної кількості йонів"], "dilutionLimits": ["Prepared NaCl stock and exact additive model volumes, not physical volumetric-flask calibration, gravimetric preparation or a measurement-uncertainty estimate.", "Valmis NaCl varulahus ja täpsed liituvad mudelimahud, mitte füüsilise mõõtekolvi kalibreerimine, tahkest ainest lahuse valmistamine ega mõõtemääramatuse hinnang.", "Готовый NaCl и точные складывающиеся объёмы модели, не калибровка реальной мерной колбы, приготовление по навеске или оценка погрешности измерений.", "Готовий NaCl і точні об’єми моделі, що додаються, а не калібрування реальної мірної колби, приготування за наважкою чи оцінка похибки вимірювань."]};for(const [prefix,values]of [["x.serial.",rows],["x.dilutionReport.",report]])for(const [key,text]of Object.entries(values)){if(text.length!==4||text.some(v=>!v))throw Error("Serial/report translation: "+key);["en","et","ru","uk"].forEach((lang,i)=>I18N[lang][prefix+key]=text[i]);}})();
// Native sulfate comparison and serial-dilution report labels.
(()=>{const rows={
 'sulfate.title':['Sulfate precipitation: test and control','Sulfaadi sadestamine: katse ja kontroll','Осаждение сульфата: опыт и контроль','Осадження сульфату: дослід і контроль'],
 'sulfate.goal':['K1-17 · Compare an ion reaction with a sulfate-free blank.','K1-17 · Võrdle ioonreaktsiooni sulfaadita tühiprooviga.','K1-17 · Сравните ионную реакцию с пробой без сульфата.','K1-17 · Порівняйте йонну реакцію з пробою без сульфату.'],
 'sulfate.desc':['Transfer equal doses from a finite donor. Explain white BaSO₄ in the test only.','Lisa piiratud doonorist võrdsed doosid. Selgita valget BaSO₄ sadet ainult katseproovis.','Внесите равные дозы из конечного запаса. Объясните белый BaSO₄ только в опытной пробе.','Додайте рівні дози зі скінченного запасу. Поясніть білий BaSO₄ лише в дослідній пробі.'],
 'sulfate.steps':['Wear goggles and gloves. A is 20 mL 0.10 M sodium sulfate, B is 20 mL 0.20 M sodium nitrate (sulfate-free blank), C is 20 mL 0.10 M barium chloride. Keep all at the same room temperature (20–25 °C). Record the baseline.|With the 10 mL pipette, transfer 5 mL C to A and 5 mL C to B. Avoid transferring A into B; rinse the pipette into the sink with the provided water as needed. A and B should each reach 25 mL; C should retain 10 mL. Add no other reagent.|Record the tested samples. Compare the white BaSO₄ in A with clear B. Inspect, shake and allow A to settle; this changes the distribution, not the barium or sulfate inventory.|Select the observed test and blank appearances and explain why sulfate is needed for this precipitate. Reset to retry. Sodium amounts and final volumes match; equal ionic strength is not claimed.',
 'Pane ette prillid ja kätte kindad. A on 20 mL 0,10 M naatriumsulfaati, B 20 mL 0,20 M naatriumnitraati (sulfaadita tühiproov), C 20 mL 0,10 M baariumkloriidi. Hoia sama toatemperatuuri (20–25 °C). Salvesta algseis.|Kanna 10 mL pipetiga 5 mL C-st A-sse ja 5 mL C-st B-sse. Ära kanna A-d B-sse; loputa pipett vajadusel veega kraanikaussi. A ja B lõppmaht on 25 mL, C-s jääb 10 mL. Ära lisa muid reaktiive.|Salvesta töödeldud proovid. Võrdle A valget BaSO₄ sadet selge B-ga. Uuri, loksuta ja lase A-l settida; muutub jaotus, mitte baariumi või sulfaadi hulk.|Vali proovide välimus ja põhjenda sulfaadi vajalikkust. Uuesti proovimiseks lähtesta. Naatriumi hulgad ja lõppmahud on võrdsed; ioonjõudude võrdsust ei eeldata.',
 'Наденьте очки и перчатки. A — 20 мл 0,10 М сульфата натрия, B — 20 мл 0,20 М нитрата натрия (без сульфата), C — 20 мл 0,10 М хлорида бария. Одинаковая комнатная температура 20–25 °C. Запишите исходные данные.|Пипеткой на 10 мл перенесите 5 мл C в A и 5 мл C в B. Не переносите A в B; при необходимости промойте пипетку водой в раковину. A и B должны иметь по 25 мл, C — 10 мл. Других реактивов не добавляйте.|Запишите обработанные пробы. Сравните белый BaSO₄ в A с прозрачной B. Осмотрите, встряхните A и дайте осесть: меняется распределение, а не количество бария или сульфата.|Выберите вид проб и объясните необходимость сульфата. Для повтора сбросьте опыт. Количества натрия и конечные объёмы равны; равная ионная сила не предполагается.',
 'Надягніть окуляри й рукавички. A — 20 мл 0,10 М сульфату натрію, B — 20 мл 0,20 М нітрату натрію (без сульфату), C — 20 мл 0,10 М хлориду барію. Однакова кімнатна температура 20–25 °C. Запишіть початкові дані.|Піпеткою на 10 мл перенесіть 5 мл C в A і 5 мл C в B. Не переносьте A в B; за потреби промийте піпетку водою в раковину. A і B повинні мати по 25 мл, C — 10 мл. Інших реактивів не додавайте.|Запишіть оброблені проби. Порівняйте білий BaSO₄ в A з прозорою B. Огляньте, струсіть A й дайте осісти: змінюється розподіл, а не кількість барію або сульфату.|Виберіть вигляд проб і поясніть необхідність сульфату. Для повтору скиньте дослід. Кількості натрію й кінцеві об’єми рівні; рівна йонна сила не припускається.'],
 'sulfate.start':['Record the baseline, dose both samples and justify the comparison.','Salvesta algseis, lisa mõlemasse doos ja põhjenda võrdlust.','Запишите исходные данные, внесите дозы и обоснуйте сравнение.','Запишіть початкові дані, додайте дози й обґрунтуйте порівняння.'],
 'sulfate.done':['The current test/control evidence supports the sulfate conclusion.','Praegused katse- ja kontrollandmed toetavad järeldust sulfaadi kohta.','Текущие данные опыта и контроля подтверждают вывод о сульфате.','Поточні дані досліду й контролю підтверджують висновок про сульфат.'],
 'sulfate.scope':['Virtual prepared-reagent reference, not a physical barium handling protocol or universal sulfate test. Amounts are equilibrium-model mmol, not weighed sediment or filtered-supernatant composition. Settling times and particles are illustrative.','Valmisreaktiivide virtuaalne mudel, mitte baariumi praktiline käitlemisjuhend ega universaalne sulfaaditest. Hulgad on tasakaalumudeli mmol, mitte kaalutud sade ega filtraadi koostis. Settimisaeg ja osakesed on illustratiivsed.','Виртуальная модель готовых реактивов, не инструкция по работе с барием и не универсальная проба на сульфат. Количества — равновесные ммоль модели, не взвешенный осадок или состав фильтрата. Время оседания и частицы условны.','Віртуальна модель готових реактивів, не інструкція з роботи з барієм і не універсальна проба на сульфат. Кількості — рівноважні ммоль моделі, не зважений осад чи склад фільтрату. Час осідання й частинки умовні.'],
 'sulfate.notReady':['Check PPE, recorded baseline, correct donor/doses, matched temperature and current unaltered evidence. Reset after an incorrect transfer.','Kontrolli kaitsevahendeid, algseisu, doonorit/doose, temperatuuri ja muutmata tõendeid. Vale ülekande järel lähtesta.','Проверьте защиту, исходные данные, донор/дозы, температуру и свежесть данных. После неверного переноса сбросьте опыт.','Перевірте захист, початкові дані, донор/дози, температуру й актуальність даних. Після хибного перенесення скиньте дослід.'],
 'sulfate.blank':['sulfate-free blank','sulfaadita tühiproov','проба без сульфата','проба без сульфату'],
 'sulfate.initial.A':['20 mL sodium sulfate, 2 mmol sulfate','20 mL naatriumsulfaati, 2 mmol sulfaati','20 мл сульфата натрия, 2 ммоль сульфата','20 мл сульфату натрію, 2 ммоль сульфату'],
 'sulfate.initial.B':['20 mL sodium nitrate, no sulfate','20 mL naatriumnitraati, sulfaadita','20 мл нитрата натрия, без сульфата','20 мл нітрату натрію, без сульфату'],
 'sulfate.initial.C':['20 mL barium chloride, 2 mmol barium','20 mL baariumkloriidi, 2 mmol baariumi','20 мл хлорида бария, 2 ммоль бария','20 мл хлориду барію, 2 ммоль барію'],
 'sulfate.baseline':['Baseline','Algseis','Исходные данные','Початкові дані'],
 'sulfate.tested':['After both doses','Mõlema doosi järel','После обеих доз','Після обох доз'],
 'sulfate.record.baseline':['Record baseline','Salvesta algseis','Записать исходные данные','Записати початкові дані'],
 'sulfate.record.tested':['Record tested samples','Salvesta töödeldud proovid','Записать обработанные пробы','Записати оброблені проби'],
 'sulfate.measurement':['{stage} · {v}: {volume} mL; Ba {ba} mmol; SO₄ {so} mmol; BaSO₄ {ppt} mmol','{stage} · {v}: {volume} mL; Ba {ba} mmol; SO₄ {so} mmol; BaSO₄ {ppt} mmol','{stage} · {v}: {volume} мл; Ba {ba} ммоль; SO₄ {so} ммоль; BaSO₄ {ppt} ммоль','{stage} · {v}: {volume} мл; Ba {ba} ммоль; SO₄ {so} ммоль; BaSO₄ {ppt} ммоль'],
 'sulfate.row.test':['A: sulfate sample','A: sulfaadiproov','A: проба с сульфатом','A: проба із сульфатом'],
 'sulfate.row.blank':['B: sulfate-free blank','B: sulfaadita tühiproov','B: проба без сульфата','B: проба без сульфату'],
 'sulfate.row.reason':['Why this comparison?','Miks selline võrdlus?','Зачем это сравнение?','Навіщо це порівняння?'],
 'sulfate.option.white':['White precipitate','Valge sade','Белый осадок','Білий осад'],
 'sulfate.option.clear':['Clear, no precipitate','Selge, sademeta','Прозрачная, без осадка','Прозора, без осаду'],
 'sulfate.option.sulfate':['Barium and sulfate together form BaSO₄; the blank lacks sulfate.','Baarium ja sulfaat moodustavad BaSO₄; tühiproovis puudub sulfaat.','Барий и сульфат образуют BaSO₄; в контроле сульфата нет.','Барій і сульфат утворюють BaSO₄; у контролі сульфату немає.'],
 'sulfate.option.water':['Water alone forms the white precipitate.','Vesi üksi moodustab valge sademe.','Белый осадок образует только вода.','Білий осад утворює лише вода.'],
 'baso4Settled':['White BaSO₄ sediment has settled.','Valge BaSO₄ sade on settinud.','Белый осадок BaSO₄ осел.','Білий осад BaSO₄ осів.'],
 'baso4Suspended':['White BaSO₄ particles are suspended.','Valged BaSO₄ osakesed on hõljunud.','Белые частицы BaSO₄ во взвеси.','Білі частинки BaSO₄ у зависі.'],
 'serialReport.intermediateSource':['Intermediate source concentration','Vaheallika kontsentratsioon','Концентрация промежуточного источника','Концентрація проміжного джерела'],
 'serialReport.firstDonorLoss':['First donor volume decrease','Esimese doonori mahu vähenemine','Уменьшение объёма первого донора','Зменшення об’єму першого донора'],
 'serialReport.secondDonorLoss':['Intermediate donor volume decrease','Vahedoonori mahu vähenemine','Уменьшение объёма промежуточного донора','Зменшення об’єму проміжного донора']
};for(const [key,values]of Object.entries(rows)){if(values.length!==4||values.some(v=>!v))throw Error('Missing translation: '+key);for(const [i,lang]of ['en','et','ru','uk'].entries())I18N[lang]['x.'+key]=values[i];}})();
// Limiting-ion investigation and sulfate report fields (EN/ET/RU/UK).
(()=>{const rows={
 'sulfateLimit.title':['Which ion runs out? Sulfate amount comparison','Kumb ioon piirab? Sulfaadi hulga võrdlus','Какой ион ограничивает? Сравнение количеств сульфата','Який йон обмежує? Порівняння кількостей сульфату'],
 'sulfateLimit.goal':['K1-17 · Compare limiting ions and residual dissolved inventories.','K1-17 · Võrdle piiravaid ioone ja lahusesse jäävaid hulki.','K1-17 · Сравните ограничивающие ионы и остаток в растворе.','K1-17 · Порівняйте обмежувальні йони й залишок у розчині.'],
 'sulfateLimit.desc':['Equal barium doses, different sulfate amounts: predict and explain the difference.','Võrdsed baariumidoosid, erinevad sulfaadihulgad: ennusta ja selgita.','Равные дозы бария, разные количества сульфата: предскажите и объясните.','Рівні дози барію, різні кількості сульфату: передбачте й поясніть.'],
 'sulfateLimit.steps':['Wear goggles and gloves. A starts with 20 mL containing 0.25 mmol sulfate and 1.5 mmol nitrate; B has 20 mL containing 1 mmol sulfate. Both contain 2 mmol sodium. C has 20 mL 0.10 M BaCl₂ (2 mmol barium). Keep all at the same room temperature (20–25 °C).|Before changing samples, predict which sample will form more BaSO₄ and save your prediction. An incorrect prediction can be revised in your final explanation; the original is retained. Record the baseline.|With the 10 mL pipette, transfer 5 mL C to A and 5 mL C to B. Avoid transferring A into B; rinse with the provided water into the sink as needed. A and B should each reach 25 mL; C retains 10 mL. Add no other reagent. Record the tested samples.|Compare model BaSO₄ and dissolved Ba/sulfate inventories. Ba²⁺ and SO₄²⁻ react 1:1: A has sulfate as the limiting ion, leaving about 0.25 mmol dissolved Ba; B has barium as the limiting ion, leaving about 0.5 mmol sulfate. Small equilibrium residues remain: limiting does not mean mathematically zero dissolved ion.|Choose each limiting ion and justify the difference using actual inventories, not volume or sediment appearance alone. Reset to retry. Sodium, final volumes and temperature match; equal ionic strength is not claimed.',
 'Pane ette prillid ja kätte kindad. A on 20 mL lahust 0,25 mmol sulfaadi ja 1,5 mmol nitraadiga; B on 20 mL lahust 1 mmol sulfaadiga. Mõlemas on 2 mmol naatriumi. C on 20 mL 0,10 M BaCl₂ (2 mmol baariumi). Hoia sama toatemperatuuri 20–25 °C.|Enne proovide muutmist ennusta, kummas tekib rohkem BaSO₄, ja salvesta ennustus. Vale ennustust saad lõppselgituses parandada; algne säilib. Salvesta algseis.|Kanna 10 mL pipetiga 5 mL C-st A-sse ja 5 mL C-st B-sse. Ära kanna A-d B-sse; loputa vajadusel veega kraanikaussi. A ja B peavad saama 25 mL, C-sse jääb 10 mL. Ära lisa muid reaktiive. Salvesta proovid.|Võrdle mudeli BaSO₄ ja lahustunud Ba/sulfaadi hulki. Ba²⁺ ja SO₄²⁻ reageerivad 1:1: A-s piirab sulfaat ja üle jääb umbes 0,25 mmol lahustunud Ba; B-s piirab baarium ja üle jääb umbes 0,5 mmol sulfaati. Tasakaalus jäävad väikesed jäägid: piirav ei tähenda täpselt null lahustunud iooni.|Vali piiravad ioonid ja põhjenda tegelike hulkadega, mitte üksnes mahu või sademe välimusega. Kordamiseks lähtesta. Naatrium, lõppmahud ja temperatuur on võrdsed; ioonjõudude võrdsust ei eeldata.',
 'Наденьте очки и перчатки. A — 20 мл с 0,25 ммоль сульфата и 1,5 ммоль нитрата; B — 20 мл с 1 ммоль сульфата. В обеих пробах по 2 ммоль натрия. C — 20 мл 0,10 М BaCl₂ (2 ммоль бария). Одинаковая температура 20–25 °C.|До изменения проб предскажите, где образуется больше BaSO₄, и сохраните прогноз. Неверный прогноз можно исправить в итоговом объяснении; исходный сохраняется. Запишите исходные данные.|Пипеткой на 10 мл перенесите 5 мл C в A и 5 мл C в B. Не переносите A в B; при необходимости промойте водой в раковину. A и B должны иметь по 25 мл, C — 10 мл. Других реактивов не добавляйте. Запишите пробы.|Сравните модельные количества BaSO₄ и растворённых Ba/сульфата. Ba²⁺ и SO₄²⁻ реагируют 1:1: в A ограничивает сульфат, оставляя около 0,25 ммоль растворённого Ba; в B ограничивает барий, оставляя около 0,5 ммоль сульфата. Малые равновесные остатки сохраняются: ограничивающий ион не означает строго нулевое количество в растворе.|Выберите ограничивающие ионы и обоснуйте фактическими количествами, а не только объёмом или видом осадка. Для повтора сбросьте опыт. Натрий, конечные объёмы и температура совпадают; равная ионная сила не предполагается.',
 'Надягніть окуляри й рукавички. A — 20 мл із 0,25 ммоль сульфату й 1,5 ммоль нітрату; B — 20 мл із 1 ммоль сульфату. В обох пробах по 2 ммоль натрію. C — 20 мл 0,10 М BaCl₂ (2 ммоль барію). Однакова температура 20–25 °C.|До зміни проб передбачте, де утвориться більше BaSO₄, і збережіть прогноз. Хибний прогноз можна виправити в підсумковому поясненні; початковий зберігається. Запишіть початкові дані.|Піпеткою на 10 мл перенесіть 5 мл C в A і 5 мл C в B. Не переносьте A в B; за потреби промийте водою в раковину. A і B повинні мати по 25 мл, C — 10 мл. Інших реактивів не додавайте. Запишіть проби.|Порівняйте модельні кількості BaSO₄ і розчинених Ba/сульфату. Ba²⁺ і SO₄²⁻ реагують 1:1: в A обмежує сульфат, залишаючи близько 0,25 ммоль розчиненого Ba; у B обмежує барій, залишаючи близько 0,5 ммоль сульфату. Малі рівноважні залишки зберігаються: обмежувальний йон не означає строго нульову кількість у розчині.|Виберіть обмежувальні йони й обґрунтуйте фактичними кількостями, а не лише об’ємом чи виглядом осаду. Для повтору скиньте дослід. Натрій, кінцеві об’єми й температура збігаються; рівна йонна сила не припускається.'],
 'sulfateLimit.start':['Save a prediction, record both stages and compare limiting ions.','Salvesta ennustus ja mõlemad etapid ning võrdle piiravaid ioone.','Сохраните прогноз, запишите оба этапа и сравните ограничивающие ионы.','Збережіть прогноз, запишіть обидва етапи й порівняйте обмежувальні йони.'],
 'sulfateLimit.done':['Current inventories support both limiting-ion conclusions.','Praegused ainehulgad toetavad mõlemat järeldust piirava iooni kohta.','Текущие количества подтверждают оба вывода об ограничивающих ионах.','Поточні кількості підтверджують обидва висновки про обмежувальні йони.'],
 'sulfateLimit.prediction':['Which sample will form more BaSO₄?','Kummas tekib rohkem BaSO₄?','Где образуется больше BaSO₄?','Де утвориться більше BaSO₄?'],
 'sulfateLimit.predict.A':['A','A','A','A'],
 'sulfateLimit.predict.B':['B','B','B','B'],
 'sulfateLimit.predict.same':['Same amount','Sama hulk','Одинаковое количество','Однакова кількість'],
 'sulfateLimit.savePrediction':['Save prediction before dosing','Salvesta ennustus enne lisamist','Сохранить прогноз до добавления','Зберегти прогноз до додавання'],
 'sulfateLimit.predictionSaved':['Saved prediction: {choice}. Compare it with your final evidence.','Salvestatud ennustus: {choice}. Võrdle seda lõppandmetega.','Сохранённый прогноз: {choice}. Сравните с итоговыми данными.','Збережений прогноз: {choice}. Порівняйте з підсумковими даними.'],
 'sulfateLimit.notReady':['Check PPE, saved pre-dose prediction, baseline, actual donor/doses, matched temperature and current evidence. Reset after an incorrect transfer.','Kontrolli kaitsevahendeid, enne lisamist salvestatud ennustust, algseisu, doonorit/doose, temperatuuri ja praeguseid tõendeid. Vale ülekande järel lähtesta.','Проверьте защиту, прогноз до добавления, исходные данные, донор/дозы, температуру и актуальность данных. После неверного переноса сбросьте опыт.','Перевірте захист, прогноз до додавання, початкові дані, донор/дози, температуру й актуальність даних. Після хибного перенесення скиньте дослід.'],
 'sulfateLimit.measurement':['{stage} · {v}: {volume} mL; BaSO₄ {ppt} mmol; dissolved Ba {ba} mmol; dissolved SO₄ {so} mmol','{stage} · {v}: {volume} mL; BaSO₄ {ppt} mmol; lahustunud Ba {ba} mmol; lahustunud SO₄ {so} mmol','{stage} · {v}: {volume} мл; BaSO₄ {ppt} ммоль; растворённый Ba {ba} ммоль; растворённый SO₄ {so} ммоль','{stage} · {v}: {volume} мл; BaSO₄ {ppt} ммоль; розчинений Ba {ba} ммоль; розчинений SO₄ {so} ммоль'],
 'sulfateLimit.initial.A':['20 mL: sulfate 0.25, nitrate 1.5, sodium 2 mmol','20 mL: sulfaat 0,25, nitraat 1,5, naatrium 2 mmol','20 мл: сульфат 0,25, нитрат 1,5, натрий 2 ммоль','20 мл: сульфат 0,25, нітрат 1,5, натрій 2 ммоль'],
 'sulfateLimit.initial.B':['20 mL: sulfate 1, sodium 2 mmol','20 mL: sulfaat 1, naatrium 2 mmol','20 мл: сульфат 1, натрий 2 ммоль','20 мл: сульфат 1, натрій 2 ммоль'],
 'sulfateLimit.initial.C':['20 mL 0.10 M BaCl₂: barium 2 mmol','20 mL 0,10 M BaCl₂: baarium 2 mmol','20 мл 0,10 М BaCl₂: барий 2 ммоль','20 мл 0,10 М BaCl₂: барій 2 ммоль'],
 'sulfateLimit.row.A':['Limiting ion in A','Piirav ioon A-s','Ограничивающий ион в A','Обмежувальний йон в A'],
 'sulfateLimit.row.B':['Limiting ion in B','Piirav ioon B-s','Ограничивающий ион в B','Обмежувальний йон в B'],
 'sulfateLimit.row.reason':['Evidence for the comparison','Võrdlust toetavad tõendid','Обоснование сравнения','Обґрунтування порівняння'],
 'sulfateLimit.option.sulfate':['Sulfate','Sulfaat','Сульфат','Сульфат'],
 'sulfateLimit.option.barium':['Barium','Baarium','Барий','Барій'],
 'sulfateLimit.option.inventory':['A retains excess dissolved Ba; B retains excess sulfate. B forms more BaSO₄ because the initial sulfate amounts differ.','A-s jääb üle lahustunud Ba, B-s sulfaat. B-s tekib rohkem BaSO₄, sest sulfaadi algkogused erinevad.','В A остаётся избыток растворённого Ba, в B — сульфата. В B больше BaSO₄ из-за разных исходных количеств сульфата.','В A залишається надлишок розчиненого Ba, у B — сульфату. У B більше BaSO₄ через різні початкові кількості сульфату.'],
 'sulfateLimit.option.volume':['Equal final volumes force equal precipitate amounts.','Võrdsed lõppmahud tingivad võrdsed sademehulgad.','Равные конечные объёмы означают равные количества осадка.','Рівні кінцеві об’єми означають рівні кількості осаду.'],
 'sulfateReport.bariumTotal':['Total barium','Baarium kokku','Всего бария','Усього барію'],
 'sulfateReport.sulfateTotal':['Total sulfate','Sulfaat kokku','Всего сульфата','Усього сульфату'],
 'sulfateReport.dissolvedBarium':['Dissolved barium','Lahustunud baarium','Растворённый барий','Розчинений барій'],
 'sulfateReport.dissolvedSulfate':['Dissolved sulfate','Lahustunud sulfaat','Растворённый сульфат','Розчинений сульфат'],
 'sulfateReport.nitrate':['Nitrate','Nitraat','Нитрат','Нітрат'],
 'sulfateReport.bariumAdded':['Barium added','Lisatud baarium','Добавлено бария','Додано барію'],
 'sulfateReport.chlorideAdded':['Chloride added','Lisatud kloriid','Добавлено хлорида','Додано хлориду'],
 'sulfateReport.donorLoss':['Donor decrease','Doonori vähenemine','Уменьшение запаса донора','Зменшення запасу донора'],
 'sulfateReport.sulfateLimits':['Virtual prepared reagents; equilibrium inventories in mmol, not weighed sediment or filtered-supernatant composition. Illustrative settling, not a physical barium protocol or universal sulfate test; equal ionic strength is not claimed.','Virtuaalsed valmisreaktiivid; tasakaalulised ainehulgad millimoolides, mitte kaalutud sade ega filtraadi koostis. Settimine on illustratiivne; see pole baariumi praktiline käitlemisjuhend ega universaalne sulfaaditest. Võrdset ioonjõudu ei eeldata.','Виртуальные готовые реактивы; равновесные количества в ммоль, не взвешенный осадок или состав фильтрата. Оседание условно; это не инструкция по работе с барием и не универсальная проба на сульфат. Равная ионная сила не предполагается.','Віртуальні готові реактиви; рівноважні кількості в ммоль, не зважений осад чи склад фільтрату. Осідання умовне; це не інструкція з роботи з барієм і не універсальна проба на сульфат. Рівна йонна сила не припускається.']
};for(const [key,values]of Object.entries(rows)){if(values.length!==4||values.some(v=>!v))throw Error('Missing translation: '+key);for(const [i,lang]of ['en','et','ru','uk'].entries())I18N[lang]['x.'+key]=values[i];}})();
// Ethanol activity and limiting-ion report labels: EN/ET/RU/UK.
(()=>{const rows={
 'ethanol.title':['Build ethanol, follow the oxygen bonds','Ehita etanool, jälgi hapniku sidemeid','Постройте этанол, проследите связи кислорода','Побудуйте етанол, простежте зв’язки кисню'],
 'ethanol.goal':['K3-06 · Connect explicit atoms, bonding pairs and oxygen lone pairs across three views.','K3-06 · Seosta selgelt näidatud aatomid, sidemepaarid ja hapniku vabad paarid kolmes vaates.','K3-06 · Свяжите явные атомы, связывающие пары и неподелённые пары кислорода в трёх видах.','K3-06 · Пов’яжіть явні атоми, зв’язувальні пари й неподілені пари кисню в трьох видах.'],
 'ethanol.desc':['Build the C–C–O–H connection and explain what C₂H₆O alone cannot tell you.','Ehita C–C–O–H ühendus ja selgita, mida C₂H₆O üksi ei näita.','Постройте цепь C–C–O–H и объясните ограничения формулы C₂H₆O.','Побудуйте ланцюг C–C–O–H і поясніть обмеження формули C₂H₆O.'],
 'ethanol.steps':['Add two C, one O and six H atoms. Every hydrogen must be explicit.|Build one C–C, one C–O and one O–H bond, then five C–H bonds: three H on the first C and two on the C bonded to O. Use single bonds. Repair mistakes by deleting a bond or atom.|Inspect both carbon centres and the oxygen site using their actual atom IDs. Oxygen must have one C and one H neighbour, plus two lone pairs. Carbon has four single-bond neighbours.|Visit structural and electron-dot views. Count eight bonding pairs (16 bonding electrons) and two oxygen lone pairs (four nonbonding electrons). Open and rotate the supplied 3D conformer.|Explain why structural connectivity distinguishes ethanol while C₂H₆O alone gives only atom counts. Edits clear the current views, rotation and site evidence; inspect again after repair. Reset to retry.',
 'Lisa kaks C-, üks O- ja kuus H-aatomit. Iga vesinik peab olema eraldi näidatud.|Ehita üks C–C, üks C–O ja üks O–H side, seejärel viis C–H sidet: kolm H-d esimesel C-l ja kaks hapnikuga seotud C-l. Kasuta üksiksidemeid. Paranda vigu sideme või aatomi kustutamisega.|Uuri mõlemat süsinikutsentrit ja hapnikukohta nende tegelike aatominumbrite järgi. Hapnikul peab olema üks C- ja üks H-naaber ning kaks vaba elektronipaari. Süsinikul on neli üksiksidemega naabrit.|Vaata struktuuri- ja elektronpunktvalemit. Loe kaheksa sidemepaari (16 sideme-elektroni) ja kaks hapniku vaba paari (neli mittesiduvat elektroni). Ava ja pööra etteantud 3D-konformeeri.|Selgita, miks sidemete järjestus eristab etanooli, kuid C₂H₆O annab ainult aatomite arvud. Muutmine tühistab vaadete, pööramise ja kohtade tõendid; pärast parandust uuri uuesti. Kordamiseks lähtesta.',
 'Добавьте два C, один O и шесть H. Каждый водород должен быть явным.|Создайте по одной связи C–C, C–O и O–H, затем пять C–H: три H у первого C и два у C, связанного с O. Используйте одинарные связи. Исправляйте удалением связи или атома.|Осмотрите оба углеродных центра и кислород по фактическим номерам атомов. У кислорода должны быть один сосед C, один H и две неподелённые пары. У углерода четыре соседа с одинарными связями.|Рассмотрите структурный и электронно-точечный виды. Посчитайте восемь связывающих пар (16 электронов связей) и две неподелённые пары кислорода (четыре несвязывающих электрона). Откройте и поверните заданный 3D-конформер.|Объясните, почему связность отличает этанол, а C₂H₆O даёт лишь числа атомов. Изменения сбрасывают виды, вращение и осмотры; после исправления осмотрите снова. Для повтора сбросьте опыт.',
 'Додайте два C, один O й шість H. Кожен водень має бути явним.|Створіть по одному зв’язку C–C, C–O й O–H, потім п’ять C–H: три H біля першого C і два біля C, зв’язаного з O. Використовуйте одинарні зв’язки. Виправляйте видаленням зв’язку чи атома.|Огляньте обидва вуглецеві центри й кисень за фактичними номерами атомів. У кисню мають бути один сусід C, один H і дві неподілені пари. У вуглецю чотири сусіди з одинарними зв’язками.|Розгляньте структурний та електронно-точковий види. Порахуйте вісім зв’язувальних пар (16 електронів зв’язків) і дві неподілені пари кисню (чотири незв’язувальні електрони). Відкрийте й поверніть заданий 3D-конформер.|Поясніть, чому зв’язність відрізняє етанол, а C₂H₆O дає лише числа атомів. Зміни скидають види, обертання й огляди; після виправлення огляньте знову. Для повтору скиньте дослід.'],
 'ethanol.start':['Build and inspect your own ethanol graph.','Ehita ja uuri oma etanoolimudelit.','Постройте и осмотрите свою модель этанола.','Побудуйте й огляньте свою модель етанолу.'],
 'ethanol.done':['Current ethanol connectivity, views and site explanations verified.','Praegune etanooli sidemete järjestus, vaated ja kohtade selgitused kontrollitud.','Текущая связность этанола, виды и объяснения центров проверены.','Поточна зв’язність етанолу, види й пояснення центрів перевірені.'],
 'ethanol.scope':['Explicit neutral C/O/H single bonds; validated ethanol only. The rotatable view is a supplied conformer, not measured geometry or a general force, charge or orbital calculation.','Selgelt näidatud neutraalsed C/O/H üksiksidemed; kontrollitud etanool. Pööratav vaade on etteantud konformeer, mitte mõõdetud geomeetria ega üldine jõu-, laengu- või orbitaalarvutus.','Явные нейтральные C/O/H с одинарными связями; проверяется этанол. Вращаемый вид — заданный конформер, не измеренная геометрия и не общий расчёт сил, зарядов или орбиталей.','Явні нейтральні C/O/H з одинарними зв’язками; перевіряється етанол. Обертовий вид — заданий конформер, не виміряна геометрія й не загальний розрахунок сил, зарядів чи орбіталей.'],
 'ethanol.addO':['Add oxygen (O)','Lisa hapnik (O)','Добавить кислород (O)','Додати кисень (O)'],
 'ethanol.element':['Only C, O and H in this activity.','Selles tegevuses ainult C, O ja H.','В этом опыте только C, O и H.','У цьому досліді лише C, O й H.'],
 'ethanol.valence':['Valence limit: C ≤ 4; O ≤ 2; H ≤ 1 single bonds.','Valentsipiir: C ≤ 4; O ≤ 2; H ≤ 1 üksiksidet.','Предел валентности: C ≤ 4; O ≤ 2; H ≤ 1 одинарных связей.','Межа валентності: C ≤ 4; O ≤ 2; H ≤ 1 одинарних зв’язків.'],
 'ethanol.help':['Add explicit atoms and select their IDs to connect them into ethanol.','Lisa aatomid ja vali nende numbrid etanooli ehitamiseks.','Добавьте явные атомы и выберите их номера для сборки этанола.','Додайте явні атоми й виберіть їхні номери для побудови етанолу.'],
 'ethanol.edited':['Graph edited: revisit views, rotate and inspect both C sites and O again.','Mudel muudetud: vaata vaated uuesti, pööra ning uuri mõlemat C-d ja O-d.','Модель изменена: повторите виды, вращение и осмотры обоих C и O.','Модель змінена: повторіть види, обертання й огляди обох C та O.'],
 'ethanol.finish':['Finish connected ethanol with explicit H before opening its supplied 3D conformer.','Lõpeta eraldi H-dega ühendatud etanool enne 3D-konformeeri avamist.','Соберите связный этанол с явными H перед открытием заданного 3D-конформера.','Зберіть зв’язний етанол із явними H перед відкриттям заданого 3D-конформера.'],
 'ethanol.geometry':['Supplied ethanol conformer: rotate to inspect connectivity; angles and lengths are not measurements.','Etteantud etanooli konformeer: pööra sidemete uurimiseks; nurgad ja pikkused pole mõõtmised.','Заданный конформер этанола: вращайте для осмотра связности; углы и длины не являются измерениями.','Заданий конформер етанолу: обертайте для огляду зв’язності; кути й довжини не є вимірюваннями.'],
 'ethanol.notReady':['Build valid ethanol, visit all current views, rotate and inspect both carbons and oxygen after the last edit.','Ehita õige etanool, vaata kõiki praeguseid vaateid, pööra ning uuri mõlemat C-d ja O-d pärast viimast muutmist.','Соберите этанол, откройте все текущие виды, поверните и осмотрите оба C и O после последнего изменения.','Зберіть етанол, відкрийте всі поточні види, поверніть і огляньте обидва C та O після останньої зміни.'],
 'ethanol.inspectCentre':['Inspect carbon','Uuri süsinikku','Осмотреть углерод','Оглянути вуглець'],
 'ethanol.centre':['Carbon site','Süsinikukoht','Углеродный центр','Вуглецевий центр'],
 'ethanol.neighbours':['Neighbour IDs','Naabrite numbrid','Номера соседей','Номери сусідів'],
 'ethanol.localShape':['Four single-bond neighbours; supplied spatial reference.','Neli üksiksidemega naabrit; etteantud ruumiline mudel.','Четыре соседа с одинарными связями; заданный пространственный образец.','Чотири сусіди з одинарними зв’язками; заданий просторовий зразок.'],
 'ethanol.inspectOxygen':['Inspect oxygen','Uuri hapnikku','Осмотреть кислород','Оглянути кисень'],
 'ethanol.oxygenNeighbours':['Oxygen neighbours','Hapniku naabrid','Соседи кислорода','Сусіди кисню'],
 'ethanol.lonePairs':['O: two lone pairs = four nonbonding electrons.','O: kaks vaba paari = neli mittesiduvat elektroni.','O: две неподелённые пары = четыре несвязывающих электрона.','O: дві неподілені пари = чотири незв’язувальні електрони.'],
 'ethanol.dotLegend':['Bonding dots: eight pairs (16 electrons). Purple oxygen dots: two lone pairs (four electrons).','Sidemetäpid: kaheksa paari (16 elektroni). Lillad hapnikutäpid: kaks vaba paari (neli elektroni).','Точки связей: восемь пар (16 электронов). Фиолетовые точки кислорода: две неподелённые пары (четыре электрона).','Точки зв’язків: вісім пар (16 електронів). Фіолетові точки кисню: дві неподілені пари (чотири електрони).'],
 'ethanol.row.pairs':['Bonding pairs / electrons','Sidemepaarid / elektronid','Связывающие пары / электроны','Зв’язувальні пари / електрони'],
 'ethanol.row.oxygen':['Oxygen neighbours','Hapniku naabrid','Соседи кислорода','Сусіди кисню'],
 'ethanol.row.lone':['Oxygen lone pairs','Hapniku vabad paarid','Неподелённые пары кислорода','Неподілені пари кисню'],
 'ethanol.row.representation':['What distinguishes connectivity?','Mis eristab sidemete järjestust?','Что различает связность?','Що розрізняє зв’язність?'],
 'ethanol.option.eight':['Eight pairs = 16 bonding electrons','Kaheksa paari = 16 sideme-elektroni','Восемь пар = 16 электронов связей','Вісім пар = 16 електронів зв’язків'],
 'ethanol.option.seven':['Seven pairs = 14 bonding electrons','Seitse paari = 14 sideme-elektroni','Семь пар = 14 электронов связей','Сім пар = 14 електронів зв’язків'],
 'ethanol.option.CH':['One C and one H','Üks C ja üks H','Один C и один H','Один C й один H'],
 'ethanol.option.CC':['Two C atoms','Kaks C-aatomit','Два атома C','Два атоми C'],
 'ethanol.option.two':['Two lone pairs','Kaks vaba paari','Две неподелённые пары','Дві неподілені пари'],
 'ethanol.option.zero':['No lone pairs','Vabu paare pole','Нет неподелённых пар','Немає неподілених пар'],
 'ethanol.option.connectivity':['Structural/dot views show bonds; C₂H₆O gives only atom counts.','Struktuuri-/punktvaated näitavad sidemeid; C₂H₆O annab ainult aatomite arvud.','Структурный/точечный виды показывают связи; C₂H₆O даёт лишь числа атомов.','Структурний/точковий види показують зв’язки; C₂H₆O дає лише числа атомів.'],
 'ethanol.option.formula':['C₂H₆O alone uniquely establishes ethanol.','C₂H₆O üksi määrab üheselt etanooli.','C₂H₆O однозначно задаёт этанол.','C₂H₆O однозначно визначає етанол.'],
 'limitReport.preDosePrediction':['Original pre-dose prediction','Algne ennustus enne lisamist','Исходный прогноз до добавления','Початковий прогноз до додавання'],
 'limitReport.predictionSupported':['Prediction supported by recorded evidence','Salvestatud andmed toetavad ennustust','Прогноз подтверждён записанными данными','Прогноз підтверджено записаними даними']
};for(const [key,values]of Object.entries(rows)){if(values.length!==4||values.some(v=>!v))throw Error('Missing translation: '+key);for(const [i,lang]of ['en','et','ru','uk'].entries())I18N[lang]['x.'+key]=values[i];}})();
// Bounded ethanol/ether comparison and ethanol report labels, EN/ET/RU/UK.
(()=>{const rows={
 'ether.title':['Build dimethyl ether, compare oxygen neighbours','Ehita dimetüüleeter, võrdle hapniku naabreid','Постройте диметиловый эфир, сравните соседей кислорода','Побудуйте диметиловий етер, порівняйте сусідів кисню'],
 'ether.goal':['K3-06 · Compare two learner-built C₂H₆O connectivities.','K3-06 · Võrdle kaht enda ehitatud C₂H₆O sidemete järjestust.','K3-06 · Сравните две самостоятельно построенные связности C₂H₆O.','K3-06 · Порівняйте дві самостійно побудовані зв’язності C₂H₆O.'],
 'ether.desc':['Retain ethanol, then build C–O–C and compare actual oxygen neighbours.','Salvesta etanool, ehita C–O–C ja võrdle tegelikke hapniku naabreid.','Сохраните этанол, затем постройте C–O–C и сравните соседей кислорода.','Збережіть етанол, потім побудуйте C–O–C й порівняйте сусідів кисню.'],
 'ether.steps':['First build ethanol with two C, one O and six explicit H: one C–C, one C–O, one O–H and five C–H bonds. Inspect both carbons and oxygen, visit structural/dot/3D views and rotate it. Retain the inspected ethanol reference.|Using the same atoms, delete the C–C and O–H bonds. Add a bond from O to the other C and attach the freed H to the carbon that lost its C–C bond. The result must be C–O–C with three H on each carbon.|Inspect both current carbon sites and oxygen again. Visit all three current views and rotate the supplied ether conformer. Compare O neighbours in the retained ethanol with those in the current ether.|Both graphs have C₂H₆O, eight bonding pairs and two oxygen lone pairs. Ethanol O is bonded to C and H; ether O is bonded to two C atoms. Explain why connectivity views are needed.|Editing atoms/bonds is a representation activity, not a physical ethanol-to-ether reaction. Edits invalidate current proof; retained ethanol stays independent. Reset clears both graphs for retry.',
 'Ehita kõigepealt etanool kahe C, ühe O ja kuue eraldi H-ga: üks C–C, üks C–O, üks O–H ja viis C–H sidet. Uuri mõlemat C-d ja O-d, vaata struktuuri-/punkt-/3D-vaadet ja pööra. Salvesta uuritud etanoolivõrdlus.|Kustuta samade aatomite C–C ja O–H sidemed. Lisa O side teise C-ga ning vabanenud H süsinikule, mis kaotas C–C sideme. Tulemuseks peab olema C–O–C, kummalgi C-l kolm H-d.|Uuri mõlemat praegust süsinikukohta ja hapnikku uuesti. Vaata kõiki kolme praegust vaadet ja pööra etteantud eetri konformeeri. Võrdle salvestatud etanooli O naabreid praeguse eetri omadega.|Mõlema valem on C₂H₆O, mõlemal kaheksa sidemepaari ja kaks hapniku vaba paari. Etanooli O on seotud C ja H-ga, eetri O kahe C-ga. Põhjenda sidemete vaadete vajalikkust.|Aatomite/sidemete muutmine on kujutiste võrdlus, mitte etanooli füüsiline muutmine eetriks. Muutmine tühistab praegused tõendid; salvestatud etanool on sõltumatu. Lähtestamine tühjendab mõlemad mudelid.',
 'Сначала соберите этанол из двух C, одного O и шести явных H: одна C–C, одна C–O, одна O–H и пять C–H. Осмотрите оба C и O, откройте структурный/точечный/3D виды и поверните. Сохраните осмотренный этанол для сравнения.|У тех же атомов удалите C–C и O–H. Свяжите O со вторым C и присоедините освобождённый H к углероду, потерявшему C–C. Должен получиться C–O–C с тремя H у каждого C.|Заново осмотрите оба текущих C и O. Откройте все три текущих вида и поверните заданный конформер эфира. Сравните соседей O в сохранённом этаноле и текущем эфире.|У обоих C₂H₆O, восемь связывающих пар и две неподелённые пары кислорода. O этанола связан с C и H; O эфира — с двумя C. Объясните необходимость видов связности.|Редактирование атомов/связей — сравнение представлений, не физическая реакция этанола в эфир. Изменения сбрасывают текущие доказательства; сохранённый этанол независим. Сброс очищает обе модели.',
 'Спочатку зберіть етанол із двох C, одного O й шести явних H: один C–C, один C–O, один O–H і п’ять C–H. Огляньте обидва C та O, відкрийте структурний/точковий/3D види й поверніть. Збережіть оглянутий етанол для порівняння.|У тих самих атомів видаліть C–C та O–H. Зв’яжіть O з другим C й приєднайте звільнений H до вуглецю, що втратив C–C. Має утворитися C–O–C із трьома H біля кожного C.|Заново огляньте обидва поточні C та O. Відкрийте всі три поточні види й поверніть заданий конформер етеру. Порівняйте сусідів O у збереженому етанолі й поточному етері.|В обох C₂H₆O, вісім зв’язувальних пар і дві неподілені пари кисню. O етанолу зв’язаний із C та H; O етеру — із двома C. Поясніть необхідність видів зв’язності.|Редагування атомів/зв’язків — порівняння зображень, не фізична реакція етанолу в етер. Зміни скидають поточні докази; збережений етанол незалежний. Скидання очищує обидві моделі.'],
 'ether.start':['Retain inspected ethanol, then build and inspect dimethyl ether.','Salvesta uuritud etanool, siis ehita ja uuri dimetüüleetrit.','Сохраните осмотренный этанол, затем соберите и осмотрите эфир.','Збережіть оглянутий етанол, потім зберіть і огляньте етер.'],
 'ether.done':['Both actual connectivities and their current evidence support the comparison.','Mõlemad tegelikud sidemete järjestused ja praegused tõendid toetavad võrdlust.','Обе фактические связности и текущие данные подтверждают сравнение.','Обидві фактичні зв’язності й поточні дані підтверджують порівняння.'],
 'ether.scope':['Two bounded neutral C/O/H single-bond references with supplied conformers. Graph editing compares representations; it does not simulate a physical interconversion, measured geometry or a general force/charge model.','Kaks piiratud neutraalset C/O/H üksiksidemete mudelit etteantud konformeeridega. Muutmine võrdleb kujutisi, mitte füüsilist muundumist, mõõdetud geomeetriat ega üldist jõu-/laengumudelit.','Два ограниченных нейтральных C/O/H образца с одинарными связями и заданными конформерами. Редактор сравнивает представления, не моделирует физическое превращение, измеренную геометрию или общие силы/заряды.','Два обмежені нейтральні C/O/H зразки з одинарними зв’язками й заданими конформерами. Редактор порівнює зображення, не моделює фізичне перетворення, виміряну геометрію чи загальні сили/заряди.'],
 'ether.help':['Build and retain inspected ethanol first; then rearrange the same atoms into dimethyl ether.','Ehita ja salvesta esmalt uuritud etanool; seejärel paiguta samad aatomid dimetüüleetriks.','Сначала постройте и сохраните осмотренный этанол; затем перестройте те же атомы в эфир.','Спочатку побудуйте й збережіть оглянутий етанол; потім перебудуйте ті самі атоми в етер.'],
 'ether.recordEthanol':['Retain inspected ethanol','Salvesta uuritud etanool','Сохранить осмотренный этанол','Зберегти оглянутий етанол'],
 'ether.referenceSaved':['Independent ethanol reference retained.','Sõltumatu etanoolivõrdlus salvestatud.','Независимый этанол для сравнения сохранён.','Незалежний етанол для порівняння збережено.'],
 'ether.referenceNotReady':['Finish ethanol, visit all views, rotate and inspect both C sites and O before retaining.','Lõpeta etanool, vaata kõiki vaateid, pööra ning uuri mõlemat C-d ja O-d enne salvestamist.','Перед сохранением завершите этанол, откройте все виды, поверните и осмотрите оба C и O.','Перед збереженням завершіть етанол, відкрийте всі види, поверніть і огляньте обидва C та O.'],
 'ether.finish':['Complete valid ethanol for the retained reference or dimethyl ether for the current comparison.','Lõpeta sobiv etanool salvestatud võrdluseks või dimetüüleeter praeguseks võrdluseks.','Завершите этанол для сохранения или диметиловый эфир для текущего сравнения.','Завершіть етанол для збереження або диметиловий етер для поточного порівняння.'],
 'ether.ethanolGeometry':['Current ethanol conformer: inspect and rotate before retaining the reference.','Praegune etanoolikonformeer: uuri ja pööra enne võrdluse salvestamist.','Текущий конформер этанола: осмотрите и поверните перед сохранением.','Поточний конформер етанолу: огляньте й поверніть перед збереженням.'],
 'ether.geometry':['Supplied dimethyl ether conformer; positions are not measured geometry.','Etteantud dimetüüleetri konformeer; asukohad pole mõõdetud geomeetria.','Заданный конформер диметилового эфира; положения не являются измеренной геометрией.','Заданий конформер диметилового етеру; положення не є виміряною геометрією.'],
 'ether.notReady':['Retain fully inspected ethanol, then finish the ether graph and revisit all current views, rotation, both C sites and O after edits.','Salvesta täielikult uuritud etanool, lõpeta eetri mudel ning vaata pärast muutmist uuesti kõiki vaateid, pööra ja uuri mõlemat C-d ning O-d.','Сохраните полностью осмотренный этанол, завершите эфир и после изменений повторите все виды, вращение и осмотры обоих C и O.','Збережіть повністю оглянутий етанол, завершіть етер і після змін повторіть усі види, обертання та огляди обох C і O.'],
 'ether.row.oxygen':['Current ether oxygen neighbours','Praeguse eetri hapniku naabrid','Соседи кислорода текущего эфира','Сусіди кисню поточного етеру'],
 'ether.row.lone':['Current oxygen lone pairs','Praegused hapniku vabad paarid','Текущие неподелённые пары кислорода','Поточні неподілені пари кисню'],
 'ether.row.formula':['Compare the molecular formulas','Võrdle molekulivalemeid','Сравните молекулярные формулы','Порівняйте молекулярні формули'],
 'ether.row.views':['What distinguishes the two graphs?','Mis eristab kaht mudelit?','Что различает две модели?','Що розрізняє дві моделі?'],
 'ether.option.CC':['Two C atoms; no O–H bond','Kaks C-aatomit; O–H sidet pole','Два C; связи O–H нет','Два C; зв’язку O–H немає'],
 'ether.option.CH':['One C and one H','Üks C ja üks H','Один C и один H','Один C й один H'],
 'ether.option.two':['Two lone pairs','Kaks vaba paari','Две неподелённые пары','Дві неподілені пари'],
 'ether.option.zero':['No lone pairs','Vabu paare pole','Нет неподелённых пар','Немає неподілених пар'],
 'ether.option.same':['Same C₂H₆O; different connectivity','Sama C₂H₆O; erinev sidemete järjestus','Одна C₂H₆O; разная связность','Одна C₂H₆O; різна зв’язність'],
 'ether.option.different':['Different atom counts and molecular formulas','Erinevad aatomite arvud ja molekulivalemid','Разные числа атомов и молекулярные формулы','Різні числа атомів і молекулярні формули'],
 'ether.option.connectivity':['Structural/dot views reveal O–C/H versus O–C/C neighbours.','Struktuuri-/punktvaated näitavad O–C/H ja O–C/C naabreid.','Структурный/точечный виды показывают соседей O–C/H и O–C/C.','Структурний/точковий види показують сусідів O–C/H та O–C/C.'],
 'ether.option.formula':['C₂H₆O alone determines the connections.','C₂H₆O üksi määrab sidemed.','C₂H₆O определяет все связи.','C₂H₆O визначає всі зв’язки.'],
 'ethanolReport.oxygenSite':['Oxygen site','Hapnikukoht','Кислородный центр','Кисневий центр'],
 'ethanolReport.carbonId':['Carbon neighbour ID','Süsinikunaabri number','Номер соседнего углерода','Номер сусіднього вуглецю'],
 'ethanolReport.hydrogenId':['Hydrogen neighbour ID','Vesinikunaabri number','Номер соседнего водорода','Номер сусіднього водню'],
 'ethanolReport.oxygens':['Oxygen neighbour IDs','Hapnikunaabrite numbrid','Номера соседних кислородов','Номери сусідніх атомів кисню'],
 'ethanolReport.conformer':['Supplied ethanol conformer','Etteantud etanoolikonformeer','Заданный конформер этанола','Заданий конформер етанолу'],
 'ethanolReport.ethanolLimits':['Explicit neutral ethanol connectivity with supplied conformer only, not measured angles/geometry or a general force/charge/orbital model.','Selgelt näidatud neutraalne etanooli sidemete järjestus etteantud konformeeriga, mitte mõõdetud nurgad/geomeetria ega üldine jõu-/laengu-/orbitaalimudel.','Явная нейтральная связность этанола и заданный конформер, не измеренные углы/геометрия и не общая модель сил/зарядов/орбиталей.','Явна нейтральна зв’язність етанолу й заданий конформер, не виміряні кути/геометрія й не загальна модель сил/зарядів/орбіталей.']
};for(const [key,values]of Object.entries(rows)){if(values.length!==4||values.some(v=>!v))throw Error('Missing translation: '+key);for(const [i,lang]of ['en','et','ru','uk'].entries())I18N[lang]['x.'+key]=values[i];}})();

(()=>{const rows={
 "methanal.title":["Build methanal, inspect the carbonyl", "Ehita metanaal, uuri karbonüülrühma", "Постройте метаналь, изучите карбонильную связь", "Побудуйте метаналь, дослідіть карбонільний зв’язок"],
 "methanal.goal":["Connect CH₂O and compare bonds, regions and electron pairs.", "Ühenda CH₂O ning võrdle sidemeid, piirkondi ja elektronipaare.", "Соберите CH₂O и сравните связи, области и электронные пары.", "Зберіть CH₂O і порівняйте зв’язки, області та електронні пари."],
 "methanal.desc":["Explicit C=O and two C–H bonds with current carbon/oxygen inspection.", "C=O ja kaks C–H sidet koos süsiniku ja hapniku uurimisega.", "Явные C=O и две C–H с осмотром углерода и кислорода.", "Явні C=O й дві C–H з оглядом вуглецю й кисню."],
 "methanal.steps":["Add one C, one O and two explicit H atoms.|Build one C=O double bond and two C–H single bonds. Repair mistakes with the bond-order and delete controls.|Inspect the actual carbon and oxygen IDs. Carbon has three bonding regions; a double bond is one region but two bonding pairs. Oxygen has one bonded neighbour and two lone pairs.|Visit structural, electron-dot and 3D views, then rotate the supplied planar reference. Count four bonding pairs (eight bonding electrons) and two oxygen lone pairs (four nonbonding electrons).|Answer all questions. Edits clear current site/view/rotation evidence; inspect again after repair. Reset to retry.", "Lisa üks C, üks O ja kaks selgelt näidatud H aatomit.|Ehita üks C=O kaksikside ja kaks C–H üksiksidet. Paranda vead sideme järgu või kustutamise abil.|Uuri süsiniku ja hapniku tegelikke numbreid. Süsinikul on kolm sidemepiirkonda; kaksikside on üks piirkond, kuid kaks sidemepaari. Hapnikul on üks seotud naaber ja kaks vaba paari.|Ava struktuuri-, elektronpunkt- ja 3D-vaade ning pööra etteantud tasapinnalist mudelit. Loenda neli sidemepaari (kaheksa sideme-elektroni) ja kaks hapniku vaba paari (neli mittesiduvat elektroni).|Vasta küsimustele. Muudatused tühistavad uurimise, vaadete ja pööramise tõendid; uuri pärast parandamist uuesti. Lähtesta kordamiseks.", "Добавьте один C, один O и два явных H.|Постройте одну двойную C=O и две одинарные C–H. Исправляйте ошибки изменением порядка связи или удалением.|Осмотрите реальные номера C и O. У C три связывающие области: двойная связь — одна область, но две пары. У O один связанный сосед и две неподелённые пары.|Откройте структурный, электронно-точечный и 3D виды; поверните заданную плоскую модель. Посчитайте четыре связывающие пары (восемь электронов) и две неподелённые пары O (четыре несвязывающих электрона).|Ответьте на вопросы. Правки сбрасывают текущие доказательства осмотра, видов и вращения; после исправления осмотрите снова. Сброс позволяет повторить.", "Додайте один C, один O й два явні H.|Побудуйте один подвійний C=O і два одинарні C–H. Виправляйте помилки зміною порядку зв’язку або видаленням.|Огляньте справжні номери C й O. У C три зв’язувальні області: подвійний зв’язок — одна область, але дві пари. У O один зв’язаний сусід і дві неподілені пари.|Відкрийте структурний, електронно-точковий і 3D види; поверніть задану плоску модель. Порахуйте чотири зв’язувальні пари (вісім електронів) і дві неподілені пари O (чотири незв’язувальні електрони).|Дайте відповіді. Зміни скидають поточні докази огляду, видів і обертання; після виправлення огляньте знову. Скидання дозволяє повторити."],
 "methanal.scope":["Neutral explicit CH₂O representation only. Supplied planar reference, no measured geometry, force/charge/orbital model or aldehyde reaction simulation.", "Ainult neutraalse CH₂O esitus. Etteantud tasapinnaline mudel, mitte mõõdetud geomeetria, jõu-/laengu-/orbitaalimudel ega aldehüüdireaktsiooni simulatsioon.", "Только представление нейтрального CH₂O. Заданная плоская модель, не измеренная геометрия, модель сил/зарядов/орбиталей или реакций альдегидов.", "Лише представлення нейтрального CH₂O. Задана плоска модель, не виміряна геометрія, модель сил/зарядів/орбіталей чи реакцій альдегідів."],
 "methanal.start":["Build and inspect CH₂O.", "Ehita ja uuri CH₂O.", "Постройте и осмотрите CH₂O.", "Побудуйте й огляньте CH₂O."],
 "methanal.done":["Methanal connectivity and current representation evidence verified.", "Metanaali sidemed ja praegused esitustõendid kontrollitud.", "Связность метаналя и текущие доказательства проверены.", "Зв’язність метаналю й поточні докази перевірено."],
 "methanal.help":["Use one C=O and two C–H bonds, then inspect C and O.", "Kasuta üht C=O ja kaht C–H sidet ning uuri C ja O.", "Создайте C=O и две C–H, затем осмотрите C и O.", "Створіть C=O й дві C–H, потім огляньте C й O."],
 "methanal.finish":["Finish neutral CH₂O with one C=O and two C–H bonds.", "Lõpeta neutraalne CH₂O ühe C=O ja kahe C–H sidemega.", "Завершите нейтральный CH₂O с C=O и двумя C–H.", "Завершіть нейтральний CH₂O з C=O і двома C–H."],
 "methanal.geometry":["Supplied planar methanal reference; angles and lengths are not measurements.", "Etteantud tasapinnaline metanaalimudel; nurgad ja pikkused pole mõõtmised.", "Заданная плоская модель метаналя; углы и длины не измерены.", "Задана плоска модель метаналю; кути й довжини не виміряні."],
 "methanal.localShape":["Three bonding regions; C=O counts as one region and two pairs.", "Kolm sidemepiirkonda; C=O on üks piirkond ja kaks paari.", "Три связывающие области; C=O — одна область и две пары.", "Три зв’язувальні області; C=O — одна область й дві пари."],
 "methanal.notReady":["Build CH₂O with C=O, inspect C/O, visit all three current views and rotate after the last edit.", "Ehita C=O-ga CH₂O, uuri C/O, ava kolm praegust vaadet ja pööra pärast viimast muudatust.", "Постройте CH₂O с C=O, осмотрите C/O, откройте три текущих вида и поверните после последней правки.", "Побудуйте CH₂O з C=O, огляньте C/O, відкрийте три поточні види й поверніть після останньої зміни."],
 "methanal.dotLegend":["Eight bonding dots and four oxygen lone-pair dots.", "Kaheksa sideme-elektroni punkti ja neli hapniku vabade paaride punkti.", "Восемь точек связывающих электронов и четыре точки неподелённых пар O.", "Вісім точок зв’язувальних електронів і чотири точки неподілених пар O."],
 "methanal.row.bond":["Carbon–oxygen bond", "Süsiniku-hapniku side", "Связь углерод–кислород", "Зв’язок вуглець–кисень"],
 "methanal.row.pairs":["Total bonding pairs", "Sidemepaare kokku", "Всего связывающих пар", "Усього зв’язувальних пар"],
 "methanal.row.regions":["Bonding regions at carbon", "Süsiniku sidemepiirkonnad", "Связывающие области у C", "Зв’язувальні області біля C"],
 "methanal.option.double":["Double C=O bond", "C=O kaksikside", "Двойная C=O", "Подвійний C=O"],
 "methanal.option.single":["Single C–O bond", "C–O üksikside", "Одинарная C–O", "Одинарний C–O"],
 "methanal.option.four":["Four", "Neli", "Четыре", "Чотири"],
 "methanal.option.three":["Three", "Kolm", "Три", "Три"],
 "etherReport.carbonId":["Carbon neighbour ID(s)", "Süsinikunaabrite numbrid", "Номера соседних C", "Номери сусідніх C"],
 "etherReport.ethanolComparison":["Saved ethanol comparison", "Salvestatud etanoolivõrdlus", "Сохранённое сравнение с этанолом", "Збережене порівняння з етанолом"],
 "etherReport.graphReady":["Current ether inspected and rotated", "Praegune eeter uuritud ja pööratud", "Текущий эфир осмотрен и повёрнут", "Поточний етер оглянуто й повернуто"],
 "etherReport.comparisonReady":["Saved ethanol inspected and rotated", "Salvestatud etanool uuritud ja pööratud", "Сохранённый этанол осмотрен и повёрнут", "Збережений етанол оглянуто й повернуто"],
 "etherReport.etherLimits":["Explicit neutral ethanol and dimethyl ether comparison with supplied conformers; no measured angles, general force/charge/orbital model or physical ethanol-to-ether reaction.", "Neutraalse etanooli ja dimetüüleetri võrdlus etteantud konformeeridega; mitte mõõdetud nurgad, üldine jõu-/laengu-/orbitaalimudel ega füüsiline reaktsioon.", "Сравнение нейтральных этанола и диметилового эфира с заданными конформерами; не измеренные углы, общая модель сил/зарядов/орбиталей или физическая реакция.", "Порівняння нейтральних етанолу й диметилового етеру із заданими конформерами; не виміряні кути, загальна модель сил/зарядів/орбіталей чи фізична реакція."],
 "methanal.double":["Add C=O double bond", "Lisa C=O kaksikside", "Добавить двойную C=O", "Додати подвійний C=O"],
 "methanal.orderOne":["Set single bond", "Muuda üksiksidemeks", "Сделать одинарной", "Зробити одинарним"],
 "methanal.orderTwo":["Set C=O double bond", "Muuda C=O kaksiksidemeks", "Сделать двойной C=O", "Зробити подвійним C=O"],
 "methanal.bondOrder":["Only C=O may be double in this activity.", "Selles tegevuses võib kaksikside olla ainult C=O.", "В этой работе двойной может быть только C=O.", "У цій роботі подвійним може бути лише C=O."],
 "methanal.option.connectivity":["Structural/dot views show C=O and C–H bonds; CH₂O gives only atom counts.", "Struktuuri-/punktvaated näitavad C=O ja C–H sidemeid; CH₂O annab vaid aatomite arvud.", "Структурный/точечный виды показывают C=O и C–H; CH₂O даёт лишь числа атомов.", "Структурний/точковий види показують C=O й C–H; CH₂O дає лише числа атомів."],
 "methanal.option.formula":["CH₂O alone shows the C=O double bond and oxygen lone pairs.", "CH₂O üksi näitab C=O kaksiksidet ja hapniku vabu paare.", "CH₂O само показывает двойную C=O и неподелённые пары O.", "CH₂O саме показує подвійний C=O й неподілені пари O."],
 "methanal.valence":["Valence units: C ≤ 4; O ≤ 2; H ≤ 1. A double bond counts as two.", "Valentsiühikud: C ≤ 4; O ≤ 2; H ≤ 1. Kaksikside annab kaks ühikut.", "Единицы валентности: C ≤ 4; O ≤ 2; H ≤ 1. Двойная связь считается за две.", "Одиниці валентності: C ≤ 4; O ≤ 2; H ≤ 1. Подвійний зв’язок рахується за два."]
};for(const [key,values]of Object.entries(rows)){if(values.length!==4||values.some(v=>!v))throw Error("Missing translation: "+key);for(const [i,lang]of ["en","et","ru","uk"].entries())I18N[lang]["x."+key]=values[i];}const aliases={"methanal.row.lone": "ethanol.row.lone", "methanal.row.views": "ethanol.row.representation", "methanal.option.two": "ethanol.option.two", "methanal.option.zero": "ethanol.option.zero"};for(const lang of ["en","et","ru","uk"])for(const [key,source]of Object.entries(aliases))I18N[lang]["x."+key]=I18N[lang]["x."+source];})();

(()=>{for(const lang of ["en","et","ru","uk"])for(const [k,v]of Object.entries(I18N[lang]))if(k.startsWith("x.methanal."))I18N[lang][k.replace("x.methanal.","x.ethanal.")]=v.replaceAll("methanal","ethanal").replaceAll("metanaal","etanaal").replaceAll("метанал","етанал").replaceAll("метаналь","этаналь").replaceAll("CH₂O","C₂H₄O").replaceAll("CH2O","C2H4O");const rows={"title": ["Build ethanal, compare the two carbon sites", "Ehita etanaal, võrdle kaht süsinikukohta", "Постройте этаналь, сравните два углеродных центра", "Побудуйте етаналь, порівняйте два вуглецеві центри"],
 "goal": ["Build CH₃–CH=O and compare the actual methyl and carbonyl neighbours.", "Ehita CH₃–CH=O ning võrdle metüül- ja karbonüülkoha naabreid.", "Соберите CH₃–CH=O и сравните соседей метильного и карбонильного центров.", "Зберіть CH₃–CH=O й порівняйте сусідів метильного й карбонільного центрів."],
 "steps": ["Add two C, one O and four explicit H atoms.|Build CH₃–CH=O: one C–C, one C=O and four C–H bonds. One carbon has three H; the carbon bonded to O has one H.|Inspect both actual carbon IDs and O. The methyl carbon has four bonded neighbours/regions; the carbonyl carbon has three. C=O is one region but two bonding pairs.|Visit structural, dot and 3D views, then rotate. Count seven bonding pairs (14 bonding electrons) and two oxygen lone pairs (four nonbonding electrons).|Explain the different carbon sites and why C₂H₄O alone does not display bonds. Edits clear current inspection/view/rotation proof; inspect again after repair. Reset to retry.", "Lisa kaks C, üks O ja neli selgelt näidatud H aatomit.|Ehita CH₃–CH=O: üks C–C, üks C=O ja neli C–H sidet. Ühel süsinikul on kolm H, hapnikuga seotud süsinikul üks H.|Uuri mõlema C ja O tegelikke numbreid. Metüülsüsinikul on neli seotud naabrit/piirkonda, karbonüülsüsinikul kolm. C=O on üks piirkond, kuid kaks sidemepaari.|Ava struktuuri-, punkt- ja 3D-vaade ning pööra. Loenda seitse sidemepaari (14 sideme-elektroni) ja kaks hapniku vaba paari (neli mittesiduvat elektroni).|Selgita süsinikukohtade erinevust ja miks C₂H₄O üksi sidemeid ei näita. Muudatused tühistavad praegused uurimise/vaadete/pööramise tõendid; uuri pärast parandamist uuesti. Lähtesta kordamiseks.", "Добавьте два C, один O и четыре явных H.|Постройте CH₃–CH=O: одну C–C, одну C=O и четыре C–H. У одного C три H, у связанного с O — один H.|Осмотрите реальные номера обоих C и O. У метильного C четыре связанных соседа/области, у карбонильного — три. C=O — одна область, но две связывающие пары.|Откройте структурный, точечный и 3D виды; поверните модель. Посчитайте семь связывающих пар (14 электронов) и две неподелённые пары O (четыре электрона).|Объясните различие центров C и почему C₂H₄O само не показывает связи. Правки сбрасывают текущие доказательства; после исправления осмотрите снова. Сброс позволяет повторить.", "Додайте два C, один O й чотири явні H.|Побудуйте CH₃–CH=O: один C–C, один C=O й чотири C–H. Біля одного C три H, біля зв’язаного з O — один H.|Огляньте справжні номери обох C й O. У метильного C чотири зв’язані сусіди/області, у карбонільного — три. C=O — одна область, але дві зв’язувальні пари.|Відкрийте структурний, точковий і 3D види; поверніть модель. Порахуйте сім зв’язувальних пар (14 електронів) і дві неподілені пари O (чотири електрони).|Поясніть різницю центрів C й чому C₂H₄O саме не показує зв’язки. Зміни скидають поточні докази; після виправлення огляньте знову. Скидання дозволяє повторити."],
 "help": ["Build CH₃–CH=O, then inspect both carbons and oxygen.", "Ehita CH₃–CH=O, seejärel uuri mõlemat süsinikku ja hapnikku.", "Постройте CH₃–CH=O, затем осмотрите оба C и O.", "Побудуйте CH₃–CH=O, потім огляньте обидва C й O."],
 "geometry": ["Supplied ethanal conformer; sizes and angles are not measurements.", "Etteantud etanaalikonformeer; mõõtmed ja nurgad pole mõõtmised.", "Заданный конформер этаналя; размеры и углы не измерены.", "Заданий конформер етаналю; розміри й кути не виміряні."],
 "localShape": ["Compare the actual carbon neighbours.", "Võrdle süsiniku tegelikke naabreid.", "Сравните фактических соседей C.", "Порівняйте справжніх сусідів C."],
 "bondingRegions": ["Bonding regions", "Sidemepiirkonnad", "Связывающие области", "Зв’язувальні області"],
 "dotLegend": ["14 bonding dots and four oxygen lone-pair dots.", "14 sideme-elektroni punkti ja neli hapniku vabade paaride punkti.", "14 точек связывающих электронов и четыре точки неподелённых пар O.", "14 точок зв’язувальних електронів і чотири точки неподілених пар O."],
 "row.regions": ["Regions at the two carbon sites", "Kahe süsinikukoha piirkonnad", "Области у двух центров C", "Області біля двох центрів C"],
 "option.seven": ["Seven pairs = fourteen electrons", "Seitse paari = neliteist elektroni", "Семь пар = четырнадцать электронов", "Сім пар = чотирнадцять електронів"],
 "option.six": ["Six pairs", "Kuus paari", "Шесть пар", "Шість пар"],
 "option.mixed": ["Methyl C: four; carbonyl C: three", "Metüül-C: neli; karbonüül-C: kolm", "Метильный C: четыре; карбонильный C: три", "Метильний C: чотири; карбонільний C: три"],
 "option.same": ["Both carbon sites have four regions", "Mõlemal süsinikul on neli piirkonda", "У обоих C четыре области", "В обох C чотири області"]};for(const [k,v]of Object.entries(rows))for(const [i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.ethanal."+k]=v[i];for(const l of ["en","et","ru","uk"]){I18N[l]["x.ethanal.desc"]=I18N[l]["x.ethanal.goal"];I18N[l]["x.ethanal.finish"]=I18N[l]["x.ethanal.help"];I18N[l]["x.ethanal.notReady"]=I18N[l]["x.ethanal.steps"];}})();

(()=>{const rows={"scope": ["Neutral C₂H₄O with supplied conformer only; no measured geometry, force/charge/orbital model or aldehyde reaction.", "Neutraalne C₂H₄O etteantud konformeeriga; mitte mõõdetud geomeetria, jõu-/laengu-/orbitaalimudel ega aldehüüdireaktsioon.", "Нейтральный C₂H₄O с заданным конформером; не измеренная геометрия, модель сил/зарядов/орбиталей или реакция альдегида.", "Нейтральний C₂H₄O із заданим конформером; не виміряна геометрія, модель сил/зарядів/орбіталей чи реакція альдегіду."],
 "start": ["Build CH₃–CH=O.", "Ehita CH₃–CH=O.", "Постройте CH₃–CH=O.", "Побудуйте CH₃–CH=O."],
 "done": ["Ethanal sites and evidence verified.", "Etanaalikohad ja tõendid kontrollitud.", "Центры этаналя и доказательства проверены.", "Центри етаналю й докази перевірено."],
 "notReady": ["Inspect both carbons and oxygen, all three current views and rotate CH₃–CH=O after the last edit.", "Uuri mõlemat süsinikku ja hapnikku, kolme praegust vaadet ning pööra CH₃–CH=O pärast viimast muudatust.", "Осмотрите оба C и O, три текущих вида и поверните CH₃–CH=O после последней правки.", "Огляньте обидва C й O, три поточні види й поверніть CH₃–CH=O після останньої зміни."]};for(const [k,v]of Object.entries(rows))for(const [i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.ethanal."+k]=v[i];})();

(()=>{for(const l of ["en","et","ru","uk"])for(const[k,v]of Object.entries(I18N[l]))if(k.startsWith("x.ethanal."))I18N[l][k.replace("ethanal","propanone")]=v.replaceAll("ethanal","propanone").replaceAll("etanaal","propanoon").replaceAll("этанал","пропанон").replaceAll("етанал","пропанон").replaceAll("C₂H₄O","C₃H₆O");const rows={"title": ["Build propanone, compare carbonyl neighbours", "Ehita propanoon, võrdle karbonüüli naabreid", "Постройте пропанон, сравните соседей карбонильного C", "Побудуйте пропанон, порівняйте сусідів карбонільного C"],
 "goal": ["Build CH₃–CO–CH₃ and inspect the carbonyl carbon bonded to two C and no H.", "Ehita CH₃–CO–CH₃ ning uuri karbonüülsüsinikku kahe C ja ilma H-naabrita.", "Соберите CH₃–CO–CH₃: карбонильный C связан с двумя C и не связан с H.", "Зберіть CH₃–CO–CH₃: карбонільний C зв’язаний із двома C й не зв’язаний із H."],
 "steps": ["Add three C, one O and six explicit H.|Build CH₃–CO–CH₃: two C–C, one C=O and six C–H bonds. Carbonyl C has two C neighbours and no H. Each terminal C has three H.|Inspect all three carbon IDs and O. Carbonyl C has three bonded regions, terminal C four. C=O is one region but two pairs.|Visit structural/dot/3D views and rotate. Count ten bonding pairs (20 electrons) and two O lone pairs (four electrons).|Explain the actual carbonyl neighbours and representations. Edits clear current proof; inspect again after repair. Reset to retry.", "Lisa kolm C, üks O ja kuus H.|Ehita CH₃–CO–CH₃: kaks C–C, üks C=O ja kuus C–H sidet. Karbonüül-C naabrid on kaks C, H puudub. Mõlemal otsmisel C-l on kolm H.|Uuri kõigi kolme C ja O numbreid. Karbonüül-C-l on kolm seotud piirkonda, otsmisel C-l neli. C=O on üks piirkond, kaks paari.|Ava struktuuri-/punkt-/3D-vaated ja pööra. Loenda kümme sidemepaari (20 elektroni) ning kaks O vaba paari (neli elektroni).|Selgita naabreid ja esitusi. Muudatused tühistavad tõendid; uuri pärast parandamist uuesti. Lähtesta kordamiseks.", "Добавьте три C, один O и шесть H.|Постройте CH₃–CO–CH₃: две C–C, одну C=O и шесть C–H. У карбонильного C два соседа C и нет H. У каждого концевого C три H.|Осмотрите номера всех трёх C и O. У карбонильного C три связывающие области, у концевого четыре. C=O — одна область, две пары.|Откройте структурный/точечный/3D виды и поверните. Посчитайте десять связывающих пар (20 электронов) и две неподелённые пары O (четыре электрона).|Объясните соседей и представления. Правки сбрасывают доказательства; осмотрите после исправления. Сброс позволяет повторить.", "Додайте три C, один O й шість H.|Побудуйте CH₃–CO–CH₃: два C–C, один C=O й шість C–H. Біля карбонільного C два сусіди C й немає H. Біля кожного кінцевого C три H.|Огляньте номери всіх трьох C й O. У карбонільного C три зв’язувальні області, у кінцевого чотири. C=O — одна область, дві пари.|Відкрийте структурний/точковий/3D види й поверніть. Порахуйте десять зв’язувальних пар (20 електронів) і дві неподілені пари O (чотири електрони).|Поясніть сусідів і представлення. Зміни скидають докази; огляньте після виправлення. Скидання дозволяє повторити."],
 "row.bond": ["Carbonyl carbon neighbours", "Karbonüülsüsiniku naabrid", "Соседи карбонильного C", "Сусіди карбонільного C"],
 "option.twoC": ["Two C and no H", "Kaks C, H puudub", "Два C и нет H", "Два C й немає H"],
 "option.CH": ["One C and one H", "Üks C ja üks H", "Один C и один H", "Один C й один H"],
 "option.ten": ["Ten pairs = twenty electrons", "Kümme paari = kakskümmend elektroni", "Десять пар = двадцать электронов", "Десять пар = двадцять електронів"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.propanone."+k]=v[i];for(const l of ["en","et","ru","uk"])for(const k of ["desc","help","finish","start","notReady"])I18N[l]["x.propanone."+k]=I18N[l]["x.propanone.goal"];})();

(()=>{const rows={"scope": ["Neutral C₃H₆O representation with supplied conformer only; no measured geometry, general force/charge/orbital model or ketone reaction simulation.", "Neutraalse C₃H₆O esitus etteantud konformeeriga; mitte mõõdetud geomeetria, üldine jõu-/laengu-/orbitaalimudel ega ketoonireaktsiooni simulatsioon.", "Представление нейтрального C₃H₆O с заданным конформером; не измеренная геометрия, общая модель сил/зарядов/орбиталей или реакций кетонов.", "Представлення нейтрального C₃H₆O із заданим конформером; не виміряна геометрія, загальна модель сил/зарядів/орбіталей чи реакцій кетонів."],
 "dotLegend": ["20 bonding dots and four oxygen lone-pair dots.", "20 sideme-elektroni punkti ja neli hapniku vabade paaride punkti.", "20 точек связывающих электронов и четыре точки неподелённых пар O.", "20 точок зв’язувальних електронів і чотири точки неподілених пар O."],
 "geometry": ["Supplied propanone conformer, not measured angles or lengths.", "Etteantud propanoonikonformeer, mitte mõõdetud nurgad ega pikkused.", "Заданный конформер пропанона, не измеренные углы или длины.", "Заданий конформер пропанону, не виміряні кути чи довжини."],
 "done": ["Propanone connectivity and current proof verified.", "Propanooni sidemed ja praegused tõendid kontrollitud.", "Связность пропанона и текущие доказательства проверены.", "Зв’язність пропанону й поточні докази перевірено."],
 "row.regions": ["Regions at carbonyl and terminal carbons", "Karbonüül- ja otsmiste süsinike piirkonnad", "Области у карбонильного и концевых C", "Області біля карбонільного й кінцевих C"],
 "notReady": ["Build CH₃–CO–CH₃, inspect all three C and O, visit all current views and rotate after the last edit.", "Ehita CH₃–CO–CH₃, uuri kõiki kolme C ja O, ava kõik praegused vaated ja pööra pärast viimast muudatust.", "Постройте CH₃–CO–CH₃, осмотрите все три C и O, откройте текущие виды и поверните после последней правки.", "Побудуйте CH₃–CO–CH₃, огляньте всі три C й O, відкрийте поточні види й поверніть після останньої зміни."]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.propanone."+k]=v[i];})();

(()=>{const rows={
 "title":["Common-ion equilibrium: chloride versus water", "Ühise iooni tasakaal: kloriid ja vesi", "Равновесие с общим ионом: хлорид и вода", "Рівновага зі спільним йоном: хлорид і вода"],
 "goal":["Compare dissolved silver after equal-volume chloride and water additions.", "Võrdle lahustunud hõbedat pärast võrdse mahu kloriidilahuse ja vee lisamist.", "Сравните растворённое серебро после добавления равных объёмов хлорида и воды.", "Порівняйте розчинене срібло після додавання рівних об’ємів хлориду й води."],
 "steps":["Wear goggles and gloves. A and B contain matched 20 mL AgCl equilibrium samples with excess solid. C contains 20 mL 0.001 M NaCl; D contains water.|Predict which final sample will have less dissolved silver. Save before dosing, then record the baseline.|Use the pipette to transfer exactly 5 mL C→A and 5 mL D→B. Keep temperature unchanged; do not remove recipient sample.|Record the final observations. Compare dissolved silver in µmol/L and solid AgCl inventory in mmol. Both recipient volumes must be 25 mL.|Explain the concentration-driven shift in AgCl(s) ⇌ Ag⁺ + Cl⁻ and unchanged model Ksp at fixed temperature. Your prediction may be wrong; use actual observations to answer. Any edit/transfer invalidates current proof. Reset to retry.", "Kanna kaitseprille ja kindaid. A ja B sisaldavad võrdseid 20 mL AgCl tasakaaluproove liigse tahke ainega. C sisaldab 20 mL 0,001 M NaCl, D vett.|Ennusta, kummas lõpp-proovis on vähem lahustunud hõbedat. Salvesta enne lisamist ja registreeri algseis.|Kanna pipetiga täpselt 5 mL C→A ja 5 mL D→B. Hoia temperatuur sama; ära eemalda proovi.|Registreeri lõppseis. Võrdle lahustunud hõbedat µmol/L ja tahke AgCl hulka mmol. Mõlema vastuvõtja maht peab olema 25 mL.|Selgita kontsentratsioonist tingitud nihet AgCl(s) ⇌ Ag⁺ + Cl⁻ ja muutumatut mudeli Ksp-d samal temperatuuril. Ennustus võib olla vale; vasta tegelike vaatluste järgi. Muudatus/ülekanne tühistab tõendi. Lähtesta kordamiseks.", "Наденьте очки и перчатки. A и B содержат одинаковые 20 mL равновесные пробы AgCl с избытком твёрдой фазы. C: 20 mL 0,001 M NaCl; D: вода.|Предскажите, в какой конечной пробе будет меньше растворённого серебра. Сохраните до дозирования, затем запишите исходное состояние.|Пипеткой перенесите ровно 5 mL C→A и 5 mL D→B. Сохраняйте температуру; не удаляйте пробу из приёмника.|Запишите итог. Сравните растворённое серебро в µmol/L и твёрдый AgCl в mmol. Объёмы A/B должны быть 25 mL.|Объясните сдвиг AgCl(s) ⇌ Ag⁺ + Cl⁻ и неизменный модельный Ksp при той же температуре. Прогноз может быть неверным; отвечайте по наблюдениям. Переносы сбрасывают доказательства. Сброс позволяет повторить.", "Надягніть окуляри й рукавички. A й B містять однакові 20 mL рівноважні проби AgCl з надлишком твердої фази. C: 20 mL 0,001 M NaCl; D: вода.|Передбачте, в якій кінцевій пробі буде менше розчиненого срібла. Збережіть до дозування, потім запишіть початковий стан.|Піпеткою перенесіть рівно 5 mL C→A і 5 mL D→B. Зберігайте температуру; не видаляйте пробу з приймача.|Запишіть підсумок. Порівняйте розчинене срібло в µmol/L і твердий AgCl у mmol. Об’єми A/B мають бути 25 mL.|Поясніть зсув AgCl(s) ⇌ Ag⁺ + Cl⁻ й незмінний модельний Ksp за тієї самої температури. Прогноз може бути хибним; відповідайте за спостереженнями. Переноси скидають докази. Скидання дозволяє повторити."],
 "scope":["Virtual prepared AgCl, ideal-concentration equilibrium only. Model concentrations/inventories are not physical measurements or weighed sediment. No complexation, activities, kinetics or equal-ionic-strength claim. Temperature is held fixed; Fe/SCN, temperature and gas-pressure variants remain separate.", "Virtuaalne ettevalmistatud AgCl ja ideaalne kontsentratsioonitasakaal. Mudeli kontsentratsioonid/hulgad pole füüsilised mõõtmised ega kaalutud sade. Ei modelleeri komplekse, aktiivsusi, kineetikat ega võrdset ioontugevust. Temperatuur on püsiv; teised variandid on eraldi.", "Виртуальный AgCl, только идеальная концентрационная модель. Концентрации/количества не физические измерения или взвешенный осадок. Нет комплексообразования, активностей, кинетики или равной ионной силы. Температура постоянна; другие варианты отдельно.", "Віртуальний AgCl, лише ідеальна концентраційна модель. Концентрації/кількості не фізичні вимірювання чи зважений осад. Немає комплексоутворення, активностей, кінетики чи рівної йонної сили. Температура стала; інші варіанти окремо."],
 "prediction":["Which final sample will have less dissolved silver?", "Kummas lõpp-proovis on vähem lahustunud hõbedat?", "В какой конечной пробе меньше растворённого серебра?", "У якій кінцевій пробі менше розчиненого срібла?"],
 "predict.A":["A: chloride addition", "A: kloriidilahuse lisamine", "A: добавление хлорида", "A: додавання хлориду"],
 "predict.B":["B: water addition", "B: vee lisamine", "B: добавление воды", "B: додавання води"],
 "predict.same":["Equal concentrations", "Võrdsed kontsentratsioonid", "Одинаковые концентрации", "Однакові концентрації"],
 "save":["Save original prediction", "Salvesta algne ennustus", "Сохранить исходный прогноз", "Зберегти початковий прогноз"],
 "saved":["Original prediction retained:", "Algne ennustus salvestatud:", "Исходный прогноз сохранён:", "Початковий прогноз збережено:"],
 "baseline":["Record baseline", "Registreeri algseis", "Записать исходное состояние", "Записати початковий стан"],
 "tested":["Record final observations", "Registreeri lõppvaatlused", "Записать итоговые наблюдения", "Записати підсумкові спостереження"],
 "notReady":["Use PPE, save the prediction before dosing and record matched baseline/final samples with 5 mL C→A and 5 mL D→B. Current samples and temperature must still match the record.", "Kasuta kaitsevahendeid, salvesta ennustus enne lisamist ning registreeri alg- ja lõppseis pärast 5 mL C→A ning 5 mL D→B. Praegused proovid ja temperatuur peavad vastama kirjele.", "Используйте защиту, сохраните прогноз до дозирования и запишите исходные/итоговые пробы с 5 mL C→A и 5 mL D→B. Текущие пробы и температура должны совпадать с записью.", "Використовуйте захист, збережіть прогноз до дозування й запишіть початкові/підсумкові проби з 5 mL C→A і 5 mL D→B. Поточні проби й температура мають збігатися із записом."],
 "measurement":["{v}: {volume} mL · dissolved Ag: {ag} µmol/L · solid AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · lahustunud Ag: {ag} µmol/L · tahke AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · растворённое Ag: {ag} µmol/L · твёрдый AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · розчинене Ag: {ag} µmol/L · твердий AgCl: {solid} mmol · {temp} °C"],
 "row.silver":["Lower final dissolved silver", "Väiksem lõplik lahustunud hõbe", "Меньше растворённого серебра в итоге", "Менше розчиненого срібла в підсумку"],
 "row.shift":["Adding chloride shifts net equilibrium toward", "Kloriidi lisamine nihutab tasakaalu suunas", "Добавление хлорида смещает равновесие к", "Додавання хлориду зміщує рівновагу до"],
 "row.constant":["Model Ksp at fixed temperature", "Mudeli Ksp püsival temperatuuril", "Модельный Ksp при постоянной температуре", "Модельний Ksp за сталої температури"],
 "option.A":["A has less dissolved silver than B", "A-s on vähem lahustunud hõbedat kui B-s", "В A меньше растворённого серебра, чем в B", "У A менше розчиненого срібла, ніж у B"],
 "option.B":["B has less dissolved silver than A", "B-s on vähem lahustunud hõbedat kui A-s", "В B меньше растворённого серебра, чем в A", "У B менше розчиненого срібла, ніж у A"],
 "option.solid":["AgCl solid: Cl⁻ is a dissolution product", "Tahke AgCl: Cl⁻ on lahustumise saadus", "Твёрдому AgCl: Cl⁻ — продукт растворения", "Твердого AgCl: Cl⁻ — продукт розчинення"],
 "option.dissolve":["More AgCl dissolves because chloride is added", "Kloriidi lisamisel lahustub rohkem AgCl", "Добавление хлорида растворяет больше AgCl", "Додавання хлориду розчиняє більше AgCl"],
 "option.same":["Unchanged Ksp; composition responds", "Ksp ei muutu; koostis muutub", "Ksp неизменен; состав меняется", "Ksp незмінний; склад змінюється"],
 "option.changed":["Ksp increases with the chloride dose", "Ksp kasvab kloriidiannusega", "Ksp растёт с дозой хлорида", "Ksp зростає з дозою хлориду"],
 "start":["Compare dissolved silver after equal-volume chloride and water additions.", "Võrdle lahustunud hõbedat pärast võrdse mahu kloriidilahuse ja vee lisamist.", "Сравните растворённое серебро после добавления равных объёмов хлорида и воды.", "Порівняйте розчинене срібло після додавання рівних об’ємів хлориду й води."],
 "done":["Equilibrium comparison and current evidence verified.", "Tasakaaluvõrdlus ja praegused tõendid kontrollitud.", "Сравнение равновесий и текущие доказательства проверены.", "Порівняння рівноваг і поточні докази перевірено."]
};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.common."+k]=v[i];})();

(()=>{for(const l of ["en","et","ru","uk"])for(const[k,v]of Object.entries(I18N[l]))if(k.startsWith("x.common."))I18N[l][k.replace("x.common.","x.eqd.")]=v;const rows={"title": ["Dilution: saturated equilibrium versus unsaturated solution", "Lahjendamine: küllastunud tasakaal ja küllastumata lahus", "Разбавление: насыщенное равновесие и ненасыщенный раствор", "Розбавлення: насичена рівновага й ненасичений розчин"],
 "goal": ["Distinguish dissolved concentration from dissolved amount when water is added.", "Erista vee lisamisel lahustunud aine kontsentratsiooni ja ainehulka.", "Различайте концентрацию и количество растворённого вещества при добавлении воды.", "Розрізняйте концентрацію й кількість розчиненої речовини під час додавання води."],
 "steps": ["Wear goggles and gloves. A is a 20 mL saturated AgCl reference with excess solid; B is 20 mL unsaturated AgCl solution (5 µmol/L dissolved Ag). C holds 50 mL water.|Predict what happens to dissolved Ag concentration in A. Save before dosing and record baseline.|Transfer 20 mL C→A and 20 mL C→B with the pipette: two 10 mL portions each. Keep temperature fixed; do not remove recipient sample.|Record final values. Both recipients must be 40 mL and C 10 mL. Compare concentration in µmol/L, dissolved amount in mmol and remaining solid.|Explain why A keeps the saturated concentration while more solid dissolves; B halves concentration while its dissolved amount is conserved. Ksp is unchanged in this fixed-temperature ideal model. Editing/transfer invalidates current proof. Reset to retry.", "Kanna kaitseprille ja kindaid. A on 20 mL küllastunud AgCl mudel liigse tahke ainega; B on 20 mL küllastumata AgCl lahus (lahustunud Ag 5 µmol/L). C sisaldab 50 mL vett.|Ennusta lahustunud Ag kontsentratsiooni muutust A-s. Salvesta enne lisamist ja registreeri algseis.|Kanna pipetiga 20 mL C→A ja 20 mL C→B, kummassegi kaks 10 mL portsjonit. Hoia temperatuur sama; ära eemalda proovi.|Registreeri lõppseis. Vastuvõtjad peavad olema 40 mL ja C 10 mL. Võrdle kontsentratsiooni µmol/L, lahustunud ainehulka mmol ja tahket jääki.|Selgita, miks A küllastuskontsentratsioon püsib, kuigi tahket ainet lahustub juurde; B kontsentratsioon pooldub, kuid lahustunud ainehulk säilib. Mudeli Ksp ei muutu samal temperatuuril. Ülekanne tühistab tõendi. Lähtesta kordamiseks.", "Наденьте очки и перчатки. A: 20 mL насыщенной модели AgCl с избытком твёрдой фазы; B: 20 mL ненасыщенного AgCl (растворённое Ag 5 µmol/L). C: 50 mL воды.|Предскажите изменение концентрации растворённого Ag в A. Сохраните до дозирования и запишите исходное состояние.|Пипеткой перенесите 20 mL C→A и 20 mL C→B: по две порции 10 mL. Сохраняйте температуру; не удаляйте пробу.|Запишите итог. Приёмники должны содержать по 40 mL, C — 10 mL. Сравните концентрацию µmol/L, растворённое количество mmol и остаток твёрдой фазы.|Объясните: в A концентрация насыщения сохраняется, но растворяется больше твёрдого вещества; в B концентрация падает вдвое при сохранении растворённого количества. Ksp неизменен при той же температуре. Переносы сбрасывают доказательства. Сброс позволяет повторить.", "Надягніть окуляри й рукавички. A: 20 mL насиченої моделі AgCl з надлишком твердої фази; B: 20 mL ненасиченого AgCl (розчинене Ag 5 µmol/L). C: 50 mL води.|Передбачте зміну концентрації розчиненого Ag в A. Збережіть до дозування й запишіть початковий стан.|Піпеткою перенесіть 20 mL C→A і 20 mL C→B: по дві порції 10 mL. Зберігайте температуру; не видаляйте пробу.|Запишіть підсумок. Приймачі мають містити по 40 mL, C — 10 mL. Порівняйте концентрацію µmol/L, розчинену кількість mmol і залишок твердої фази.|Поясніть: у A концентрація насичення зберігається, але розчиняється більше твердої речовини; у B концентрація падає вдвічі зі збереженням розчиненої кількості. Ksp незмінний за тієї самої температури. Переноси скидають докази. Скидання дозволяє повторити."],
 "prediction": ["What happens to dissolved Ag concentration in A?", "Mis juhtub lahustunud Ag kontsentratsiooniga A-s?", "Как изменится концентрация растворённого Ag в A?", "Як зміниться концентрація розчиненого Ag в A?"],
 "predict.same": ["Stays the same", "Jääb samaks", "Не изменится", "Не зміниться"],
 "predict.half": ["Halves", "Pooldub", "Уменьшится вдвое", "Зменшиться вдвічі"],
 "predict.double": ["Doubles", "Kahekordistub", "Удвоится", "Подвоїться"],
 "measurement": ["{v}: {volume} mL · dissolved Ag: {ag} µmol/L / {amount} mmol · solid AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · lahustunud Ag: {ag} µmol/L / {amount} mmol · tahke AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · растворённое Ag: {ag} µmol/L / {amount} mmol · твёрдый AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · розчинене Ag: {ag} µmol/L / {amount} mmol · твердий AgCl: {solid} mmol · {temp} °C"],
 "notReady": ["Use PPE, save a prediction before dosing and record baseline/final after 20 mL water reaches each recipient. Current composition, volumes and temperature must still match.", "Kasuta kaitsevahendeid, salvesta ennustus enne lisamist ning registreeri alg- ja lõppseis pärast 20 mL vee lisamist kummassegi proovi. Praegune koostis, mahud ja temperatuur peavad vastama kirjele.", "Используйте защиту, сохраните прогноз до дозирования и запишите исходные/итоговые пробы после добавления по 20 mL воды. Текущие состав, объёмы и температура должны совпадать с записью.", "Використовуйте захист, збережіть прогноз до дозування й запишіть початкові/підсумкові проби після додавання по 20 mL води. Поточні склад, об’єми й температура мають збігатися із записом."],
 "row.A": ["Final dissolved Ag concentration in A", "Lahustunud Ag lõppkontsentratsioon A-s", "Конечная концентрация растворённого Ag в A", "Кінцева концентрація розчиненого Ag в A"],
 "row.B": ["Final dissolved Ag concentration in B", "Lahustunud Ag lõppkontsentratsioon B-s", "Конечная концентрация растворённого Ag в B", "Кінцева концентрація розчиненого Ag в B"],
 "row.amount": ["Dissolved Ag amount in A", "Lahustunud Ag ainehulk A-s", "Количество растворённого Ag в A", "Кількість розчиненого Ag в A"],
 "row.constant": ["Model Ksp at fixed temperature", "Mudeli Ksp püsival temperatuuril", "Модельный Ksp при постоянной температуре", "Модельний Ksp за сталої температури"],
 "option.same": ["Unchanged", "Ei muutu", "Не изменяется", "Не змінюється"],
 "option.half": ["Halves", "Pooldub", "Уменьшается вдвое", "Зменшується вдвічі"],
 "option.double": ["Doubles as more solid dissolves", "Kahekordistub, sest tahket ainet lahustub juurde", "Удваивается при растворении твёрдой фазы", "Подвоюється під час розчинення твердої фази"],
 "option.changed": ["Ksp changes when water is added", "Ksp muutub vee lisamisel", "Ksp меняется при добавлении воды", "Ksp змінюється під час додавання води"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.eqd."+k]=v[i];for(const l of ["en","et","ru","uk"])for(const k of ["start","done"])I18N[l]["x.eqd."+k]=I18N[l]["x.eqd.goal"];})();

(()=>{const v=["Dissolved silver concentration","Lahustunud hõbeda kontsentratsioon","Концентрация растворённого серебра","Концентрація розчиненого срібла"];for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.commonReport.silverMicroM"]=v[i];})();

(()=>{const rows={"done": ["Dilution comparison and current evidence verified.", "Lahjendusvõrdlus ja praegused tõendid kontrollitud.", "Сравнение разбавления и текущие доказательства проверены.", "Порівняння розбавлення й поточні докази перевірено."],
 "measurement": ["{v}: {volume} mL · Ag concentration: {ag} µmol/L · dissolved Ag amount: {amount} mmol · solid AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · Ag kontsentratsioon: {ag} µmol/L · lahustunud Ag ainehulk: {amount} mmol · tahke AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · концентрация Ag: {ag} µmol/L · количество растворённого Ag: {amount} mmol · твёрдый AgCl: {solid} mmol · {temp} °C", "{v}: {volume} mL · концентрація Ag: {ag} µmol/L · кількість розчиненого Ag: {amount} mmol · твердий AgCl: {solid} mmol · {temp} °C"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.eqd."+k]=v[i];})();

(()=>{for(const l of ["en","et","ru","uk"])for(const[k,v]of Object.entries(I18N[l]))if(k.startsWith("x.eqd."))I18N[l][k.replace("x.eqd.","x.reservoir.")]=v;const rows={"title": ["When the solid runs out: dilution beyond saturation", "Kui tahke aine lõpeb: lahjendamine alla küllastuse", "Когда твёрдая фаза заканчивается: разбавление ниже насыщения", "Коли тверда фаза закінчується: розбавлення нижче насичення"], "goal": ["Find when a finite solid reservoir stops maintaining the saturated concentration.", "Leia hetk, mil piiratud tahke aine varu ei hoia enam küllastuskontsentratsiooni.", "Найдите момент, когда ограниченный запас твёрдой фазы перестаёт поддерживать концентрацию насыщения.", "Знайдіть момент, коли обмежений запас твердої фази перестає підтримувати концентрацію насичення."], "steps": ["Wear goggles and gloves. A and B start at 20 mL with saturated AgCl. A contains only 0.0004 mmol total Ag/Cl, including a small solid reservoir; B contains 0.2 mmol with excess solid. C holds 50 mL water. Keep temperature fixed.|Predict whether A’s final dissolved Ag concentration is lower, unchanged or higher than its baseline. Save before dosing, then record baseline.|Transfer 5 mL C→A and 5 mL C→B. Record the first stage at 25 mL each; C must retain 40 mL. Compare remaining solid and Q/Ksp.|Add another 15 mL C→A and 15 mL C→B, using 10 + 5 mL portions each. Record final at 40 mL each, C 10 mL. Do not remove recipient sample.|Compare all stages. While solid remains, dissolution maintains the saturated concentration. After A’s solid is exhausted, all its AgCl is dissolved and further dilution lowers concentration; Q is below Ksp. B still has solid and Q=Ksp. Ksp itself stays fixed.|Answer from current evidence, not your original prediction. The tiny solid inventory and concentrations are model values, not physically weighed sediment. Transfers invalidate current proof; reset to retry.", "Kanna kaitseprille ja kindaid. A ja B sisaldavad algul 20 mL küllastunud AgCl proovi. A Ag/Cl koguhulk on vaid 0,0004 mmol koos väikese tahke varuga, B-l 0,2 mmol ja liig tahket ainet. C sisaldab 50 mL vett. Hoia temperatuur sama.|Ennusta, kas A lõplik lahustunud Ag kontsentratsioon väheneb, püsib või suureneb võrreldes algsega. Salvesta enne lisamist ja registreeri algseis.|Kanna 5 mL C→A ja 5 mL C→B. Registreeri esimene aste, kui mõlemas on 25 mL ja C-s 40 mL. Võrdle tahket jääki ning Q/Ksp.|Lisa veel 15 mL C→A ja 15 mL C→B, kummassegi 10 + 5 mL. Registreeri lõppseis: vastuvõtjad 40 mL, C 10 mL. Ära eemalda proovi.|Võrdle kõiki astmeid. Kuni tahket ainet jätkub, hoiab lahustumine küllastuskontsentratsiooni. Kui A tahke varu lõpeb, on kogu AgCl lahustunud ja edasine lahjendamine vähendab kontsentratsiooni; Q on alla Ksp. B-s on veel tahket ainet ning Q=Ksp. Ksp ise ei muutu.|Vasta praeguste tõendite, mitte algse ennustuse järgi. Väike tahke varu ja kontsentratsioonid on mudeli väärtused, mitte kaalutud sade. Ülekanded tühistavad tõendi; lähtesta kordamiseks.", "Наденьте очки и перчатки. A и B исходно содержат по 20 mL насыщенной модели AgCl. В A всего 0,0004 mmol Ag/Cl, включая небольшой запас твёрдой фазы; в B 0,2 mmol с избытком твёрдой фазы. C содержит 50 mL воды. Температура постоянна.|Предскажите конечную концентрацию растворённого Ag в A относительно исходной: ниже, прежняя или выше. Сохраните до дозирования, запишите исходное состояние.|Перенесите 5 mL C→A и 5 mL C→B. Запишите первую стадию при 25 mL в каждой пробе; в C остаётся 40 mL. Сравните твёрдый остаток и Q/Ksp.|Добавьте ещё по 15 mL C→A и C→B, порциями 10 + 5 mL. Запишите итог при 40 mL в каждой пробе, C 10 mL. Не отбирайте пробу из приёмников.|Сравните стадии. Пока есть твёрдая фаза, растворение поддерживает концентрацию насыщения. После её исчерпания в A весь AgCl растворён и дальнейшее разбавление снижает концентрацию; Q ниже Ksp. В B твёрдая фаза остаётся и Q=Ksp. Сам Ksp неизменен.|Отвечайте по текущим данным, а не исходному прогнозу. Малый твёрдый остаток и концентрации — значения модели, не взвешенный осадок. Переносы сбрасывают доказательства; сброс позволяет повторить.", "Надягніть окуляри й рукавички. A й B спочатку містять по 20 mL насиченої моделі AgCl. У A лише 0,0004 mmol Ag/Cl, включно з малим запасом твердої фази; у B 0,2 mmol з надлишком твердої фази. C містить 50 mL води. Температура стала.|Передбачте кінцеву концентрацію розчиненого Ag в A відносно початкової: нижча, стала чи вища. Збережіть до дозування й запишіть початковий стан.|Перенесіть 5 mL C→A і 5 mL C→B. Запишіть першу стадію за 25 mL у кожній пробі; у C лишається 40 mL. Порівняйте твердий залишок і Q/Ksp.|Додайте ще по 15 mL C→A і C→B, порціями 10 + 5 mL. Запишіть підсумок за 40 mL у кожній пробі, C 10 mL. Не відбирайте пробу з приймачів.|Порівняйте стадії. Поки є тверда фаза, розчинення підтримує концентрацію насичення. Після її вичерпання в A весь AgCl розчинений і подальше розбавлення знижує концентрацію; Q нижче Ksp. У B тверда фаза лишається й Q=Ksp. Сам Ksp незмінний.|Відповідайте за поточними даними, а не початковим прогнозом. Малий твердий залишок і концентрації — значення моделі, не зважений осад. Переноси скидають докази; скидання дозволяє повторити."], "prediction": ["Final dissolved Ag concentration in A compared with baseline?", "A lõplik lahustunud Ag kontsentratsioon võrreldes algsega?", "Конечная концентрация растворённого Ag в A относительно исходной?", "Кінцева концентрація розчиненого Ag в A відносно початкової?"], "predict.lower": ["Lower", "Väiksem", "Ниже", "Нижча"], "predict.higher": ["Higher", "Suurem", "Выше", "Вища"], "first": ["Record first dilution (25 mL each)", "Registreeri esimene lahjendus (25 mL)", "Записать первое разбавление (по 25 mL)", "Записати перше розбавлення (по 25 mL)"], "row.A": ["Final Ag concentration in A versus baseline", "A lõplik Ag kontsentratsioon võrreldes algsega", "Конечная концентрация Ag в A относительно исходной", "Кінцева концентрація Ag в A відносно початкової"], "row.B": ["Final Ag concentration in B versus baseline", "B lõplik Ag kontsentratsioon võrreldes algsega", "Конечная концентрация Ag в B относительно исходной", "Кінцева концентрація Ag в B відносно початкової"], "row.solid": ["Why does A stop buffering concentration?", "Miks A ei hoia enam kontsentratsiooni?", "Почему A перестаёт поддерживать концентрацию?", "Чому A перестає підтримувати концентрацію?"], "row.quotient": ["Final concentration product Q in A", "A lõplik kontsentratsioonikorrutis Q", "Конечное произведение концентраций Q в A", "Кінцевий добуток концентрацій Q в A"], "option.lower": ["Lower than baseline", "Algseisust väiksem", "Ниже исходной", "Нижча за початкову"], "option.exhausted": ["All AgCl solid in A has dissolved", "Kogu A tahke AgCl on lahustunud", "Весь твёрдый AgCl в A растворился", "Увесь твердий AgCl у A розчинився"], "option.remaining": ["A still has solid that can dissolve", "A-s on veel lahustuvat tahket ainet", "В A ещё есть растворимая твёрдая фаза", "У A ще є тверда фаза для розчинення"], "option.below": ["Q < Ksp: unsaturated without solid", "Q < Ksp: küllastumata, tahke aineta", "Q < Ksp: ненасыщенный раствор без твёрдой фазы", "Q < Ksp: ненасичений розчин без твердої фази"], "option.equal": ["Q = Ksp: solid still buffers A", "Q = Ksp: tahke aine hoiab A kontsentratsiooni", "Q = Ksp: твёрдая фаза ещё поддерживает A", "Q = Ksp: тверда фаза ще підтримує A"], "notReady": ["Use PPE, save prediction before dosing and record baseline, first (5 mL water each), then final (20 mL total water each). Preserve all samples and fixed temperature; stale proof requires reset.", "Kasuta kaitsevahendeid, salvesta ennustus enne lisamist ning algseis, esimene aste (5 mL vett kummassegi) ja lõppseis (kokku 20 mL vett kummassegi). Säilita proovid ja temperatuur; aegunud tõend nõuab lähtestamist.", "Используйте защиту, сохраните прогноз до дозирования и запишите исходную, первую (по 5 mL воды) и конечную стадии (всего по 20 mL воды). Сохраняйте пробы и температуру; устаревшие доказательства требуют сброса.", "Використовуйте захист, збережіть прогноз до дозування й запишіть початкову, першу (по 5 mL води) та кінцеву стадії (загалом по 20 mL води). Зберігайте проби й температуру; застарілі докази потребують скидання."], "measurement": ["{v}: {volume} mL · Ag concentration: {ag} µmol/L · dissolved Ag amount: {amount} mmol · solid AgCl: {solid} mmol · Q/Ksp: {q} · {temp} °C", "{v}: {volume} mL · Ag kontsentratsioon: {ag} µmol/L · lahustunud Ag ainehulk: {amount} mmol · tahke AgCl: {solid} mmol · Q/Ksp: {q} · {temp} °C", "{v}: {volume} mL · концентрация Ag: {ag} µmol/L · количество растворённого Ag: {amount} mmol · твёрдый AgCl: {solid} mmol · Q/Ksp: {q} · {temp} °C", "{v}: {volume} mL · концентрація Ag: {ag} µmol/L · кількість розчиненого Ag: {amount} mmol · твердий AgCl: {solid} mmol · Q/Ksp: {q} · {temp} °C"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.reservoir."+k]=v[i];for(const l of ["en","et","ru","uk"])I18N[l]["x.reservoir.start"]=I18N[l]["x.reservoir.goal"];})();

(()=>{for(const l of ["en","et","ru","uk"])for(const[k,v]of Object.entries(I18N[l]))if(k.startsWith("x.propanone."))I18N[l][k.replace("x.propanone.","x.propanal.")]=v;const rows={"title": ["Build propanal, locate the terminal carbonyl", "Ehita propanaal ja leia ahela lõpus olev karbonüül", "Соберите пропаналь и найдите концевую карбонильную группу", "Побудуйте пропаналь і знайдіть кінцеву карбонільну групу"], "goal": ["Build CH₃–CH₂–CH=O and inspect the carbonyl carbon bonded to one C and one H.", "Ehita CH₃–CH₂–CH=O ja uuri karbonüülsüsinikku, mis seostub ühe C ja ühe H-ga.", "Соберите CH₃–CH₂–CH=O и исследуйте карбонильный C с одним C и одним H.", "Побудуйте CH₃–CH₂–CH=O і дослідіть карбонільний C з одним C та одним H."], "steps": ["Add three C, one O and six explicit H.|Build CH₃–CH₂–CH=O: two C–C, one C=O and six C–H bonds. Carbonyl C is at the chain end, with one C and one H neighbour. Compare propanone: its carbonyl C has two C and no H, despite the same C₃H₆O formula.|Inspect all three actual carbon IDs and O. Methyl C has three H/four regions; middle CH₂ has two H/four regions; terminal carbonyl CH has one H/three regions. C=O counts as one region and two bonding pairs.|Visit structural, electron-dot and supplied 3D views, then rotate. Count ten bonding pairs (20 electrons) and two O lone pairs (four electrons).|Explain terminal carbonyl neighbours and how connectivity distinguishes propanal from propanone. Original atom IDs matter; edits clear current inspections/views/rotation. Inspect again after repairs. Reset to retry.", "Lisa kolm C, üks O ja kuus H aatomit.|Ehita CH₃–CH₂–CH=O: kaks C–C, üks C=O ja kuus C–H sidet. Karbonüül-C on ahela lõpus ühe C ja ühe H naabriga. Võrdle propanooniga: selle karbonüül-C-l on kaks C ja pole H, kuigi valem C₃H₆O on sama.|Uuri kõiki kolme tegelikku C tunnust ja O-d. Metüül-C-l on kolm H/neli piirkonda, keskmisel CH₂-l kaks H/neli piirkonda, lõpu karbonüül-CH-l üks H/kolm piirkonda. C=O annab ühe piirkonna ja kaks sidepaari.|Vaata struktuuri-, elektronpunkt- ja etteantud 3D-kujutist ning pööra. Loe kümme sidepaari (20 elektroni) ja kaks O vaba paari (neli elektroni).|Põhjenda lõpu karbonüüli naabreid ning propanaali ja propanooni erinevat ühendust. Muudatused tühistavad praegused vaatlused, vaated ja pööramise. Pärast parandust uuri uuesti; lähtesta kordamiseks.", "Добавьте три C, один O и шесть явных H.|Соберите CH₃–CH₂–CH=O: две C–C, одну C=O и шесть C–H связей. Карбонильный C на конце цепи имеет одного соседа C и одного H. У пропанона этот C связан с двумя C без H при той же формуле C₃H₆O.|Исследуйте все три фактических ID углерода и O. У метильного C три H/четыре области; у среднего CH₂ два H/четыре области; у концевого карбонильного CH один H/три области. C=O — одна область и две связывающие пары.|Посетите структурный, электронно-точечный и заданный 3D виды, поверните модель. Сосчитайте десять связывающих пар (20 электронов) и две неподелённые пары O (четыре электрона).|Объясните соседей концевого карбонильного C и различие связности пропаналя и пропанона. Изменения сбрасывают текущие исследования, виды и поворот. После исправления исследуйте заново; сброс позволяет повторить.", "Додайте три C, один O та шість явних H.|Побудуйте CH₃–CH₂–CH=O: два C–C, один C=O і шість C–H зв’язків. Карбонільний C на кінці ланцюга має одного сусіда C й одного H. У пропанону цей C зв’язаний із двома C без H за тієї самої формули C₃H₆O.|Дослідіть усі три фактичні ID вуглецю й O. У метильного C три H/чотири області; у середнього CH₂ два H/чотири області; у кінцевого карбонільного CH один H/три області. C=O — одна область і дві зв’язувальні пари.|Відвідайте структурний, електронно-точковий і заданий 3D види, оберніть модель. Порахуйте десять зв’язувальних пар (20 електронів) і дві неподілені пари O (чотири електрони).|Поясніть сусідів кінцевого карбонільного C і різну зв’язність пропаналю та пропанону. Зміни скидають поточні дослідження, види й обертання. Після виправлень дослідіть знову; скидання дозволяє повторити."], "scope": ["Neutral C₃H₆O propanal representation with supplied conformer only; no measured geometry, general force/charge/orbital model or aldehyde reaction simulation.", "Neutraalse C₃H₆O propanaali kujutis etteantud konformeriga; ei mõõda geomeetriat ega modelleeri üldisi jõude, laenguid, orbitaale või aldehüüdide reaktsioone.", "Только нейтральная модель C₃H₆O пропаналя с заданным конформером; без измеренной геометрии, общего расчёта сил/зарядов/орбиталей и реакций альдегидов.", "Лише нейтральна модель C₃H₆O пропаналю із заданим конформером; без виміряної геометрії, загального розрахунку сил/зарядів/орбіталей і реакцій альдегідів."], "done": ["Propanal terminal carbonyl and current proof verified.", "Propanaali lõpu karbonüül ja praegused tõendid kontrollitud.", "Концевой карбонил пропаналя и текущие доказательства проверены.", "Кінцевий карбоніл пропаналю й поточні докази перевірено."], "geometry": ["Supplied propanal conformer, not measured angles or lengths.", "Etteantud propanaali konformer, mitte mõõdetud nurgad või pikkused.", "Заданный конформер пропаналя, не измеренные углы или длины.", "Заданий конформер пропаналю, не виміряні кути чи довжини."], "notReady": ["Build CH₃–CH₂–CH=O, inspect all three C and O, visit all current views and rotate after the last edit.", "Ehita CH₃–CH₂–CH=O, uuri kõiki kolme C ja O-d, vaata kõiki praeguseid vaateid ning pööra pärast viimast muudatust.", "Соберите CH₃–CH₂–CH=O, исследуйте все три C и O, посетите текущие виды и поверните после последнего изменения.", "Побудуйте CH₃–CH₂–CH=O, дослідіть усі три C й O, відвідайте поточні види й оберніть після останньої зміни."], "row.regions": ["Regions at methyl, middle CH₂ and carbonyl C", "Piirkonnad metüül-, keskmisel CH₂- ja karbonüül-C-l", "Области у метильного, среднего CH₂ и карбонильного C", "Області в метильного, середнього CH₂ й карбонільного C"], "option.mixed": ["Methyl/middle C: four; carbonyl C: three", "Metüül- ja keskmine C: neli; karbonüül-C: kolm", "Метильный/средний C: четыре; карбонильный C: три", "Метильний/середній C: чотири; карбонільний C: три"], "option.same": ["All three carbon sites have four regions", "Kõigil kolmel C-l on neli piirkonda", "У всех трёх C четыре области", "В усіх трьох C чотири області"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.propanal."+k]=v[i];for(const l of ["en","et","ru","uk"])for(const k of ["start","help","finish","desc"])I18N[l]["x.propanal."+k]=I18N[l]["x.propanal.goal"];})();

(()=>{const rows={"stagedAdditions": ["Staged water additions", "Vee lisamise astmed", "Добавления воды по стадиям", "Додавання води за стадіями"], "stagedDonorLoss": ["Staged donor decrease", "Doonori vähenemine astmeti", "Убыль донора по стадиям", "Зменшення донора за стадіями"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.reservoirReport."+k]=v[i];})();

(()=>{for(const l of ["en","et","ru","uk"])for(const[k,v]of Object.entries(I18N[l]))if(k.startsWith("x.propanal."))I18N[l][k.replace("x.propanal.","x.methanoic.")]=v;const rows={"title": ["Build methanoic acid, compare its two oxygen sites", "Ehita metaanhape ja võrdle selle kahte hapnikukohta", "Соберите метановую кислоту и сравните два атома кислорода", "Побудуйте метанову кислоту й порівняйте два атоми кисню"], "goal": ["Build H–C(=O)–O–H and independently inspect carbonyl and hydroxyl oxygen.", "Ehita H–C(=O)–O–H ning uuri eraldi karbonüül- ja hüdroksüülhapnikku.", "Соберите H–C(=O)–O–H и отдельно исследуйте карбонильный и гидроксильный O.", "Побудуйте H–C(=O)–O–H й окремо дослідіть карбонільний і гідроксильний O."], "steps": ["Add one C, two O and two explicit H atoms.|Build H–C(=O)–O–H: one C=O double bond and C–O, C–H, O–H single bonds. Keep every atom neutral; this activity represents one methanoic acid molecule, not dissociation in water.|Inspect the actual C ID and both O IDs independently. Carbon has three bonded regions. Carbonyl O has one C neighbour/one bonded region; hydroxyl O has C and H neighbours/two regions. Each O has two lone pairs.|Visit structural, electron-dot and supplied 3D views, then rotate. Count five bonding pairs (10 electrons) and four oxygen lone pairs (eight electrons total). The double bond contributes two pairs but one bonded region.|Explain the different oxygen neighbours and representations from the current graph. Same element does not imply identical neighbours. Edits clear both O inspections, C inspection, views and rotation; inspect again after repair. Reset to retry.", "Lisa üks C, kaks O ja kaks H aatomit.|Ehita H–C(=O)–O–H: üks C=O kaksikside ning C–O, C–H ja O–H üksiksidemed. Kõik aatomid on neutraalsed; kujutatakse üht metaanhappe molekuli, mitte dissotsiatsiooni vees.|Uuri tegelikku C tunnust ja mõlemat O tunnust eraldi. Süsinikul on kolm sidepiirkonda. Karbonüül-O-l on üks C naaber/üks piirkond; hüdroksüül-O-l C ja H naabrid/kaks piirkonda. Kummalgi O-l on kaks vaba elektronipaari.|Vaata struktuuri-, elektronpunkt- ja etteantud 3D-kujutist ning pööra. Loe viis sidepaari (10 elektroni) ja neli hapniku vaba paari (kokku kaheksa elektroni). Kaksikside annab kaks paari, kuid ühe sidepiirkonna.|Põhjenda erinevaid hapnikunaabreid ja kujutisi praeguse graafi järgi. Sama element ei tähenda samu naabreid. Muudatused tühistavad mõlema O ja C vaatlused, vaated ning pööramise. Pärast parandust uuri uuesti; lähtesta kordamiseks.", "Добавьте один C, два O и два явных H.|Соберите H–C(=O)–O–H: одну двойную C=O и одинарные C–O, C–H, O–H. Все атомы нейтральны: это отдельная молекула метановой кислоты, не диссоциация в воде.|Отдельно исследуйте фактический ID C и оба ID O. У C три области связи. Карбонильный O имеет одного соседа C/одну область, гидроксильный O — C и H/две области. У каждого O две неподелённые пары.|Посетите структурный, электронно-точечный и заданный 3D виды, поверните модель. Сосчитайте пять связывающих пар (10 электронов) и четыре неподелённые пары O (всего восемь электронов). Двойная связь — две пары, но одна область.|Объясните разных соседей O и представления по текущему графу. Один элемент не означает одинаковых соседей. Изменения сбрасывают исследования обоих O и C, виды и поворот. После исправления исследуйте заново; сброс позволяет повторить.", "Додайте один C, два O й два явні H.|Побудуйте H–C(=O)–O–H: один подвійний C=O та одинарні C–O, C–H, O–H. Усі атоми нейтральні: це окрема молекула метанової кислоти, не дисоціація у воді.|Окремо дослідіть фактичний ID C та обидва ID O. У C три області зв’язку. Карбонільний O має одного сусіда C/одну область, гідроксильний O — C і H/дві області. У кожного O дві неподілені пари.|Відвідайте структурний, електронно-точковий і заданий 3D види, оберніть модель. Порахуйте п’ять зв’язувальних пар (10 електронів) і чотири неподілені пари O (загалом вісім електронів). Подвійний зв’язок — дві пари, але одна область.|Поясніть різних сусідів O та представлення за поточним графом. Один елемент не означає однакових сусідів. Зміни скидають дослідження обох O й C, види та обертання. Після виправлення дослідіть знову; скидання дозволяє повторити."], "scope": ["Neutral H–C(=O)–O–H representation with supplied conformer only; no measured geometry, general force/charge/orbital model, dissociation, acidity calculation or acid reaction simulation.", "Neutraalse H–C(=O)–O–H kujutis etteantud konformeriga; ei mõõda geomeetriat ega modelleeri üldisi jõude/laenguid/orbitaale, dissotsiatsiooni, happelisust või reaktsioone.", "Только нейтральная модель H–C(=O)–O–H с заданным конформером; без измеренной геометрии, общего расчёта сил/зарядов/орбиталей, диссоциации, кислотности и реакций.", "Лише нейтральна модель H–C(=O)–O–H із заданим конформером; без виміряної геометрії, загального розрахунку сил/зарядів/орбіталей, дисоціації, кислотності й реакцій."], "done": ["Both oxygen sites and current molecular evidence verified.", "Mõlemad hapnikukohad ja praegused molekulitõendid kontrollitud.", "Оба атома кислорода и текущие доказательства проверены.", "Обидва атоми кисню й поточні докази перевірено."], "geometry": ["Supplied methanoic acid conformer, not measured angles or lengths.", "Etteantud metaanhappe konformer, mitte mõõdetud nurgad või pikkused.", "Заданный конформер метановой кислоты, не измеренные углы или длины.", "Заданий конформер метанової кислоти, не виміряні кути чи довжини."], "notReady": ["Build H–C(=O)–O–H, inspect C and BOTH O IDs, visit all current views and rotate after the last edit.", "Ehita H–C(=O)–O–H, uuri C-d ja MÕLEMAT O tunnust, vaata kõiki praeguseid vaateid ning pööra pärast viimast muudatust.", "Соберите H–C(=O)–O–H, исследуйте C и ОБА ID O, посетите текущие виды и поверните после последнего изменения.", "Побудуйте H–C(=O)–O–H, дослідіть C й ОБИДВА ID O, відвідайте поточні види й оберніть після останньої зміни."], "carbonyl": ["Carbonyl oxygen", "Karbonüülhapnik", "Карбонильный кислород", "Карбонільний кисень"], "hydroxyl": ["Hydroxyl oxygen", "Hüdroksüülhapnik", "Гидроксильный кислород", "Гідроксильний кисень"], "dotLegend": ["10 bonding dots and eight oxygen lone-pair dots (four per O).", "10 sideme-elektroni punkti ja kaheksa O vaba elektroni punkti (neli kummalgi O-l).", "10 связывающих точек и восемь точек неподелённых электронов O (по четыре на O).", "10 зв’язувальних точок і вісім точок неподілених електронів O (по чотири на O)."], "row.sites": ["What distinguishes the two oxygen sites?", "Mis eristab kahte hapnikukohta?", "Чем различаются два атома кислорода?", "Чим відрізняються два атоми кисню?"], "row.regions": ["Bonding regions at carbon", "Sidepiirkonnad süsinikul", "Области связи у углерода", "Області зв’язку у вуглецю"], "row.lone": ["Total oxygen lone pairs (both O combined)", "Hapniku vabad paarid kokku (mõlemad O-d)", "Всего неподелённых пар кислорода (оба O)", "Усього неподілених пар кисню (обидва O)"], "option.different": ["Carbonyl O: C only; hydroxyl O: C and H", "Karbonüül-O: ainult C; hüdroksüül-O: C ja H", "Карбонильный O: только C; гидроксильный O: C и H", "Карбонільний O: лише C; гідроксильний O: C й H"], "option.same": ["Both O atoms have the same neighbours", "Mõlemal O-l on samad naabrid", "У обоих O одинаковые соседи", "В обох O однакові сусіди"], "option.five": ["Five", "Viis", "Пять", "П’ять"], "option.four": ["Four", "Neli", "Четыре", "Чотири"], "option.three": ["Three", "Kolm", "Три", "Три"], "option.two": ["Two", "Kaks", "Две", "Дві"], "option.connectivity": ["Structural/dot views show different C–O/C=O/O–H bonds; CH₂O₂ gives only counts.", "Struktuuri- ja punktkujutised näitavad erinevaid C–O/C=O/O–H sidemeid; CH₂O₂ annab vaid arvud.", "Структурный/точечный виды показывают разные C–O/C=O/O–H связи; CH₂O₂ даёт лишь числа атомов.", "Структурний/точковий види показують різні C–O/C=O/O–H зв’язки; CH₂O₂ дає лише кількості атомів."], "option.formula": ["CH₂O₂ alone identifies which oxygen carries H", "Ainult CH₂O₂ näitab, milline O kannab H-d", "Одна формула CH₂O₂ показывает, к какому O присоединён H", "Лише формула CH₂O₂ показує, до якого O приєднаний H"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.methanoic."+k]=v[i];for(const l of ["en","et","ru","uk"])for(const k of ["start","help","finish","desc"])I18N[l]["x.methanoic."+k]=I18N[l]["x.methanoic.goal"];})();

(()=>{for(const l of ["en","et","ru","uk"])for(const[k,v]of Object.entries(I18N[l]))if(k.startsWith("x.methanoic."))I18N[l][k.replace("x.methanoic.","x.ethanoic.")]=v;const rows={"title": ["Build ethanoic acid, compare methyl and carboxyl sites", "Ehita etaanhape ja võrdle metüül- ning karboksüülkohti", "Соберите этановую кислоту и сравните метильный и карбоксильный центры", "Побудуйте етанову кислоту й порівняйте метильний та карбоксильний центри"], "goal": ["Build CH₃–C(=O)–O–H and compare both carbon sites and both oxygen sites.", "Ehita CH₃–C(=O)–O–H ning võrdle mõlemat süsiniku- ja hapnikukohta.", "Соберите CH₃–C(=O)–O–H и сравните оба C и оба O.", "Побудуйте CH₃–C(=O)–O–H й порівняйте обидва C та обидва O."], "steps": ["Add two C, two O and four explicit H atoms.|Build CH₃–C(=O)–O–H: one C–C, one C=O and C–O/O–H plus three methyl C–H single bonds. Keep atoms neutral. The hydroxyl O carries H; the carbonyl C has one C neighbour and no H. Same-formula methyl methanoate has different connectivity and is not this reference.|Inspect BOTH actual carbon IDs: methyl C has three H/four bonded regions; carboxyl C has no H/three regions. Inspect BOTH O IDs independently: carbonyl O has C only/one region; hydroxyl O has C and H/two regions. Each O has two lone pairs.|Visit structural, electron-dot and supplied 3D views, then rotate. Count eight bonding pairs (16 electrons) and four O lone pairs (eight electrons total). A double bond contributes two pairs but one bonded region.|Explain carbon and oxygen neighbours from current evidence, not formula alone. Editing clears both C and O inspections, current views and rotation. Inspect again after repairs. Reset to retry. This is a molecular representation, not acid dissociation or reaction simulation.", "Lisa kaks C, kaks O ja neli H aatomit.|Ehita CH₃–C(=O)–O–H: üks C–C, üks C=O ning C–O/O–H ja kolm metüüli C–H üksiksidet. Aatomid on neutraalsed. Hüdroksüül-O kannab H-d, karbonüül-C-l on üks C naaber ja pole H-d. Sama valemiga metüülmetanaadil on teised sidemed.|Uuri MÕLEMAT C tunnust: metüül-C-l kolm H/neli piirkonda, karboksüül-C-l pole H-d/kolm piirkonda. Uuri MÕLEMAT O tunnust eraldi: karbonüül-O-l ainult C/üks piirkond, hüdroksüül-O-l C ja H/kaks piirkonda. Kummalgi O-l on kaks vaba paari.|Vaata struktuuri-, elektronpunkt- ja etteantud 3D-kujutist ning pööra. Loe kaheksa sidepaari (16 elektroni) ja neli O vaba paari (kokku kaheksa elektroni). Kaksikside annab kaks paari, kuid ühe piirkonna.|Selgita C ja O naabreid praeguste tõendite, mitte ainult valemi põhjal. Muudatused tühistavad mõlema C ja O vaatlused, vaated ja pööramise. Pärast parandust uuri uuesti; lähtesta kordamiseks. Ei modelleeri happedissotsiatsiooni ega reaktsioone.", "Добавьте два C, два O и четыре явных H.|Соберите CH₃–C(=O)–O–H: одну C–C, одну C=O, одинарные C–O/O–H и три метильные C–H. Атомы нейтральны. Гидроксильный O несёт H, карбонильный C имеет одного соседа C и не имеет H. У метилметаноата та же формула, но другая связность.|Исследуйте ОБА ID C: метильный C имеет три H/четыре области, карбоксильный C не имеет H/три области. Отдельно исследуйте ОБА O: карбонильный O — только C/одна область, гидроксильный O — C и H/две области. У каждого O две неподелённые пары.|Посетите структурный, электронно-точечный и заданный 3D виды, поверните модель. Сосчитайте восемь связывающих пар (16 электронов) и четыре неподелённые пары O (восемь электронов). Двойная связь — две пары, но одна область.|Объясните соседей C/O по текущим данным, не только формуле. Изменения сбрасывают исследования обоих C/O, виды и поворот. После исправления исследуйте заново; сброс позволяет повторить. Это представление молекулы, не диссоциация или реакции.", "Додайте два C, два O й чотири явні H.|Побудуйте CH₃–C(=O)–O–H: один C–C, один C=O, одинарні C–O/O–H та три метильні C–H. Атоми нейтральні. Гідроксильний O несе H, карбонільний C має одного сусіда C й не має H. У метилметаноату та сама формула, але інша зв’язність.|Дослідіть ОБИДВА ID C: метильний C має три H/чотири області, карбоксильний C не має H/три області. Окремо дослідіть ОБИДВА O: карбонільний O — лише C/одна область, гідроксильний O — C й H/дві області. У кожного O дві неподілені пари.|Відвідайте структурний, електронно-точковий і заданий 3D види, оберніть модель. Порахуйте вісім зв’язувальних пар (16 електронів) і чотири неподілені пари O (вісім електронів). Подвійний зв’язок — дві пари, але одна область.|Поясніть сусідів C/O за поточними даними, не лише формулою. Зміни скидають дослідження обох C/O, види й обертання. Після виправлення дослідіть знову; скидання дозволяє повторити. Це представлення молекули, не дисоціація чи реакції."], "scope": ["Neutral CH₃–C(=O)–O–H representation with supplied conformer only; no measured geometry, general force/charge/orbital model, dissociation, acidity calculation or acid reaction simulation.", "Neutraalse CH₃–C(=O)–O–H kujutis etteantud konformeriga; ei mõõda geomeetriat ega modelleeri üldisi jõude/laenguid/orbitaale, dissotsiatsiooni, happelisust või reaktsioone.", "Только нейтральная модель CH₃–C(=O)–O–H с заданным конформером; без измеренной геометрии, общего расчёта сил/зарядов/орбиталей, диссоциации, кислотности и реакций.", "Лише нейтральна модель CH₃–C(=O)–O–H із заданим конформером; без виміряної геометрії, загального розрахунку сил/зарядів/орбіталей, дисоціації, кислотності й реакцій."], "done": ["Both carbon and oxygen sites and current molecular evidence verified.", "Mõlemad süsiniku- ja hapnikukohad ning praegused tõendid kontrollitud.", "Оба C, оба O и текущие доказательства проверены.", "Обидва C, обидва O й поточні докази перевірено."], "geometry": ["Supplied ethanoic acid conformer, not measured angles or lengths.", "Etteantud etaanhappe konformer, mitte mõõdetud nurgad või pikkused.", "Заданный конформер этановой кислоты, не измеренные углы или длины.", "Заданий конформер етанової кислоти, не виміряні кути чи довжини."], "notReady": ["Build CH₃–C(=O)–O–H, inspect BOTH C and BOTH O IDs, visit all current views and rotate after the last edit.", "Ehita CH₃–C(=O)–O–H, uuri MÕLEMAT C ja MÕLEMAT O tunnust, vaata kõiki praeguseid vaateid ning pööra pärast viimast muudatust.", "Соберите CH₃–C(=O)–O–H, исследуйте ОБА C и ОБА O, посетите текущие виды и поверните после последнего изменения.", "Побудуйте CH₃–C(=O)–O–H, дослідіть ОБИДВА C та ОБИДВА O, відвідайте поточні види й оберніть після останньої зміни."], "dotLegend": ["16 bonding dots and eight oxygen lone-pair dots (four per O).", "16 sideme-elektroni punkti ja kaheksa O vaba elektroni punkti (neli kummalgi O-l).", "16 связывающих точек и восемь точек неподелённых электронов O (по четыре на O).", "16 зв’язувальних точок і вісім точок неподілених електронів O (по чотири на O)."], "row.regions": ["Regions at methyl and carboxyl carbon", "Piirkonnad metüül- ja karboksüülsüsinikul", "Области у метильного и карбоксильного C", "Області в метильного й карбоксильного C"], "option.eight": ["Eight pairs = sixteen electrons", "Kaheksa paari = kuusteist elektroni", "Восемь пар = шестнадцать электронов", "Вісім пар = шістнадцять електронів"], "option.seven": ["Seven pairs", "Seitse paari", "Семь пар", "Сім пар"], "option.mixed": ["Methyl C: four; carboxyl C: three", "Metüül-C: neli; karboksüül-C: kolm", "Метильный C: четыре; карбоксильный C: три", "Метильний C: чотири; карбоксильний C: три"], "option.sameC": ["Both C sites have four regions", "Mõlemal C-l on neli piirkonda", "У обоих C четыре области", "В обох C чотири області"], "option.connectivity": ["Structural/dot views show C–C/C=O/C–O/O–H bonds; C₂H₄O₂ gives only counts.", "Struktuuri- ja punktkujutised näitavad C–C/C=O/C–O/O–H sidemeid; C₂H₄O₂ annab vaid arvud.", "Структурный/точечный виды показывают C–C/C=O/C–O/O–H связи; C₂H₄O₂ даёт лишь числа атомов.", "Структурний/точковий види показують C–C/C=O/C–O/O–H зв’язки; C₂H₄O₂ дає лише кількості атомів."], "option.formula": ["C₂H₄O₂ alone identifies which oxygen carries H", "Ainult C₂H₄O₂ näitab, milline O kannab H-d", "Одна формула C₂H₄O₂ показывает, к какому O присоединён H", "Лише формула C₂H₄O₂ показує, до якого O приєднаний H"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.ethanoic."+k]=v[i];for(const l of ["en","et","ru","uk"])for(const k of ["start","help","finish","desc"])I18N[l]["x.ethanoic."+k]=I18N[l]["x.ethanoic.goal"];})();

(()=>{const rows={"oxygenSites": ["Independent oxygen sites", "Sõltumatud hapnikukohad", "Независимые атомы кислорода", "Незалежні атоми кисню"], "role": ["Oxygen role", "Hapniku roll", "Роль кислорода", "Роль кисню"], "hydrogenIds": ["Hydrogen atom IDs", "Vesinikuaatomite tunnused", "ID атомов водорода", "ID атомів водню"], "inspectionRevision": ["Inspection revision", "Vaatluse versioon", "Версия исследования", "Версія дослідження"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.methanoicReport."+k]=v[i];})();

(()=>{for(const l of ["en","et","ru","uk"])for(const[k,v]of Object.entries(I18N[l]))if(k.startsWith("x.ethanoic."))I18N[l][k.replace("x.ethanoic.","x.ester.")]=v;const rows={"title": ["Build methyl methanoate, compare acid and ester connectivity", "Ehita metüülmetanaat ja võrdle happe ning estri ühendust", "Соберите метилметаноат и сравните связность кислоты и сложного эфира", "Побудуйте метилметаноат і порівняйте зв’язність кислоти та естеру"], "goal": ["Retain inspected ethanoic acid, then build H–C(=O)–O–CH₃ and compare actual neighbours.", "Säilita uuritud etaanhape, ehita H–C(=O)–O–CH₃ ja võrdle tegelikke naabreid.", "Сохраните исследованную этановую кислоту, затем соберите H–C(=O)–O–CH₃ и сравните соседей.", "Збережіть досліджену етанову кислоту, потім побудуйте H–C(=O)–O–CH₃ і порівняйте сусідів."], "steps": ["Add two C, two O and four explicit H. First build neutral ethanoic acid CH₃–C(=O)–O–H, with a C–C bond and an O–H bond.|Inspect BOTH acid C IDs and BOTH O IDs. Visit structural/dot/supplied3D views and rotate. Save the acid comparison only after all current evidence is valid. The independent snapshot retains its actual graph, neighbours and inspections.|Rebuild the current graph as methyl methanoate H–C(=O)–O–CH₃. You can unbond C–C, O–H and one methyl C–H, then connect that O to methyl C, the freed H to carbonyl C and the former hydroxyl H to methyl C. Do not change the saved comparison. These graph edits do not model a chemical reaction.|Inspect BOTH current C and BOTH O IDs, visit all views and rotate again. The linking ester O has two C neighbours/no H; acid hydroxyl O had C/H. Ester carbonyl C has one H/no C; acid carbonyl C had one C/no H.|Both models have C₂H₄O₂, eight bonding pairs/16 electrons and four O lone pairs. Explain why those counts do not determine connectivity. Missing saved acid or stale current proof cannot complete. Editing clears current inspections/views/rotation; reset clears both models and allows retry.", "Lisa kaks C, kaks O ja neli H. Ehita esmalt neutraalne etaanhape CH₃–C(=O)–O–H koos C–C ja O–H sidemega.|Uuri MÕLEMAT happe C ja MÕLEMAT O tunnust. Vaata struktuuri-/punkt-/etteantud 3D-vaadet ning pööra. Salvesta happe võrdlus alles pärast kõiki kehtivaid vaatlusi. Sõltumatu koopia säilitab tegeliku graafi ja tõendid.|Ehita praegune graaf ümber metüülmetanaadiks H–C(=O)–O–CH₃. Võid katkestada C–C, O–H ja ühe metüüli C–H; seejärel ühenda O metüül-C-ga, vabastatud H karbonüül-C-ga ja endine hüdroksüül-H metüül-C-ga. Salvestatud võrdlus ei muutu. Graafi muutmine ei modelleeri reaktsiooni.|Uuri MÕLEMAT praegust C ja O tunnust, vaata kõiki vaateid ning pööra uuesti. Estri ühendaval O-l on kaks C naabrit ja pole H-d; happe hüdroksüül-O-l oli C/H. Estri karbonüül-C-l on üks H ja pole C-d, happe omal oli üks C ja pole H-d.|Mõlema valem on C₂H₄O₂, kaheksa sidepaari/16 elektroni ning neli O vaba paari. Selgita, miks arvud ei määra ühendust. Puuduv salvestatud hape või aegunud praegune tõend ei luba lõpetada. Muudatused tühistavad praegused vaatlused/vaated/pööramise; lähtestamine puhastab mõlemad mudelid.", "Добавьте два C, два O и четыре явных H. Сначала соберите нейтральную этановую кислоту CH₃–C(=O)–O–H со связями C–C и O–H.|Исследуйте ОБА C и ОБА O кислоты. Посетите структурный/точечный/заданный3D виды и поверните. Сохраните сравнение только после всех текущих исследований. Независимая копия сохраняет фактический граф и доказательства.|Перестройте текущий граф в H–C(=O)–O–CH₃. Можно удалить C–C, O–H и одну метильную C–H; затем связать O с метильным C, освобождённый H с карбонильным C и бывший гидроксильный H с метильным C. Сохранённое сравнение не меняется. Редактирование графа не моделирует реакцию.|Снова исследуйте ОБА текущих C и O, посетите виды и поверните. Связующий O сложного эфира имеет двух соседей C без H; у гидроксильного O кислоты были C/H. Карбонильный C эфира имеет H без C, у кислоты был C без H.|Обе модели: C₂H₄O₂, восемь связывающих пар/16 электронов, четыре неподелённые пары O. Объясните, почему числа не определяют связность. Без сохранённой кислоты или свежих текущих доказательств завершить нельзя. Изменения сбрасывают текущие исследования/виды/поворот; сброс очищает обе модели.", "Додайте два C, два O й чотири явні H. Спершу побудуйте нейтральну етанову кислоту CH₃–C(=O)–O–H зі зв’язками C–C та O–H.|Дослідіть ОБИДВА C та ОБИДВА O кислоти. Відвідайте структурний/точковий/заданий3D види й оберніть. Збережіть порівняння лише після всіх поточних досліджень. Незалежна копія зберігає фактичний граф і докази.|Перебудуйте поточний граф у H–C(=O)–O–CH₃. Можна видалити C–C, O–H та один метильний C–H; потім зв’язати O з метильним C, звільнений H із карбонільним C й колишній гідроксильний H із метильним C. Збережене порівняння не змінюється. Редагування графа не моделює реакцію.|Знову дослідіть ОБИДВА поточні C та O, відвідайте види й оберніть. Зв’язувальний O естеру має двох сусідів C без H; у гідроксильного O кислоти були C/H. Карбонільний C естеру має H без C, у кислоти був C без H.|Обидві моделі: C₂H₄O₂, вісім зв’язувальних пар/16 електронів, чотири неподілені пари O. Поясніть, чому кількості не визначають зв’язність. Без збереженої кислоти чи свіжих поточних доказів завершити не можна. Зміни скидають поточні дослідження/види/обертання; скидання очищує обидві моделі."], "scope": ["Neutral ethanoic acid/methyl methanoate graph comparison with supplied conformers only. Graph rebuilding is not physical esterification/hydrolysis. No measured geometry, general force/charge/orbital solver or broad isomer editor.", "Neutraalsete etaanhappe/metüülmetanaadi graafide võrdlus etteantud konformeritega. Graafi ümbertegemine pole füüsiline esterdamine/hüdrolüüs. Ei mõõda geomeetriat ega lahenda üldisi jõude/laenguid/orbitaale või kõiki isomeere.", "Только сравнение нейтральных графов этановой кислоты/метилметаноата с заданными конформерами. Перестройка графа не является физической этерификацией/гидролизом. Без измеренной геометрии, общего расчёта сил/зарядов/орбиталей и универсального редактора изомеров.", "Лише порівняння нейтральних графів етанової кислоти/метилметаноату із заданими конформерами. Перебудова графа не є фізичною естерифікацією/гідролізом. Без виміряної геометрії, загального розрахунку сил/зарядів/орбіталей та універсального редактора ізомерів."], "done": ["Independent acid and fresh current ester evidence verified.", "Sõltumatu happe ja värske praeguse estri tõendid kontrollitud.", "Независимое сравнение кислоты и свежие данные эфира проверены.", "Незалежне порівняння кислоти й свіжі дані естеру перевірено."], "geometry": ["Supplied methyl methanoate conformer, not measured angles or lengths.", "Etteantud metüülmetanaadi konformer, mitte mõõdetud nurgad või pikkused.", "Заданный конформер метилметаноата, не измеренные углы или длины.", "Заданий конформер метилметаноату, не виміряні кути чи довжини."], "ethanoicGeometry": ["Supplied ethanoic acid comparison conformer, not measured geometry.", "Etteantud etaanhappe võrdluskonformer, mitte mõõdetud geomeetria.", "Заданный конформер кислоты для сравнения, не измеренная геометрия.", "Заданий конформер кислоти для порівняння, не виміряна геометрія."], "notReady": ["Retain fully inspected/rotated acid first; then inspect BOTH current ester C/O IDs, all views and rotation after the last edit.", "Säilita esmalt täielikult uuritud/pööratud hape; seejärel uuri MÕLEMAT praegust estri C/O tunnust, kõiki vaateid ja pööra pärast viimast muudatust.", "Сначала сохраните полностью исследованную/повёрнутую кислоту; затем исследуйте ОБА текущих C/O эфира, все виды и поворот после последнего изменения.", "Спершу збережіть повністю досліджену/обернуту кислоту; потім дослідіть ОБИДВА поточні C/O естеру, усі види й обертання після останньої зміни."], "recordAcid": ["Save inspected acid comparison", "Salvesta uuritud happe võrdlus", "Сохранить исследованную кислоту", "Зберегти досліджену кислоту"], "acidSaved": ["Independent acid comparison retained:", "Sõltumatu happe võrdlus säilitatud:", "Независимое сравнение кислоты сохранено:", "Незалежне порівняння кислоти збережено:"], "acidNotReady": ["Build acid, inspect BOTH C/O IDs, visit all current views and rotate before saving.", "Ehita hape, uuri MÕLEMAT C/O tunnust, vaata kõiki praeguseid vaateid ning pööra enne salvestamist.", "Постройте кислоту, исследуйте ОБА C/O, посетите текущие виды и поверните до сохранения.", "Побудуйте кислоту, дослідіть ОБИДВА C/O, відвідайте поточні види й оберніть до збереження."], "ester": ["Ester linking oxygen", "Estri ühendav hapnik", "Связующий кислород сложного эфира", "Зв’язувальний кисень естеру"], "row.sites": ["Ester linking O neighbours versus saved acid hydroxyl O", "Estri ühendava O naabrid võrreldes happe hüdroksüül-O-ga", "Соседи связующего O эфира относительно гидроксильного O кислоты", "Сусіди зв’язувального O естеру відносно гідроксильного O кислоти"], "row.regions": ["Regions at methyl and carbonyl carbon", "Piirkonnad metüül- ja karbonüülsüsinikul", "Области у метильного и карбонильного C", "Області в метильного й карбонільного C"], "option.twoC": ["Ester O: two C/no H; acid O: C and H", "Estri O: kaks C, pole H-d; happe O: C ja H", "O эфира: два C без H; O кислоты: C и H", "O естеру: два C без H; O кислоти: C й H"], "option.CH": ["Both linking O sites have C and H neighbours", "Mõlemal ühendaval O-l on C ja H naabrid", "Оба связующих O имеют соседей C и H", "Обидва зв’язувальні O мають сусідів C й H"], "option.mixed": ["Methyl C: four; carbonyl C: three", "Metüül-C: neli; karbonüül-C: kolm", "Метильный C: четыре; карбонильный C: три", "Метильний C: чотири; карбонільний C: три"], "option.connectivity": ["Same C₂H₄O₂ counts; structural/dot views distinguish actual acid/ester bonds.", "Samad C₂H₄O₂ arvud; struktuuri-/punktkujutised eristavad tegelikke happe/estri sidemeid.", "Одинаковые числа C₂H₄O₂; структурный/точечный виды различают реальные связи кислоты/эфира.", "Однакові кількості C₂H₄O₂; структурний/точковий види розрізняють фактичні зв’язки кислоти/естеру."], "option.formula": ["Same formula proves identical connectivity", "Sama valem tõestab sama ühendust", "Одинаковая формула доказывает одинаковую связность", "Однакова формула доводить однакову зв’язність"]};for(const[k,v]of Object.entries(rows))for(const[i,l]of ["en","et","ru","uk"].entries())I18N[l]["x.ester."+k]=v[i];for(const l of ["en","et","ru","uk"])for(const k of ["start","help","finish","desc"])I18N[l]["x.ester."+k]=I18N[l]["x.ester.goal"];})();

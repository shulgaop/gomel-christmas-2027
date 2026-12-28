const ACCESS_HASH = 'ebe072addbc8947ebbfc7561c6627f13d59b19adf7d8b3c9e0a2b1e45654a192';
const ACCESS_KEY = 'gomel-guide-access-v1';
const gate = document.querySelector('#gate');
const gateForm = document.querySelector('#gate-form');
const gateInput = document.querySelector('#gate-password');
const gateError = document.querySelector('#gate-error');

async function accessDigest(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}
function unlockGuide() {
  document.body.classList.remove('locked');
  gate.hidden = true;
}
try {
  if (localStorage.getItem(ACCESS_KEY) === ACCESS_HASH) unlockGuide();
} catch { /* access can still be entered for this tab */ }
gateForm.addEventListener('submit', async event => {
  event.preventDefault();
  gateError.textContent = '';
  try {
    const hash = await accessDigest(gateInput.value);
    if (hash !== ACCESS_HASH) {
      gateError.textContent = 'Неверный пароль. Проверьте раскладку и попробуйте ещё раз.';
      gateInput.select();
      return;
    }
    try { localStorage.setItem(ACCESS_KEY, hash); } catch { /* session-only access */ }
    unlockGuide();
  } catch {
    gateError.textContent = 'Браузер не поддерживает проверку доступа по HTTPS.';
  }
});
if (!gate.hidden) gateInput.focus();

const iconArrow = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

const days = {
  day1: [
    {
      id: 'd1-drive', time: '07:00', tag: 'Автомобиль', title: 'Минск → Буда-Кошелево',
      text: 'Выезд с запасом на зимнюю дорогу и короткую остановку. Ориентир — около трёх часов до Буды-Кошелево; при плохой погоде сократите городскую остановку.',
      actions: [{ label: 'Маршрут в навигаторе', url: 'https://yandex.by/maps/?rtext=Минск~Буда-Кошелево%20Ломоносова%2037&rtt=auto' }]
    },
    {
      id: 'd1-buda', time: '10:00', tag: 'Короткая остановка', title: 'Буда-Кошелево',
      text: 'Запланируйте 40–45 минут: Свято-Николаевская церковь на Ломоносова, 37, кофе и отдых от дороги. Это действующий храм; осмотр не должен мешать богослужению. Музейную программу на 6 января отдельно не подтверждаем.',
      actions: [{ label: 'Открыть храм на карте', url: 'https://yandex.by/maps/?text=Буда-Кошелево%20Ломоносова%2037' }, { label: 'О храме', url: 'https://sobory.ru/article/?object=31192' }]
    },
    {
      id: 'd1-vetka-drive', time: '10:45', tag: 'Автомобиль', title: 'Буда-Кошелево → Ветка',
      text: 'Оставьте примерно полтора часа на дорогу и небольшой резерв. Если прибытие сдвигается, сначала сохраните время на музей, а обед сделайте более коротким.',
      actions: [{ label: 'Маршрут к музею', url: 'https://yandex.by/maps/?rtext=Буда-Кошелево~Ветка%20Красная%20площадь%205&rtt=auto' }]
    },
    {
      id: 'd1-lunch', time: '12:15', tag: 'Обед', title: 'Обед в Ветке',
      text: 'Спокойная пауза перед музеем. Конкретное кафе и праздничный график выберите заранее по карте; не закладывайте долгий обед, чтобы не торопиться среди экспонатов.',
      actions: [{ label: 'Кафе рядом на карте', url: 'https://yandex.by/maps/?text=Ветка%20кафе' }]
    },
    {
      id: 'd1-vetka', time: '13:00', tag: 'График подтверждён', title: 'Ветковский музей',
      text: 'Красная площадь, 5. Иконы, старопечатные книги, чеканка, рушники и купеческий интерьер. 6 января музей открыт до 18:00, вход и касса — до 17:30. Отдельной афиши событий в Ветке на эту дату пока нет.',
      actions: [{ label: 'Заказ экскурсии', url: 'tel:+375233042749' }, { label: 'Праздничный график', url: 'https://ru.vetka-museum.by/novosti/kak-my-rabotaem-v-prazdnichnye-dni' }]
    },
    {
      id: 'd1-gomel-drive', time: '14:45', tag: 'Автомобиль', title: 'Ветка → Гомель',
      text: 'Выезд после основной экспозиции. Ориентир — около 40 минут до старой части Гомеля. Не жертвуйте безопасностью ради точного времени следующей остановки.',
      actions: [{ label: 'Маршрут к храму', url: 'https://yandex.by/maps/?rtext=Ветка%20Красная%20площадь%205~Гомель%20Ильинский%20спуск%201&rtt=auto' }]
    },
    {
      id: 'd1-oldbeliever', time: '15:30', tag: 'Посещение согласовать', title: 'Ильинский старообрядческий храм',
      text: 'Гомель, Ильинский спуск, 1. Старообрядческая церковь конца XVIII века — действующий храм, поэтому время осмотра и съёмку согласуйте заранее. На сайте общины указаны праздничные службы в 15:00 и 7:00; специального расписания на 2027 год пока нет.',
      actions: [{ label: 'Позвонить в храм', url: 'tel:+375232703570' }, { label: 'История и контакты', url: 'https://rpsc.ru/church/gomel/' }]
    },
    {
      id: 'd1-checkin', time: '17:00', tag: 'Отель', title: 'Заселение в Гомеле',
      text: 'Бронь нужна на две ночи: с 6 по 8 января. Основной вариант — «Замковый», ул. Гагарина, 6. Подтвердите номер, парковку и проживание с питомцем.',
      actions: [{ label: 'Позвонить в отель', url: 'tel:+375232750460' }, { label: 'Маршрут', url: 'https://yandex.by/maps/?text=Гомель%20Гагарина%206' }]
    },
    {
      id: 'd1-dinner', time: '18:30', tag: 'Ужин', title: 'Праздничный ужин',
      text: 'Le Cafe: пр-т Ленина, 29а. Подтвердите праздничный график, стол и посещение с питомцем. Заранее сверьте время ужина с богослужением, чтобы не торопиться.',
      actions: [{ label: 'Позвонить в Le Cafe', url: 'tel:+375445976227' }, { label: 'Маршрут', url: 'https://yandex.by/maps/?text=Гомель%20проспект%20Ленина%2029а' }]
    },
    {
      id: 'd1-church', time: 'Вечер', tag: 'Время уточнить', title: 'Рождественское богослужение',
      text: 'Петропавловский собор, пл. Ленина, 6. Точное праздничное расписание 2027 года пока не подтверждено. Уточните начало службы и приезжайте заранее; не назначайте ночную литургию по старому расписанию.',
      actions: [{ label: 'Дежурный священник', url: 'tel:+375232509192' }, { label: 'Расписание собора', url: 'https://soborgomel.cerkov.ru/raspisanie-bogosluzhenij/' }]
    }
  ],
  day2: [
    {
      id: 'd2-breakfast', time: '08:30', tag: 'Завтрак', title: 'Завтрак без спешки',
      text: 'В отеле или заранее проверенном кафе. Сегодня не нужно выезжать из отеля: вещи остаются в номере ещё на одну ночь.', actions: []
    },
    {
      id: 'd2-morning', time: '10:00', tag: 'Свободное время', title: 'Парк, набережная или отдых',
      text: 'Оставьте утро лёгким после праздничной ночи. При морозе или усталости спокойно сократите прогулку: главная точка дня — встреча с Викторией в 13:00.',
      actions: [{ label: 'Дворцовый парк на карте', url: 'https://yandex.by/maps/?text=Гомель%20дворец%20Румянцевых%20Паскевичей' }]
    },
    {
      id: 'd2-meet', time: '12:40', tag: 'Не опаздывать', title: 'Выход к месту встречи',
      text: 'Точку встречи возьмите из вашей договорённости с Викторией. Приезжайте с запасом на парковку и короткую зимнюю прогулку до места.', actions: []
    },
    {
      id: 'd2-guide', time: '13:00', tag: 'Подтверждено вами', title: 'Экскурсия с Викторией',
      text: 'Индивидуальная экскурсия по Гомелю. Начало в 13:00 подтверждено. В план заложено около двух часов; фактическую продолжительность, маршрут и окончание сверьте с вашей договорённостью.',
      actions: [{ label: 'Центр Гомеля на карте', url: 'https://yandex.by/maps/?text=Гомель%20Советская%201' }]
    },
    {
      id: 'd2-lunch', time: '15:00', tag: 'Обед', title: 'Обед после экскурсии',
      text: 'Ориентир — после окончания экскурсии. Выберите место заранее с учётом финальной точки маршрута и оставьте время на поездку к Преображенскому храму.',
      actions: [{ label: 'Проверить Le Cafe', url: 'tel:+375445976227' }]
    },
    {
      id: 'd2-musical', time: 'После обеда', tag: 'Время и вход уточнить', title: '«Тайны зимней ночи»',
      text: 'Рождественский мюзикл в Преображенском храме, ул. Каменщикова, 9. Афиши 2027 года пока не найдено: в 2024 году начало было в 17:00 и вход свободный, но переносить эти условия на 2027 год нельзя.',
      actions: [{ label: 'Позвонить в храм', url: 'tel:+375232240403' }, { label: 'Официальный сайт', url: 'https://favor.by/' }, { label: 'Маршрут', url: 'https://yandex.by/maps/?text=Гомель%20Каменщикова%209' }]
    },
    {
      id: 'd2-hotel', time: 'Вечер', tag: 'Вторая ночь', title: 'Возвращение в отель',
      text: 'После мюзикла возвращайтесь в отель. Возвращение в Минск перенесено на 8 января днём, поэтому ночной зимний переезд не нужен.',
      actions: [{ label: 'Маршрут в отель', url: 'https://yandex.by/maps/?rtext=Гомель%20Каменщикова%209~Гомель%20Гагарина%206&rtt=auto' }]
    }
  ],
  day3: [
    {
      id: 'd3-breakfast', time: '08:00', tag: 'Утро', title: 'Завтрак и сборы',
      text: 'Соберите вещи до выезда, проверьте дорогу и прогноз. Маршрут домой включает две содержательные остановки, поэтому утро лучше не растягивать.', actions: []
    },
    {
      id: 'd3-checkout', time: '09:30', tag: 'Отель', title: 'Выезд из Гомеля',
      text: 'Освободите номер и двигайтесь в Новобелицу. Ночь на 9 января уже дома в Минске; дополнительная гостиница не нужна.', actions: []
    },
    {
      id: 'd3-novobelitsa', time: '10:00', tag: 'Новобелица', title: 'Александро-Невский храм',
      text: 'Гомель, ул. Ильича, 126а. Современный храм продолжает историю новобелицкого прихода; прежняя деревянная церковь была утрачена. Запланируйте короткий осмотр и небольшую прогулку, если позволит погода.',
      actions: [{ label: 'Открыть на карте', url: 'https://yandex.by/maps/?text=Гомель%20Ильича%20126а' }]
    },
    {
      id: 'd3-streshin-drive', time: '10:45', tag: 'Автомобиль', title: 'Новобелица → Стрешин',
      text: 'Заложите около полутора часов и зимний запас. При сложной дороге оставьте в Стрешине только Покровскую церковь.',
      actions: [{ label: 'Маршрут в Стрешин', url: 'https://yandex.by/maps/?rtext=Гомель%20Ильича%20126а~Стрешин&rtt=auto' }]
    },
    {
      id: 'd3-church', time: '12:15', tag: 'Стрешин', title: 'Свято-Покровская церковь',
      text: 'Каменный храм 1807 года на холме между улицами Калинина и Комсомольской — необычный памятник классицизма. Осматривайте спокойно: это действующий храм, а не только архитектурный объект.',
      actions: [{ label: 'Храм на карте', url: 'https://yandex.by/maps/?text=Стрешин%20Свято-Покровская%20церковь' }, { label: 'О районе и храме', url: 'https://probelarus.by/belarus/goroda/zhlobinskij-rajon.html' }]
    },
    {
      id: 'd3-hill', time: '13:00', tag: 'По погоде', title: 'Замковая гора и Днепр',
      text: 'Короткая остановка у историко-археологической зоны Стрешина. Зимой не выходите на склон и обрыв при гололёде; при плохой видимости ограничьтесь храмом.',
      actions: [{ label: 'Открыть ориентир', url: 'https://yandex.by/maps/?text=Стрешин%20Замковая%20гора' }]
    },
    {
      id: 'd3-lunch', time: '13:45', tag: 'Пауза', title: 'Обед или горячий перекус',
      text: 'Выберите простой вариант без долгого ожидания. Горячий чай и еда перед трассой важнее ещё одной остановки.', actions: []
    },
    {
      id: 'd3-return', time: '14:30', tag: 'Автомобиль', title: 'Стрешин → Минск',
      text: 'Возвращение домой днём. Ориентир — около трёх часов с учётом зимней дороги и короткой паузы; при усталости водителя остановитесь раньше.',
      actions: [{ label: 'Маршрут домой', url: 'https://yandex.by/maps/?rtext=Стрешин~Минск&rtt=auto' }]
    }
  ]
};

const audio = {
  gomel: {
    ru: {
      lang: 'ru-RU',
      text: `Го́мель начинается с реки. Сож связывает древнее городище, дворцовый берег и современный центр. У пешеходного моста посмотрите на воду и подумайте, почему город рос именно здесь.

Дворец Румя́нцевых и Паске́вичей — парадная часть ансамбля. Но не менее интересны тихие улицы Баумана, Билецкого и Пушкина: купеческие дома, деревянные наличники и дворики показывают Го́мель не как открытку, а как живой город.

На улице Кирова, 44 найдите портрет Станислава Шабуне́вского. Архитектор проектировал этот дом, но не завершил работу: его репрессировали. Половина лица на мурале — знак прерванного пути.

Люди жили здесь задолго до первого упоминания города. Следы долговременных поселений возрастом четыре — пять тысяч лет найдены на территории современного парка.

Два флигеля дворца построены в 1800–1805 годах. Это было время владения Николая Румянцева; проект выполнил архитектор Джон Кларк.

Петропавловский собор строили в 1809–1819 годах. Храм возведён в классицизме на средства Николая Румянцева по проекту Джона Кларка и стал одним из архитектурных символов Гомеля.

Часовню-усыпальницу строили почти двадцать лет, с 1870 по 1889 год. Она выполнена в неорусском стиле; здесь похоронены восемь представителей рода Паскевичей.

Музей во дворце официально открылся 7 ноября 1919 года. Сегодня это одно из старейших музейных учреждений Беларуси с археологическими, этнографическими и мемориальными коллекциями.

Во время Второй мировой войны был разрушен более чем 80 процентов жилого фонда. На момент освобождения в ноябре 1943 года в Гомеле оставалось менее 15 тысяч жителей.`
    },
    be: {
      lang: 'be-BY',
      text: `Го́мель пачынаецца з ракі. Сож злучае старажытнае гарадзішча, палацавы бераг і сучасны цэнтр. Каля пешаходнага моста паглядзіце на ваду і падумайце, чаму горад расла менавіта тут.

Палац Румя́нцавых і Паске́вічаў — парадная частка ансамбля. Але не менш цікавыя ціхія вуліцы Баўмана, Білецкага і Пушкіна: купецкія дамы, драўляныя ліштвы і дворыкі паказваюць Го́мель не як паштоўку, а як жывы горад.

На вуліцы Кірава, 44 знайдзіце партрэт Станіслава Шабуне́ўскага. Архітэктар праектаваў гэты дом, але не завяршыў працу: яго рэпрэсавалі. Палова твару на мурале — знак перарванага шляху.

Людзі жылі тут задоўга да першага пісьмовага згадвання горада. Сляды доўгачасовых паселішчаў узростам чатыры — пяць тысяч гадоў знойдзеныя на тэрыторыі сучаснага парка.

Два флігелі палаца пабудаваныя ў 1800–1805 гадах. Гэта быў час валодання Мікалая Румянцава; праект выканаў архітэктар Джон Кларк.

Петрапаўлаўскі сабор будавалі ў 1809–1819 гадах. Храм узведзены ў класіцызме на сродкі Мікалая Румянцава па праекце Джона Кларка і стаў адным з архітэктурных сімвалаў Гомеля.

Капліцу-пахавальню будавалі амаль дваццаць гадоў, з 1870 па 1889 год. Яна выканана ў неарускім стылі; тут пахаваныя восем прадстаўнікоў роду Паскевічаў.

Музей у палацы афіцыйна адкрыўся 7 лістапада 1919 года. Сёння гэта адна з найстарэйшых музейных устаноў Беларусі з археалагічнымі, этнаграфічнымі і мемарыяльнымі калекцыямі.

Падчас Другой сусветнай вайны было разбурана больш за 80 працэнтаў жыллёвага фонду. На момант вызвалення ў лістападзе 1943 года ў Гомелі заставалася менш за 15 тысяч жыхароў.`
    }
  },
  vetka: {
    ru: {
      lang: 'ru-RU',
      text: `Ветка раскрывается через историю старообрядчества, музейные коллекции и работы местных иконописцев. Вот шесть фактов, которые помогут внимательнее осмотреть город и музей.

Первая старообрядческая церковь появилась в 1695 году. Храм Покрова Богородицы стал первым таким храмом на территории Великого Княжества Литовского.

Дом купца Грошикова построен в 1897 году. В нём сегодня находится главная экспозиция Ветковского музея, а само здание включено в реестр историко-культурных ценностей Беларуси.

Постоянная экспозиция музея открылась 1 ноября 1987 года. Сам музей основан в 1978-м, а его коллекция началась с собрания местного жителя Фёдора Шклярова.

Ветка называется крупным центром иконописания первой половины восемнадцатого века. Мастер Григорий Рогаткин написал икону «Иоанн Богослов в молчании» ещё и в 1929 году: это показывает, как долго жила местная школа.

Музей хранит книги шестнадцатого — начала девятнадцатого века. Среди них — «Евангелие» Петра Мстиславца, старопечатные и рукописные издания, а также рисунки-образцы для иконописцев.

Археологические находки района относятся к палеолиту. Самые древние следы пребывания человека на Ветковщине датируются примерно 100–40 тысячами лет.`
    },
    be: {
      lang: 'be-BY',
      text: `Ветка раскрываецца праз гісторыю стараабрадніцтва, музейныя калекцыі і працы мясцовых іканапісцаў. Вось шэсць фактаў, якія дапамогуць уважлівей асмотрэць горад і музей.

Першая стараабрадніцкая царква з'явілася ў 1695 годзе. Храм Покрыва Багародзіцы стаў першым такім храмам на тэрыторыі Вялікага Княства Літоўскага.

Дом купца Грошыкава пабудаваны ў 1897 годзе. У ім сёння размяшчаецца галоўная экспазіцыя Веткаўскага музея, а сам будынак уключаны ў рэестр гісторыка-культурных каштоўнасцей Беларусі.

Пастаянная экспазіцыя музея адкрылася 1 лістапада 1987 года. Сам музей заснаваны ў 1978-м, а яго калекцыя пачалася са збора мясцовага жыхара Фёдара Шклярова.

Ветка называецца буйным цэнтрам іканапісання першай паловы васемнаццатага стагоддзя. Майстар Рыгор Рагаткін напісаў ікону «Іаан Багаслоў у маўчанні» яшчэ і ў 1929 годзе: гэта паказвае, як доўга жыла мясцовая школа.

Музей захоўвае кнігі шаснаццатага — пачатку дзевятнаццатага стагоддзя. Сярод іх — «Евангелле» Пятра Мсціслаўца, старадрукаваныя і рукапісныя выданні, а таксама малюнкі-ўзоры для іканапісцаў.

Археалагічныя знаходкі раёна адносяцца да палеаліту. Самыя старажытныя сляды знаходжання чалавека на Веткаўшчыне датуюцца прыкладна 100–40 тысяч гадоў.`
    }
  },
  streshin: {
    ru: {
      lang: 'ru-RU',
      text: `Стрешин стоит на Днепре. Его история соединяет древний замок, необычную архитектуру Покровского храма и память о святом праведном Иоанне Кормянском.

Замок был сожжён в 1654 году. Отряды Ивана Золотаренко взяли Стрешин штурмом, но позже замок отстроили: он просуществовал до 1793 года.

Храм заложили в 1807 году, а освятили в 1811-м. Строительство шло по инициативе графа Ивана Андреевича Остермана, государственного канцлера в отставке.

Об основании церкви рассказывает свинцовая пластина. Её обнаружили в подвале при восстановлении здания; в тексте названы император Александр Первый и граф Остерман.

В 1932 году храм закрыли. Позже в нём находились склад соли, конюшня, клуб и ресторан. Здание вернули верующим в 1989 году и вновь освятили 28 июля 1991 года.

В 1910 году жители встречали мощи Евфросинии Полоцкой. Их везли на пароходе «Головачев» из Киева в Полоцк, и он специально причалил к пристани Стрешина.

Каштаны во дворе храма связывают с детством Иоанна Кормянского. Будущий святой родился в Стрешине в 1837 году и с четырёх лет помогал отцу в церкви.`
    },
    be: {
      lang: 'be-BY',
      text: `Стрэшын стаіць на Дняпры. Яго гісторыя злучае старажытны замак, незвычайную архітэктуру Пакроўскага храма і памяць пра святога праведнага Іаана Кармянскага.

Замак быў спалены ў 1654 годзе. Атрады Івана Залатарэнкі ўзялі Стрэшын штурмам, але пазней замак адбудавалі: ён праіснаваў да 1793 года.

Храм заклалі ў 1807 годзе, а асвяцілі ў 1811-м. Будаўніцтва ішло па ініцыятыве графа Івана Андрэевіча Астэрмана, дзяржаўнага канцлера ў адстаўцы.

Пра заснаванне царквы расказвае свінцовая пласціна. Яе знайшлі ў падвале падчас аднаўлення будынка; у тэксце названы імператар Аляксандр Першы і граф Астэрман.

У 1932 годзе храм зачынілі. Пазней у ім знаходзіліся склад солі, стайня, клуб і рэстаран. Будынак вярнулі вернікам у 1989 годзе і нанова асвяцілі 28 ліпеня 1991 года.

У 1910 годзе жыхары сустракалі мошчы Ефрасінні Полацкай. Іх везлі на параходзе «Галавачоў» з Кіева ў Полацк, і ён спецыяльна прычаліў да прыстані Стрэшына.

Каштаны ў двары храма звязваюць з дзяцінствам Іаана Кармянскага. Будучы святы нарадзіўся ў Стрэшыне ў 1837 годзе і з чатырох гадоў дапамагаў бацьку ў царкве.`
    }
  }
};

let activeDay = 'day1';
let activeIndex = 0;
let audioLang = 'ru';
const deck = document.querySelector('#event-deck');
const count = document.querySelector('#deck-count');
const fullDay = document.querySelector('#full-day');
const planner = document.querySelector('#planner');
const storageKey = 'gomel-guide-checks-v1';
let checks = {};
try { checks = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { checks = {}; }

function linkMarkup(action, secondary = false) {
  const external = action.url.startsWith('http');
  return `<a class="btn btn-small${secondary ? '' : ' btn-gold'}" href="${action.url}"${external ? ' target="_blank" rel="noopener"' : ''}>${action.label}${external ? ' ↗' : ''}</a>`;
}

function renderDeck() {
  const items = days[activeDay];
  deck.innerHTML = items.map((item, index) => `
    <article class="event-card" data-event="${item.id}" ${index === activeIndex ? '' : 'hidden'}>
      <div class="event-time">${item.time}</div>
      <div>
        <div class="event-topline"><span class="tag">${item.tag}</span><span class="small">Пункт ${index + 1} из ${items.length}</span></div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        ${item.actions.length ? `<div class="event-actions">${item.actions.map((action, i) => linkMarkup(action, i > 0)).join('')}</div>` : ''}
        <label class="checkline"><input type="checkbox" data-check="${item.id}" ${checks[item.id] ? 'checked' : ''}><span>${checks[item.id] ? 'Выполнено' : 'Отметить выполненным'}</span></label>
      </div>
    </article>`).join('');
  count.textContent = `${activeIndex + 1} / ${items.length}`;
  document.querySelectorAll('[data-check]').forEach(box => box.addEventListener('change', saveCheck));
  renderFullDay();
}

function renderFullDay() {
  fullDay.innerHTML = `<div class="full-day-list">${days[activeDay].map(item => `
    <div class="full-day-item"><strong>${item.time}</strong><span>${item.title}${checks[item.id] ? ' · ✓' : ''}</span>${item.actions[0] ? `<a href="${item.actions[0].url}"${item.actions[0].url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${item.actions[0].label} ${iconArrow}</a>` : '<span></span>'}</div>`).join('')}</div>`;
}

function saveCheck(event) {
  const box = event.currentTarget;
  checks[box.dataset.check] = box.checked;
  try { localStorage.setItem(storageKey, JSON.stringify(checks)); } catch { /* local storage may be unavailable */ }
  box.nextElementSibling.textContent = box.checked ? 'Выполнено' : 'Отметить выполненным';
  renderFullDay();
}

function setDay(day) {
  activeDay = day;
  activeIndex = 0;
  fullDay.hidden = true;
  const toggle = document.querySelector('#toggle-full-day');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = 'Весь день';
  document.querySelectorAll('.day-tab').forEach(tab => {
    const selected = tab.dataset.day === day;
    tab.setAttribute('aria-selected', String(selected));
    if (selected) planner.setAttribute('aria-labelledby', tab.id);
  });
  renderDeck();
}

document.querySelectorAll('.day-tab').forEach((tab, index, tabs) => {
  tab.addEventListener('click', () => setDay(tab.dataset.day));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(index + direction + tabs.length) % tabs.length];
    next.focus();
    setDay(next.dataset.day);
  });
});
document.querySelector('#prev-event').addEventListener('click', () => {
  activeIndex = (activeIndex - 1 + days[activeDay].length) % days[activeDay].length;
  renderDeck();
});
document.querySelector('#next-event').addEventListener('click', () => {
  activeIndex = (activeIndex + 1) % days[activeDay].length;
  renderDeck();
});
document.querySelector('#toggle-full-day').addEventListener('click', event => {
  const button = event.currentTarget;
  fullDay.hidden = !fullDay.hidden;
  button.setAttribute('aria-expanded', String(!fullDay.hidden));
  button.textContent = fullDay.hidden ? 'Весь день' : 'Скрыть список';
});

let toastTimer;
function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 3200);
}

async function copyText(id, button) {
  const text = document.getElementById(id).textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  const feedback = button.parentElement.querySelector('.copy-feedback');
  if (feedback) {
    feedback.textContent = 'Скопировано';
    setTimeout(() => { feedback.textContent = ''; }, 2500);
  } else toast('Текст запроса скопирован');
}
document.querySelectorAll('[data-copy-target]').forEach(button => button.addEventListener('click', () => copyText(button.dataset.copyTarget, button)));

const audioText = document.querySelector('#audio-text');
let activeAudioCity = 'gomel';
function renderAudio() {
  window.speechSynthesis?.cancel();
  const entry = audio[activeAudioCity][audioLang];
  audioText.textContent = entry.text;
  audioText.style.whiteSpace = 'pre-line';
  document.querySelectorAll('[data-city]').forEach(tab => {
    tab.setAttribute('aria-selected', String(tab.dataset.city === activeAudioCity));
  });
  document.querySelectorAll('[data-lang]').forEach(tab => {
    tab.setAttribute('aria-selected', String(tab.dataset.lang === audioLang));
  });
  audioText.setAttribute('aria-labelledby', `audio-${activeAudioCity}-tab audio-${audioLang}-tab`);
  document.querySelector('#speech-status').textContent = 'Озвучка использует голос вашего устройства. Белорусский голос может отсутствовать; текст остаётся доступен.';
  document.querySelector('#speak-btn').lastChild.textContent = 'Слушать';
}
function setAudioLanguage(language) {
  audioLang = language;
  renderAudio();
}
function setAudioCity(city) {
  activeAudioCity = city;
  renderAudio();
}
function bindAudioTabs(selector, key, onSelect) {
  const tabs = [...document.querySelectorAll(selector)];
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => onSelect(tab.dataset[key]));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      onSelect(next.dataset[key]);
    });
  });
}
bindAudioTabs('[data-lang]', 'lang', setAudioLanguage);
bindAudioTabs('[data-city]', 'city', setAudioCity);

document.querySelector('#speak-btn').addEventListener('click', event => {
  const button = event.currentTarget;
  if (!('speechSynthesis' in window)) {
    toast('На этом устройстве нет синтеза речи — читайте текст на экране');
    return;
  }
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    button.lastChild.textContent = 'Слушать';
    return;
  }
  const entry = audio[activeAudioCity][audioLang];
  const utterance = new SpeechSynthesisUtterance(entry.text);
  utterance.lang = entry.lang;
  utterance.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const matchingVoice = voices.find(voice => voice.lang.toLowerCase() === entry.lang.toLowerCase()) || voices.find(voice => voice.lang.toLowerCase().startsWith(audioLang));
  if (matchingVoice) utterance.voice = matchingVoice;
  document.querySelector('#speech-status').textContent = matchingVoice ? `Голос: ${matchingVoice.name}` : `Системного голоса ${entry.lang} нет; произношение зависит от резервного голоса устройства.`;
  utterance.onend = () => { button.lastChild.textContent = 'Слушать'; };
  utterance.onerror = () => { button.lastChild.textContent = 'Слушать'; };
  button.lastChild.textContent = 'Остановить';
  window.speechSynthesis.speak(utterance);
});
document.querySelector('#stop-speech-btn').addEventListener('click', () => {
  window.speechSynthesis?.cancel();
  document.querySelector('#speak-btn').lastChild.textContent = 'Слушать';
});

const siteMenu = document.querySelector('#site-menu');
siteMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { siteMenu.open = false; }));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !siteMenu.open) return;
  siteMenu.open = false;
  siteMenu.querySelector('summary').focus();
});

document.querySelector('#print-btn').addEventListener('click', () => window.print());

const stickyNav = document.querySelector('.sticky-nav');
const hero = document.querySelector('.hero');
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => {
    stickyNav.classList.toggle('visible', !entries[0].isIntersecting);
  }, { threshold: 0.08 });
  navObserver.observe(hero);
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try { await navigator.serviceWorker.register('./sw.js'); } catch { /* offline status button explains availability */ }
  });
}
document.querySelector('#offline-btn').addEventListener('click', async () => {
  if (!('serviceWorker' in navigator) || !('caches' in window)) {
    toast('Офлайн-кеш не поддерживается. Сохраните страницу и папку assets.');
    return;
  }
  try {
    await navigator.serviceWorker.ready;
    const cache = await caches.open('gomel-guide-v9');
    const requests = await cache.keys();
    toast(requests.length >= 8 ? `Офлайн-копия готова: ${requests.length} файлов` : 'Копия ещё создаётся. Откройте гид с интернетом и повторите через минуту.');
  } catch {
    toast('Не удалось проверить кеш. Откройте гид по localhost или HTTPS.');
  }
});

setDay('day1');
setAudioLanguage('ru');

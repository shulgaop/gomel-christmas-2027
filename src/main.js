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
      id: 'd1-drive', time: '06:45', tag: 'Автомобиль', title: 'Минск → Гомель',
      text: 'Идём напрямую к батлейке, а не через Ветку. Закладывайте около 4 часов с остановкой и зимний запас; точное время зависит от дороги.',
      actions: [{ label: 'Маршрут в навигаторе', url: 'https://yandex.by/maps/?rtext=Минск~Гомель%20Гагарина%206&rtt=auto' }]
    },
    {
      id: 'd1-luggage', time: '10:30', tag: 'Отель', title: 'Оставить вещи в «Замковом»',
      text: 'Заезд обычно позже, поэтому заранее договоритесь о раннем приезде, парковке и хранении багажа. Если выбран другой отель, скорректируйте эту точку.',
      actions: [{ label: 'Позвонить в отель', url: 'tel:+375232750460' }]
    },
    {
      id: 'd1-arrive', time: '11:15', tag: 'Без опозданий', title: 'Пл. Ленина, 4а',
      text: 'Гомельский филиал Ветковского музея — в парке, за Петропавловским собором. Приехать за 45 минут, выгулять собаку и спокойно найти вход.',
      actions: [{ label: 'Открыть точку', url: 'https://yandex.by/maps/?text=Гомель%20площадь%20Ленина%204а' }]
    },
    {
      id: 'd1-batleika', time: '12:00', tag: 'Главное событие', title: '«Батлейка в Ветковском»',
      text: 'Батлеечное представление «Царь Ирод». Билет 13 BYN с человека. Запись обязательна; окончание в афише не указано, поэтому резерв — до 13:30. Посещение с собакой надо согласовать.',
      actions: [{ label: 'Записаться по телефону', url: 'tel:+375232509698' }, { label: 'Афиша', url: 'https://ru.vetka-museum.by/novosti/batlejka-v-vetkovskom-25-12-27-12-06-01' }]
    },
    {
      id: 'd1-checkin', time: '13:45', tag: 'Пауза', title: 'Заселение и лёгкий обед',
      text: 'Вернуться в отель, оформить проживание с собакой, подписать договор и немного отдохнуть. Не планируйте долгий ресторанный обед перед дорогой в Ветку.', actions: []
    },
    {
      id: 'd1-vetka-drive', time: '14:30', tag: 'Автомобиль', title: 'Гомель → Ветка',
      text: 'Ориентир — 45 минут. Музей работает до 18:00, касса и вход на экспозицию — до 17:30.',
      actions: [{ label: 'Маршрут к музею', url: 'https://yandex.by/maps/?rtext=Гомель%20Гагарина%206~Ветка%20Красная%20площадь%205&rtt=auto' }]
    },
    {
      id: 'd1-vetka', time: '15:15', tag: 'Музей', title: 'Ветковский музей',
      text: 'Красная площадь, 5. Иконы, книги, чеканка, рушники и купеческий интерьер. Обзорная экскурсия — по предварительной записи. Правила посещения с собакой заранее уточнить.',
      actions: [{ label: 'Заказ экскурсии', url: 'tel:+375233042749' }, { label: 'Режим и цены', url: 'https://ru.vetka-museum.by/vremya-raboty-i-tseny' }]
    },
    {
      id: 'd1-return', time: '17:00', tag: 'Автомобиль', title: 'Возвращение в Гомель',
      text: 'Выезд не позднее 17:00. Если музей затянется, сократите вечернюю прогулку, а не скорость на зимней дороге.',
      actions: [{ label: 'Маршрут в отель', url: 'https://yandex.by/maps/?rtext=Ветка%20Красная%20площадь%205~Гомель%20Гагарина%206&rtt=auto' }]
    },
    {
      id: 'd1-dinner', time: '19:00', tag: 'Ужин', title: 'Le Cafe или ужин в номере',
      text: 'Le Cafe: пр-т Ленина, 29а. Подтвердите праздничный график, стол и собаку. Запасной спокойный вариант — заранее заказанный ужин в номере.',
      actions: [{ label: 'Позвонить в Le Cafe', url: 'tel:+375445976227' }, { label: 'Маршрут', url: 'https://yandex.by/maps/?text=Гомель%20проспект%20Ленина%2029а' }]
    },
    {
      id: 'd1-church', time: 'Вечер', tag: 'По подтверждению', title: 'Рождественское богослужение',
      text: 'Точное расписание на 2027 год пока не опубликовано. Уточните у дежурного священника время навечерия и ночной литургии; не считайте 17:00 или 23:30 подтверждёнными.',
      actions: [{ label: 'Дежурный священник', url: 'tel:+375232509192' }, { label: 'Расписание собора', url: 'https://soborgomel.cerkov.ru/raspisanie-bogosluzhenij/' }]
    }
  ],
  day2: [
    {
      id: 'd2-breakfast', time: '08:30', tag: 'Завтрак', title: 'Завтрак в отеле',
      text: 'Уточните при бронировании время завтрака на праздник и можно ли находиться с собакой в зале. Если нет — Varka или завтрак в номере.', actions: []
    },
    {
      id: 'd2-checkout', time: '09:30', tag: 'Отель', title: 'Выезд, вещи и машина',
      text: 'Оставьте багаж в отеле или в машине. Договоритесь о позднем выезде, если хотите вернуться после экскурсии.', actions: []
    },
    {
      id: 'd2-guide', time: '11:00', tag: 'Нужна бронь', title: 'Экскурсия на белорусском',
      text: 'Предложенный гид — Вероника с Белкрая. Точка опубликованного маршрута: Советская, 1, пл. Ленина. Просим 2–2,5 часа: дворец и парк, Сож, купеческие улицы, Шабуневский и муралы. Язык, дату, цену и собаку подтвердить.',
      actions: [{ label: 'Открыть Белкрай', url: 'https://belkraj.by/belarus/gomel/experience/progulka-po-gorodu' }, { label: 'Точка встречи', url: 'https://yandex.by/maps/?text=Гомель%20Советская%201' }]
    },
    {
      id: 'd2-lunch', time: '13:30', tag: 'Обед', title: 'Обед и согреться',
      text: 'Заложите 60–75 минут. Выбирайте заранее подтверждённое pet-friendly место; при морозе сократите уличную часть до и после обеда.', actions: [{ label: 'Позвонить в Le Cafe', url: 'tel:+375445976227' }]
    },
    {
      id: 'd2-circus', time: '15:00', tag: 'Афиша подтверждена', title: '«Королевский цирк»',
      text: 'Гомельский государственный цирк. Сеанс 15:00; длительность около 2 ч 15 мин с антрактом. Другие сеансы — 11:00 и 18:30. Билеты не куплены; собаку в цирк не берите без отдельного разрешения.',
      actions: [{ label: 'Касса цирка', url: 'tel:+375232337786' }, { label: 'Расписание', url: 'https://gomel-circus.narod.ru/a/afisha.htm' }]
    },
    {
      id: 'd2-evening', time: '18:30', tag: 'Гибкий вечер', title: 'Ужин или рождественский концерт',
      text: 'Концерт Гомельской епархии на 7 января 2027 пока не анонсирован. Проверьте ОКЦ: ул. Ланге, 17. Если концерта нет — ранний ужин. Есть и второй сеанс цирка в 18:30, если дневной не подошёл.',
      actions: [{ label: 'Касса ОКЦ', url: 'tel:+375445444401' }, { label: 'Афиша ОКЦ', url: 'https://gomelokc.by/category/afisha/' }]
    },
    {
      id: 'd2-return', time: '20:00', tag: 'Решение на месте', title: 'Возвращение в Минск',
      text: 'Выезжайте только при хорошей погоде и отдохнувшем водителе. Безопасная альтернатива — дополнительная ночь в Гомеле; её нужно бронировать заранее.',
      actions: [{ label: 'Маршрут в Минск', url: 'https://yandex.by/maps/?rtext=Гомель~Минск&rtt=auto' }]
    }
  ]
};

const audio = {
  ru: {
    label: 'Русский', lang: 'ru-RU',
    text: 'Го́мель начинается с реки. Сож связывает древнее городище, дворцовый берег и современный центр. У пешеходного моста посмотрите на воду и подумайте, почему город рос именно здесь.\n\nДворец Румя́нцевых и Паске́вичей — парадная часть ансамбля. Но не менее интересны тихие улицы Баумана, Билецкого и Пушкина: купеческие дома, деревянные наличники и дворики показывают Го́мель не как открытку, а как живой город.\n\nНа улице Кирова, 44 найдите портрет Станислава Шабуне́вского. Архитектор проектировал этот дом, но не завершил работу: его репрессировали. Половина лица на мурале — знак прерванного пути. От парадного дворца к этому портрету — всего один переход, а история звучит совсем по-другому.'
  },
  be: {
    label: 'Беларуская', lang: 'be-BY',
    text: 'Го́мель пачынаецца з ракі. Сож злучае старажытнае гарадзішча, палацавы бераг і сучасны цэнтр. Каля пешаходнага мasta паглядзіце на ваду і падумайце, чаму горад расла менавіта тут.\n\nПалац Румя́нцавых і Паске́вічаў — парадная частка ансамбля. Але не менш цікавыя ціхія вуліцы Баўмана, Білецкага і Пушкіна: купецкія дамы, драўляныя ліштвы і дворыкі паказваюць Го́мель не як паштоўку, а як жывы горад.\n\nНа вуліцы Кірава, 44 знайдзіце партрэт Станіслава Шабуне́ўскага. Архітэктар праектаваў гэты дом, але не завяршыў працу: яго рэпрэсавалі. Палова твару на мурале — знак перарванага шляху. Ад параднага палаца да гэтага партрэта — толькі адзін пераход, а гісторыя гучыць зусім інакш.'
  }
};
// A Belarusian TTS voice should read “моста”, not a Latin transliteration.
audio.be.text = audio.be.text.replace('мasta', 'моста');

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
function setAudioLanguage(language) {
  window.speechSynthesis?.cancel();
  audioLang = language;
  const entry = audio[language];
  audioText.textContent = entry.text;
  audioText.style.whiteSpace = 'pre-line';
  document.querySelectorAll('.audio-tab').forEach(tab => {
    const selected = tab.dataset.lang === language;
    tab.setAttribute('aria-selected', String(selected));
    if (selected) audioText.setAttribute('aria-labelledby', tab.id);
  });
  document.querySelector('#speech-status').textContent = 'Озвучка использует голос вашего устройства. Белорусский голос может отсутствовать; текст остаётся доступен.';
  document.querySelector('#speak-btn').lastChild.textContent = 'Слушать';
}
document.querySelectorAll('.audio-tab').forEach((tab, index, tabs) => {
  tab.addEventListener('click', () => setAudioLanguage(tab.dataset.lang));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next.focus();
    setAudioLanguage(next.dataset.lang);
  });
});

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
  const entry = audio[audioLang];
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
    const cache = await caches.open('gomel-guide-v1');
    const requests = await cache.keys();
    toast(requests.length >= 8 ? `Офлайн-копия готова: ${requests.length} файлов` : 'Копия ещё создаётся. Откройте гид с интернетом и повторите через минуту.');
  } catch {
    toast('Не удалось проверить кеш. Откройте гид по localhost или HTTPS.');
  }
});

setDay('day1');
setAudioLanguage('ru');

/* Ролики и кадры для сайта. Одна строка = одна запись, порядок как в списке. Пустой список прячет галерею.
   Первая запись стоит крупно, следующие четыре рядом, остальные открываются в просмотре.

   Ролик:  {video:'https://youtu.be/XXXXXXXXXXX', ru:'Анонс', en:'Announcement'},
           подходят ссылки YouTube (обычные, youtu.be, shorts), VK Видео (vkvideo.ru/video-1_2) и файл mp4.
           Для VK и mp4 нужна картинка-обложка: poster:'shots/имя.webp'
   Кадр:   {shot:'имя', ru:'Подпись', en:'Caption'},
           файлы лежат в bureau/shots: имя.webp (большой) и имя-s.webp (маленький).
           Их делает скрипт «сайт-скриншоты.py» из обычных снимков.                                   */
/* Ссылка на демо. Пустая строка: на странице написано «Демо скоро». Адрес файла или страницы загрузки: появится красная кнопка «Скачать демо». */
const DEMO = 'https://github.com/perseval-BLR/demolition-bureau/releases/download/demo-0.2/DemolitionBureau-Demo-Setup.exe';

/* Другие места, где лежит демо. Пустая строка: пункта в меню «Скачать демо» нет. */
const STORES = {itch:'https://discosamovar.itch.io/demolition-bureau', jolt:'https://gamejolt.com/games/demolition-bureau/1141829'};

/* Трейлер на YouTube, полные ссылки на русский и английский ролик. Русский на странице играет из файла bureau/film/trailer.mp4 (в России YouTube не открывается), ссылка на YouTube стоит под ним. */
const TRAILER = {ru:'https://youtu.be/ddfug90iO-A', en:'https://youtu.be/S3q4nFZN8WY'};
const en = () => document.documentElement.lang == 'en';
const trailer = () => en() ? TRAILER.en : ''; /* для главной страницы студии: пусто = файл */

const MEDIA = {
  bureau: [
    {get video(){return en()?TRAILER.en||'film/trailer-en.mp4':'film/trailer.mp4'}, get link(){return en()?TRAILER.en:TRAILER.ru}, poster:'shots/cover.webp', ru:'Трейлер', en:'Trailer'},
    {shot:'rise', ru:'Скворечник', en:'The Birdhouse'},
    {shot:'meteor', ru:'Метеорит', en:'Meteor'},
    {shot:'wave', ru:'Перегрузка кольца', en:'The ring overloads'},
    {shot:'twister', ru:'Смерч', en:'Tornado'},
    {shot:'lift', ru:'Космический лифт', en:'Space elevator'},
    {shot:'hole', ru:'Чёрная дыра', en:'Black hole'},
    {shot:'street', ru:'Нижняя улица', en:'The lower street'},
    {shot:'sand', ru:'Песочные часы треснули', en:'The hourglass breaks'},
    {shot:'bolt', ru:'Гроза', en:'Thunderstorm'},
    {shot:'desk', ru:'Пульт', en:'The remote'},
    {shot:'flywheel', ru:'Маховик', en:'Flywheel'},
  ],
};

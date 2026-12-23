/* Ролики и кадры для сайта. Одна строка = одна запись, порядок как в списке. Пустой список прячет галерею.

   Ролик:  {video:'https://youtu.be/XXXXXXXXXXX', ru:'Анонс', en:'Announcement'},
           подходят ссылки YouTube (обычные, youtu.be, shorts), VK Видео (vkvideo.ru/video-1_2) и файл mp4.
           Для VK и mp4 нужна картинка-обложка: poster:'shots/имя.webp'
   Кадр:   {shot:'имя', ru:'Подпись', en:'Caption'},
           файлы лежат в bureau/shots: имя.webp (большой) и имя-s.webp (маленький).
           Их делает скрипт «сайт-скриншоты.py» из обычных снимков.                                   */
const MEDIA = {
  bureau: [
  ],
};

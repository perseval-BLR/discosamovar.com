/* Ролики и кадры для сайта. Одна строка = одна запись, порядок как в списке. Пустой список прячет галерею.
   Первая запись стоит крупно, следующие четыре рядом, остальные открываются в просмотре.

   Ролик:  {video:'https://youtu.be/XXXXXXXXXXX', ru:'Анонс', en:'Announcement'},
           подходят ссылки YouTube (обычные, youtu.be, shorts), VK Видео (vkvideo.ru/video-1_2) и файл mp4.
           Для VK и mp4 нужна картинка-обложка: poster:'shots/имя.webp'
   Кадр:   {shot:'имя', ru:'Подпись', en:'Caption'},
           файлы лежат в bureau/shots: имя.webp (большой) и имя-s.webp (маленький).
           Их делает скрипт «сайт-скриншоты.py» из обычных снимков.                                   */
const MEDIA = {
  bureau: [
    {video:'https://youtu.be/iCYcc62bCfQ', poster:'shots/trailer.webp', ru:'Анонс игры', en:'Announcement'},
    {shot:'winter', ru:'Взрыв у пятиэтажки, зима', en:'A blast at the five-storey block, winter'},
    {shot:'cow', ru:'Смерч уносит и корову, и дворника', en:'The tornado takes the cow and the janitor along'},
    {shot:'flood', ru:'Потоп', en:'Flood'},
    {shot:'charges', ru:'Расстановка зарядов', en:'Placing the charges'},
    {video:'film/gameplay.mp4', poster:'shots/gameplay.webp', ru:'Геймплей, 30 секунд', en:'Gameplay, 30 seconds'},
    {shot:'night', ru:'Ночной взрыв', en:'A blast at night'},
    {shot:'whale', ru:'Кит с неба', en:'A whale from the sky'},
    {shot:'panel', ru:'Обвал панельного дома', en:'A panel block coming down'},
    {shot:'janitor', ru:'Дворник и ударная волна', en:'The janitor and the shock wave'},
    {shot:'terms', ru:'Место, сезон, погоду, время и стихию можно менять', en:'Place, season, weather, time and disaster can be changed'},
    {shot:'eyes', ru:'Вид от первого лица', en:'First-person view'},
    {shot:'salvo', ru:'Залп', en:'Salvo'},
    {shot:'meteor', ru:'Метеорит прилетает после взрыва', en:'A meteorite arrives after the blast'},
    {shot:'tornado', ru:'Смерч добивает дом', en:'A tornado finishes the house'},
    {shot:'report', ru:'Акт о сносе: сосед разбит, заказ не засчитан', en:'Demolition report: the neighbour is wrecked, the order is not accepted'},
  ],
};

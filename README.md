# Weather App with API Integration

Небольшой сайт, который показывает текущую погоду в выбранном городе. Работает в браузере без сборки и сервера приложения.

## Возможности

- Поиск города по названию латиницей или кириллицей (кнопка Search или Enter).
- Температура, влажность, скорость ветра и состояние погоды с иконкой.
- Погода в Бишкеке при первом открытии.
- Последний найденный город сохраняется в `localStorage`.
- Сообщения о загрузке и ошибках, индикатор подключения к API.
- Если API не отвечает 10 секунд, показывается сообщение об ошибке.
- Подходит для телефона и компьютера.

## Ссылки

- Website: https://kutmankairatov.github.io/weather-app/
- Figma: https://www.figma.com/design/HWNxzNRVXpeZXa2rc72Hji/Weather-App?node-id=1-2
- Presentation: https://kutmankairatov.github.io/weather-app/presentation.pdf

## QR-коды

| Сайт | Макет Figma | Презентация |
|:---:|:---:|:---:|
| <img src="qr-site.png" width="200" alt="QR сайт"> | <img src="qr-figma.png" width="200" alt="QR Figma"> | <img src="qr-presentation.png" width="200" alt="QR презентация"> |

## Автор

Кайратов Кутман, группа SCA-25A.

## Технологии

HTML, CSS, JavaScript (без фреймворков), Open-Meteo API, GitHub Pages.

## Файлы

- `index.html` — структура страницы;
- `normalize.css` — сброс стилей браузера;
- `style.css` — оформление;
- `script.js` — запросы к API и вывод данных;
- `.github/workflows/static.yml` — публикация на GitHub Pages.

## Как работает

1. `getWeather(city)` отправляет название города в Geocoding API и получает координаты.
2. По координатам запрашивается текущая погода.
3. `showWeather()` выводит данные на страницу.
4. `getCondition()` превращает код погоды в текст и иконку.
5. `saveCity()` запоминает последний найденный город.

## Внешний API

[Open-Meteo](https://open-meteo.com/) — для некоммерческого использования ключ не нужен.

- `GET https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1`
- `GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`

## Установка

Нужен только современный браузер и интернет. Библиотеки и API-ключ не нужны.

1. Скачайте проект:

```bash
git clone https://github.com/KutmanKairatov/weather-app.git
cd weather-app
```

Без Git: на странице репозитория нажмите **Code → Download ZIP** и распакуйте архив.

## Запуск

Откройте `index.html` в браузере или запустите локальный сервер (нужен Python):

```bash
python -m http.server 8000
```

Затем откройте `http://localhost:8000`.

## Как пользоваться

1. Введите название города в поле поиска.
2. Нажмите **Search** или Enter.
3. Посмотрите температуру, состояние погоды, влажность и скорость ветра.

## Публикация

При каждом изменении ветки `main` GitHub Actions заново публикует сайт на GitHub Pages.

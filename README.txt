GTA Lviv City — пакет для GitHub Pages / APK

ВАЖЛИВО: завантаж three.js і поклади поруч з index.html під іменем three.min.js:
  https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js
(без цього гра візьме бібліотеку з інтернету; для офлайн-APK файл потрібен локально.)

GitHub Pages:
 1. Створи репозиторій на github.com, завантаж усі файли з цієї папки в корінь.
 2. Settings -> Pages -> Source: "Deploy from a branch", гілка main, папка /(root).
 3. Через хвилину гра відкриється на https://<логін>.github.io/<репозиторій>/

APK:
 - Найпростіше: pwabuilder.com -> встав посилання на твій GitHub Pages -> Package for Android.
 - Або Capacitor: npm i @capacitor/core @capacitor/cli @capacitor/android; npx cap init; поклади файли в www; npx cap add android; npx cap open android.

Голос: озвучка працює через голоси пристрою; для української потрібен голос uk-UA
(Android: Налаштування -> Мова -> Синтез мовлення -> Google, завантажити українську).

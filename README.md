# Ruta B1 · Buenos Aires

Офлайн-тренажёр для категории B1 в CABA. 70 авторских вопросов на испанском и русском, включая 10 схем дорожных знаков. Это учебная выборка. Совпадение с реальными билетами и полнота покрытия не гарантируются.

Тренировка выбирает 10 наименее изученных вопросов. В экзамене 40 случайных заданий без повторов, по 3 варианта, один верный. На решение отводится 45 минут, порог сдачи 34. До завершения можно вернуться и изменить выбор. Таймер продолжает идти в фоне по системным часам. При досрочной сдаче и по истечении времени пропуски учитываются как ошибки. Исправленный вопрос исчезает из повторения. История, последняя попытка и текущая сессия хранятся в localStorage. Очистка данных приложения удаляет прогресс.

## Источники, проверенные 29 декабря 2026

- [Материалы GCBA и время экзамена](https://buenosaires.gob.ar/gobierno-y-vinculo-ciudadano/licencias-de-conducir/material-de-estudio-para-examen-teorico). Страница маркирует пособие как издание 2023 года.
- [PDF по ссылке GCBA](https://buenosaires.gob.ar/sites/default/files/2026-11/MANUAL_Vehiculo_4Ruedas.pdf). Поле page в web/bank.js задаёт номер страницы файла с обложкой. Городские скорости на с. 72, федеральные на с. 73, знаки на с. 185–188.
- [Формат и проходной балл, раздел B](https://documentosboletinoficial.buenosaires.gob.ar/publico/PE-DIS-SECGVC-DGHC-562-25-ANX.pdf#page=96).
- [Парковка в CABA](https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/normas-de-estacionamiento).
- [Ley 24.449, национальное регулирование](https://www.argentina.gob.ar/normativa/nacional/818/actualizacion). В других юрисдикциях возможны отличия.

Обновления базы требуют новой сборки. При изменении порядка записей смените ключ ruta1 либо перенесите сохранённые индексы.

## Сборка

Android 8+ с современным Android System WebView. Установите JDK 17, Android SDK Platform 35, Build Tools 35.0.0 и zip. Задайте ANDROID_HOME и выполните ./build.sh в Linux. Файл out/Ruta-B1-debug.apk подписывается локальным тестовым ключом. Для обновления поверх предыдущей установки нужен тот же ключ. Не публикуйте ключи в Git. Для тестовой сборки допускается переменная ECJ с путём к компилятору Eclipse.

iOS 16+ на Mac с Xcode и XcodeGen. Выполните xcodegen generate в корне, откройте RutaB1.xcodeproj, выберите симулятор или свою команду подписи и iPhone, нажмите Run. Это проект для разработки, без оформления App Store.

Для просмотра без сборки откройте web/index.html в актуальном браузере. Для тестов установите Python Playwright, выполните python -m playwright install chromium и python test.py. Можно задать CHROME с путём к Chromium.

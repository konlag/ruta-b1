# Ruta B1 · Buenos Aires

[Скачать тестовый APK для Android](https://github.com/konlag/ruta-b1/raw/refs/heads/main/apk/Ruta-B1-debug.apk)

[Релизы GitHub](https://github.com/konlag/ruta-b1/releases) · [Изменения в 0.2.1](releases/v0.2.1.md)

Версия 0.2.1. Офлайн-тренажёр для CABA на испанском и русском языках. На главном экране — общий прогресс по 530 заданиям, включая 460 адаптаций архивной категории B и 70 дополнительных вопросов по пособию. Часть тем пересекается. Действующий экзаменационный банк CABA и точная доля совпадений неизвестны.

## Как устроена база

- [Preguntas de examen – Categoría B, июнь 2019, копия BN Autoescuela](https://bnautoescuela.com.ar/wp-content/uploads/2019/07/nuevas-preguntas-para-el-examen-manejo-categoria_b-2019.pdf). В документе Dirección General Habilitación de Conductores y Transporte, Ciudad de Buenos Aires, 153 страницы. Из него получены порядок 460 заданий и 275 иллюстраций, преобразованных в WebP для автономного использования. SHA-256 исходного PDF — 23922257b29b334f21cebef6b0472f67c61f25bc0d5363716d98ebb0713c7d8a.
- [Копия Autoescuela City в каталоге 2026 года](https://autoescuelacity.com.ar/wp-content/uploads/2026/02/Preguntas-para-examen-categoria-b-autoescuelacity.pdf) тоже основана на пособии 2019 года. Её нумерация не используется. Для дополнительного сравнения структуры и ответов использован [неофициальный проект Константина Богомолова](https://github.com/bogkonstantin/test-conducir-buenos-aires).
- В web/archive.js поле ref — порядковый номер в июньском файле, начиная с 1. Поле page — страница архива. Поле note содержит пояснение к отдельным изменённым правилам. Задания и ответы переформулированы на двух языках, часть сюжетов заменена, в том числе вопросы по устаревшим статистическим данным. Для вопросов с двумя вариантами составлен третий. В отдельных случаях сохранена только тема исходного задания. Страница служит для поиска прототипа, архивный ответ может отличаться. Сами фотографии исторические.
- В web/media.js ключ иллюстрации равен ref минус один. В web/bank.js остаются дополнительные задания с номерами страниц пособия. В каждом массиве options правильный ответ хранится первым, при показе учитывается порядок ответов. У заданий, где выбирают букву на изображении, варианты расположены в алфавитном порядке.
- Обычная тренировка и экзамен берут только 460 адаптаций. В разделе «По темам» можно отдельно тренировать 12 тем и дополнительный набор. Для увеличения нажмите на изображение. Вопросы с ошибками попадают в общую очередь повторения.

## Проверка изменений правил

Сопоставлены отдельные темы и ответы, в частности карточки автомобиля, VTV, парковка, ограничения скорости и приоритеты. Полная юридическая проверка каждого вопроса не проводилась.

- [Кодекс CABA, файл февраля 2025 года](https://static.buenosaires.gob.ar/sites/default/files/2025-02/C%C3%B3digo%20de%20Tr%C3%A1nsito%20y%20Transporte.pdf) — разметка, приоритеты, манёвры, свет и пассажиры.
- [Скорости на дорогах CABA](https://buenosaires.gob.ar/VelocidadesSeguras).
- [VTV](https://buenosaires.gob.ar/tramites/verificacion-tecnica-vehicular-obligatoria), [продление прав](https://buenosaires.gob.ar/tramites/renovacion-de-licencia-de-conducir), [scoring](https://buenosaires.gob.ar/justicia/infracciones/sistema-de-evaluacion-permanente-de-conductores).
- [Изменения по cédula azul и cédula verde](https://www.argentina.gob.ar/node/424871).
- [Действия при ДТП](https://www.argentina.gob.ar/sites/default/files/guia_de_orientacion_a_la_ciudadania_2025.pdf).

## Режимы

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

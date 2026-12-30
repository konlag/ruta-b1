# Ruta B1 · Buenos Aires

[Скачать тестовый APK для Android](https://github.com/konlag/ruta-b1/releases/download/v0.3.0/Ruta-B1-0.3.0.apk)

[Релизы GitHub](https://github.com/konlag/ruta-b1/releases) · [Изменения в 0.3.0](releases/v0.3.0.md)

Версия 0.3.0. Офлайн-тренажёр для CABA на испанском и русском языках. На главном экране — общий прогресс по 530 заданиям, включая 460 оригинальных вопросов категории B из PDF 2019 года и 70 дополнительных вопросов по пособию. Часть тем пересекается. Действующий экзаменационный банк CABA и точная доля совпадений неизвестны.

## Как устроена база

- [Preguntas de examen – Categoría B, июнь 2019, копия BN Autoescuela](https://bnautoescuela.com.ar/wp-content/uploads/2019/07/nuevas-preguntas-para-el-examen-manejo-categoria_b-2019.pdf). В документе Dirección General Habilitación de Conductores y Transporte, Ciudad de Buenos Aires, 153 страницы. Из него получены порядок 460 заданий и 275 иллюстраций, преобразованных в WebP для автономного использования. SHA-256 исходного PDF — 23922257b29b334f21cebef6b0472f67c61f25bc0d5363716d98ebb0713c7d8a.
- Из PDF извлечены испанские вопросы и все варианты вместе с буквами в исходной последовательности. Порядковые номера присвоены приложением. Переносы строк адаптированы к экрану. Сохранены в том числе метки c. в № 182 и D. в № 446.
- В web/archive.js поле ref соответствует номеру в приложении, page — странице PDF, key — индексу выделенного варианта с нуля. В № 385 на стр. 127 оба ответа синие, поэтому key равен null. Вопрос не оценивается и исключён из экзамена. При подсчёте учитывается архивная разметка, включая устаревшие правила.
- Русский слой основан на [переводе из проекта Константина Богомолова](https://github.com/bogkonstantin/test-conducir-buenos-aires/blob/a3596c8774a68b6abb7f2ad575f4521b6d2fae8a/static/api/questions/category-b.json) с правками терминов, номеров и других неточностей. Перевод вспомогательный. Комментарии приложения хранятся отдельно в note.
- В web/media.js ключ иллюстрации равен ref минус один. Дополнительные 70 заданий из web/bank.js отделены от PDF и доступны через «По темам». Обычная тренировка и экзамен берут только задания из PDF.

Для сверки установите PyMuPDF и poppler-utils, скачайте июньский PDF и выполните `python tools/check_pdf.py original.pdf`. Проверяются SHA-256 файла, тексты, число и порядок ответов, страницы, маркировка вариантов и разметка ключа. Вторая проверка независимо извлекает текст через pdftotext и сравнивает все страницы без пробельных символов.

## Проверка изменений правил

Сопоставлены отдельные темы и ответы, в частности карточки автомобиля, VTV, парковка, ограничения скорости и приоритеты. Полная юридическая проверка каждого вопроса не проводилась.

- [Кодекс CABA, файл февраля 2025 года](https://static.buenosaires.gob.ar/sites/default/files/2025-02/C%C3%B3digo%20de%20Tr%C3%A1nsito%20y%20Transporte.pdf) — разметка, приоритеты, манёвры, свет и пассажиры.
- [Скорости на дорогах CABA](https://buenosaires.gob.ar/VelocidadesSeguras).
- [VTV](https://buenosaires.gob.ar/tramites/verificacion-tecnica-vehicular-obligatoria), [продление прав](https://buenosaires.gob.ar/tramites/renovacion-de-licencia-de-conducir), [scoring](https://buenosaires.gob.ar/justicia/infracciones/sistema-de-evaluacion-permanente-de-conductores).
- [Изменения по cédula azul и cédula verde](https://www.argentina.gob.ar/node/424871).
- [Действия при ДТП](https://www.argentina.gob.ar/sites/default/files/guia_de_orientacion_a_la_ciudadania_2025.pdf).

## Режимы

Тренировка выбирает 10 наименее изученных вопросов. В экзамене 40 случайных заданий без повторов, по 2 или 3 варианта в соответствии с архивом, один верный. На решение отводится 45 минут, порог сдачи 34. До завершения можно вернуться и изменить выбор. Таймер продолжает идти в фоне по системным часам. При досрочной сдаче и по истечении времени пропуски учитываются как ошибки. Исправленный вопрос исчезает из повторения. История, последняя попытка и текущая сессия хранятся в localStorage. Очистка данных приложения удаляет прогресс.

## Отдельный режим «Актуальные ПДД» (разработка)

Этот режим не является действующим официальным экзаменационным банком. В него входят 22 отдельно сверенных задания: 6 оригинальных вопросов с неизменёнными ключами (№ 96, 109, 269, 271, 272, 296), 10 ранее созданных учебных заданий и 6 новых учебных вопросов. Остальные 2019 вопросы не считаются автоматически актуальными. Проверка по состоянию на 30 декабря 2026 года.

- Источники, дата проверки и список допущенных заданий находятся в `web/current-rules.js`; для каждого проверенного ответа указывается официальный источник.
- № 98–100, 108, 297 и 298 доступны как архивные вопросы, но исключены из проверенной подборки. Отдельное предупреждение объясняет отличие от текущего режима. № 385 по-прежнему не оценивается.
- [Парковка в CABA](https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/normas-de-estacionamiento): на обычных улицах по общему правилу парковка возможна с обеих сторон; на проспектах в рабочие дни запрет с 7 до 21 с обеих сторон. Знаки и специальные ограничения имеют приоритет.
- [Verificación Técnica Obligatoria](https://buenosaires.gob.ar/tramites/verificacion-tecnica-vehicular-obligatoria): для личных авто CABA первая VTO после пяти полных лет с регистрации, в соответствующий месяц; пробег больше не определяет время первого осмотра.
- [Скорости и особые ограничения](https://buenosaires.gob.ar/VelocidadesSeguras), [продление прав](https://buenosaires.gob.ar/tramites/renovacion-de-licencia-de-conducir), [cédula verde и cédula azul](https://www.argentina.gob.ar/node/424871).
- Отдельные точность и работа над ошибками; прежняя история и исходная нумерация сохраняются. Оригинальные задания, варианты и иллюстрации (web/archive.js, web/bank.js, web/media.js) не изменены. Новые задания добавлены в конце общего массива, поэтому индексы существующих записей не сдвигаются.

## Источники, проверенные 29 декабря 2026

- [Материалы GCBA и время экзамена](https://buenosaires.gob.ar/gobierno-y-vinculo-ciudadano/licencias-de-conducir/material-de-estudio-para-examen-teorico). Страница маркирует пособие как издание 2023 года.
- [PDF по ссылке GCBA](https://buenosaires.gob.ar/sites/default/files/2026-11/MANUAL_Vehiculo_4Ruedas.pdf). Поле page в web/bank.js задаёт номер страницы файла с обложкой. Городские скорости на с. 72, федеральные на с. 73, знаки на с. 185–188.
- [Формат и проходной балл, раздел B](https://documentosboletinoficial.buenosaires.gob.ar/publico/PE-DIS-SECGVC-DGHC-562-25-ANX.pdf#page=96).
- [Парковка в CABA](https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/normas-de-estacionamiento).
- [Ley 24.449, национальное регулирование](https://www.argentina.gob.ar/normativa/nacional/818/actualizacion). В других юрисдикциях возможны отличия.

Обновления базы требуют новой сборки. С версии 0.3.0 для оригинальных вопросов используется ключ ruta-pdf-2019. История до обновления читается отдельно из ruta1. Старые попытки и ошибки по адаптациям не применяются к оригинальным формулировкам.

## Сборка

Android 8+ с современным Android System WebView. Установите JDK 17, Android SDK Platform 35, Build Tools 35.0.0 и zip. Задайте ANDROID_HOME и выполните ./build.sh в Linux. Файл out/Ruta-B1-debug.apk подписывается локальным тестовым ключом. Для обновления поверх предыдущей установки нужен тот же ключ. Не публикуйте ключи в Git. Для тестовой сборки допускается переменная ECJ с путём к компилятору Eclipse.

iOS 16+ на Mac с Xcode и XcodeGen. Выполните xcodegen generate в корне, откройте RutaB1.xcodeproj, выберите симулятор или свою команду подписи и iPhone, нажмите Run. Это проект для разработки, без оформления App Store.

Для просмотра без сборки откройте web/index.html в актуальном браузере. Для тестов установите Python Playwright, выполните python -m playwright install chromium и python test.py. Можно задать CHROME с путём к Chromium.

// Each record contains a PDF page, prompt, correct option and two distractors. ES/RU pairs.
const bank = `
72|En una calle común de CABA sin otra señal, ¿cuál es la máxima para un auto?|Какой общий предел скорости для легковой машины на обычной улице CABA без особых знаков?|40|60|30
72|¿Qué máxima general rige en una avenida de CABA sin señal especial?|Какой общий предел действует на проспекте CABA без особых знаков?|60|50|70
72|¿Cuál es el límite general en un pasaje de CABA?|Каков общий предел в узком проезде (pasaje) в CABA?|20|30|40
72|En una autopista de CABA, ¿qué máxima general corresponde a un auto sin otra indicación?|Каков общий предел для легкового авто на автомагистрали CABA при отсутствии других указаний?|100|120|130
73|Según la Ley Nacional, ¿qué máxima general tiene un auto en una ruta rural convencional?|Каков федеральный предел для легкового авто на обычной загородной дороге?|110|100|130
73|Fuera de la ciudad, ¿qué máxima general fija la ley nacional para autos en semiautopista?|Каков федеральный предел для легковых авто на загородной дороге типа semiautopista?|120|110|130
73|¿Qué máxima general fija la ley nacional para autos en autopista rural?|Каков федеральный предел для легковой машины на загородной автомагистрали?|130|110|100
73|¿Qué mínima general indica el manual para autopistas con tránsito fluido y sin otra señal?|Какую минимальную скорость указывает пособие для автомагистрали при свободном движении без иных знаков?|60|40|80
74|Si la visibilidad es mala, ¿cómo se elige la velocidad?|Как выбрать скорость при плохой видимости?|La que permita dominar el auto dentro del límite|В пределах ограничения, сохраняя контроль над машиной|Siempre la máxima autorizada|Всегда ехать с максимально разрешённой|La del vehículo más rápido|Как у самой быстрой машины
69|Al aumentar la velocidad, ¿qué pasa con el campo visual?|Как меняется поле зрения с ростом скорости?|Se estrecha|Сужается|Se amplía|Расширяется|No cambia|Не меняется
70|¿Qué incluye la distancia total de detención?|Из чего состоит остановочный путь?|Reacción y frenado|Путь за время реакции и тормозной путь|Sólo frenado|Только тормозной путь|Sólo reacción|Только путь за время реакции
70|A 50 km/h, ¿cuánto avanzás en un segundo antes de frenar?|Сколько проедет машина за секунду до начала торможения при 50 км/ч?|Unos 14 m|Около 14 м|Unos 5 m|Около 5 м|Unos 50 m|Около 50 м
71|En buenas condiciones, ¿qué intervalo mínimo recomienda el manual con el auto de adelante?|Какой минимальный интервал до машины впереди рекомендует пособие в хороших условиях?|2 segundos|2 секунды|Medio segundo|Полсекунды|1 segundo|1 секунда
64|Sin señales, dos autos llegan por calles de igual jerarquía y siguen derecho. ¿Quién pasa primero?|Два авто едут прямо по равнозначным улицам без знаков и светофоров. У кого приоритет?|El que llega por la derecha|У того, кто приближается справа|El de la izquierda|У того, кто слева|El más grande|У более крупного
64|En CABA, una calle cruza una avenida sin señales ni semáforo. ¿Quién tiene prioridad entre dos autos que siguen recto?|В CABA улица пересекает проспект без знаков и светофоров. Обе машины едут прямо. У кого приоритет?|El que va por la avenida|У машины на проспекте|Siempre el que viene por la calle|Всегда у машины с улицы|El que toca bocina|У того, кто посигналит
64|Hay verde pero la salida del cruce está bloqueada. ¿Qué hacés?|Свет зелёный, но выезд с перекрёстка заблокирован. Что делать?|Espero antes del cruce|Ждать перед перекрёстком|Avanzo hasta la mitad|Выехать на середину|Ocupo la senda peatonal|Встать на переходе
64|Se enciende el verde y un peatón aún está cruzando. ¿Qué corresponde?|Загорелся зелёный, а пешеход ещё на переходе. Как поступить?|Dejar que termine de cruzar|Дать ему закончить переход|Pasar por delante|Проехать перед ним|Apurarlo con la bocina|Поторопить сигналом
64|¿Cómo se cruza con amarillo intermitente?|Как проезжать на мигающий жёлтый?|Con precaución y respetando prioridades|Осторожно, соблюдая приоритет|Con prioridad absoluta|С безусловным приоритетом|Esperando siempre el verde|Всегда ждать зелёного
64|¿Qué exige una luz roja intermitente?|Что требует мигающий красный?|Detenerse y seguir sólo si es seguro|Остановиться и продолжить, когда безопасно|Sólo reducir la velocidad|Только снизить скорость|Avanzar como con verde|Ехать как на зелёный
64|Con luz roja fija y línea de detención, ¿dónde parás?|Где остановиться на постоянный красный при наличии стоп-линии?|Antes de la línea|Перед линией|En la senda peatonal|На переходе|Pasada la esquina|За перекрёстком
66|Dos autos sin remolque no caben juntos en una pendiente angosta. ¿Quién pasa primero?|Два авто без прицепов не могут разъехаться на узком склоне. Кто проедет первым?|El que sube|Кто едет вверх|El que baja|Кто едет вниз|El más rápido|Кто едет быстрее
66|Un obstáculo ocupa tu carril y viene un auto de frente. ¿Quién debe ceder?|В вашей полосе препятствие, навстречу едет машина. Кто уступает?|Yo, porque mi carril está obstruido|Я, поскольку препятствие на моей стороне|El que viene de frente|Встречный водитель|El vehículo más liviano|Водитель более лёгкой машины
66|Sin señales, se cruzan un camino de tierra y uno pavimentado. ¿Cuál tiene prioridad?|Пересекаются грунтовая дорога и дорога с покрытием, знаков нет. Какая дорога главная?|El pavimentado|С покрытием|El de tierra|Грунтовая|El más angosto|Более узкая
66|Un colectivo señaliza que sale de su parada. ¿Qué debés hacer?|Автобус показывает, что отъезжает от остановки. Что делать?|Facilitar su incorporación|Дать ему выехать|Acelerar para cerrarle el paso|Ускориться и перекрыть ему путь|Circular a su lado sin dejar espacio|Ехать вплотную сбоку
62|Se acerca una ambulancia con sirena y balizas en servicio. ¿Cómo actuás?|Приближается скорая с сиреной и маячками на вызове. Ваши действия?|Facilito el paso sin crear peligro|Безопасно освобожу путь|La sigo de cerca|Поеду вплотную за ней|Mantengo mi lugar a toda costa|Ни за что не уступлю
75|¿Con qué anticipación se indica un giro en una esquina según el manual de CABA?|За сколько метров до поворота на перекрёстке включают поворотник по пособию CABA?|30 m|30 м|5 m|5 м|Al empezar a girar|В момент поворота
34|¿Qué separación lateral recomienda el manual al pasar a una bicicleta?|Какой боковой интервал рекомендует пособие при обгоне велосипеда?|1,5 m|1,5 м|0,5 m|0,5 м|0,8 m|0,8 м
59|Una señal transitoria de obra contradice una señal habitual. ¿Cuál prevalece?|Временный знак при ремонте противоречит постоянному. Какой важнее?|La transitoria|Временный|La habitual|Постоянный|La que permite ir más rápido|Разрешающий ехать быстрее
84|En una avenida común de CABA sin señal especial, ¿cuándo se prohíbe estacionar en días hábiles?|Когда в рабочие дни запрещена парковка на обычном проспекте CABA без особых знаков?|De 7 a 21|С 7 до 21|De 9 a 18|С 9 до 18|De 21 a 7|С 21 до 7
84|¿Cuándo se permite estacionar junto al carril de una ciclovía en CABA según la regla general?|Когда по общему правилу в CABA разрешена парковка со стороны велодорожки у её полосы?|Nunca|Никогда|Sólo de noche|Только ночью|Los domingos|По воскресеньям
84|¿Podés estacionar junto al cordón en una arteria con Metrobus sin habilitación especial?|Можно ли без специального разрешающего знака парковаться у бордюра на улице с Metrobus?|No, en ninguno de los dos lados|Нет, с обеих сторон запрещено|Sí, a la izquierda|Да, слева|Sí, los feriados|Да, по праздникам
84|Esperás diez minutos a un amigo con el motor encendido y balizas. ¿Qué es?|Вы десять минут ждёте друга с работающим мотором и аварийкой. Что это?|Estacionamiento|Стоянка|Una detención breve|Краткая остановка|Una emergencia|Аварийная ситуация
86|Si queda espacio para peatones, ¿se puede estacionar un auto sobre una vereda común?|Можно ли поставить машину на обычном тротуаре, оставив место пешеходам?|No|Нет|Sí, de noche|Да, ночью|Sí, con dos ruedas|Да, двумя колёсами
83|¿Podés detenerte en la senda peatonal para que baje alguien?|Можно ли остановиться на переходе для высадки пассажира?|No|Нет|Sí, con balizas|Да, с аварийкой|Sí, menos de un minuto|Да, меньше минуты
47|En CABA, ¿cuánto tiempo debés exhibir el cartel de principiante al obtener tu primera licencia de auto?|Как долго в CABA нужно показывать знак новичка после получения первых прав на авто?|6 meses|6 месяцев|Un mes|Месяц|2 años|2 года
47|¿Dónde se colocan los carteles de principiante en el auto?|Где разместить знаки начинающего водителя на автомобиле?|Abajo en el parabrisas y en la luneta|Внизу на лобовом и на заднем стекле|Sólo en la luneta|Только на заднем стекле|En las puertas delanteras|На передних дверях
47|Durante los primeros seis meses en CABA, ¿en qué vías no puede circular un principiante?|На какие дороги CABA новичку нельзя выезжать первые полгода?|Donde la máxima supera 70 km/h|С разрешённой скоростью выше 70 км/ч|Sólo donde supera 110 km/h|Только выше 110 км/ч|En todas las avenidas|На любые проспекты
47|¿Qué límite de alcohol en sangre rige para principiantes en CABA durante los dos primeros años?|Какой предел алкоголя в крови действует для новичков CABA в первые два года?|0,0 g/l|0,0 г/л|0,2 g/l|0,2 г/л|0,5 g/l|0,5 г/л
91|¿Cómo afecta el alcohol al tiempo de reacción?|Как алкоголь влияет на время реакции?|Lo aumenta|Увеличивает|Lo reduce|Сокращает|No lo modifica|Не влияет
91|¿Qué efecto tiene el alcohol sobre la visión periférica?|Как алкоголь влияет на периферическое зрение?|La reduce|Ухудшает|La mejora|Улучшает|No influye|Не влияет
94|En un viaje largo, ¿cada cuánto aconseja descansar el manual?|Как часто пособие советует делать перерывы в долгой поездке?|Cada 2 horas o 200 km|Каждые 2 часа или 200 км|Cada 5 horas|Каждые 5 часов|Sólo al llegar|Только по прибытии
79|Con niebla y dos marcas en V invertida visibles, ¿qué máxima indica el manual si no rige otra menor?|В тумане видны две перевёрнутые отметки V. Какой максимум указывает пособие, если нет более строгого ограничения?|60|40|80
79|Con niebla sólo se ve una V invertida. ¿Qué máxima indica esa marca?|В тумане видна одна перевёрнутая V. Какой предел задаёт разметка?|40|60|90
79|¿Qué luces usás al circular con niebla?|Какой свет включить при движении в тумане?|Bajas y antiniebla si hay|Ближний и противотуманные фары при наличии|Sólo balizas|Только аварийку|Altas|Дальний
80|Con lluvia, ¿a qué intervalo aconseja pasar desde los dos segundos habituales?|До какого интервала пособие советует увеличить обычные две секунды в дождь?|4 segundos|4 секунды|1 segundo|1 секунды|Mantener 2 segundos|Оставить 2 секунды
80|¿Qué sucede durante el aquaplaning?|Что происходит при аквапланировании?|Una capa de agua separa la cubierta del suelo|Слой воды отделяет шину от дороги|Mejora la adherencia|Сцепление улучшается|Baja la presión del neumático de inmediato|Мгновенно падает давление в шине
80|¿Por qué puede ser peligroso el comienzo de una lluvia leve?|Чем опасно начало небольшого дождя?|El agua se mezcla con grasa y suciedad|Вода смешивается с жиром и грязью|Aumenta el agarre del neumático|Усиливается сцепление шин|Se seca el pavimento|Покрытие становится сухим
58|Un agente ordena detenerse pese al verde. ¿Qué hacés?|Регулировщик требует остановиться на зелёный. Что делать?|Obedezco al agente|Выполнить указание регулировщика|Sigo por el verde|Продолжить на зелёный|Sigo si nadie cruza|Ехать, если никто не переходит
107|¿Para qué sirve el ABS al frenar de emergencia?|Для чего нужна ABS при экстренном торможении?|Para evitar el bloqueo de las ruedas|Чтобы колёса не блокировались|Para bloquear las ruedas|Чтобы заблокировать колёса|Para activar el freno de mano|Для включения ручника
109|¿Ajustar bien los espejos elimina todos los puntos ciegos?|Устраняет ли правильная настройка зеркал все слепые зоны?|No, sólo los reduce|Нет, только уменьшает|Sí, siempre|Да, всегда|Sí, en autopista|Да, на автомагистрали
111|¿Cuál es un elemento de seguridad pasiva?|Что относится к пассивной безопасности?|Cinturón|Ремень безопасности|Frenos|Тормоза|Dirección|Рулевое управление
112|¿Por dónde debe pasar la banda inferior del cinturón?|Где должна проходить нижняя лямка ремня?|Sobre los huesos de la pelvis|По костям таза|Por el abdomen|По животу|Por debajo de las rodillas|Под коленями
113|¿A qué altura va el centro del apoyacabeza?|На какой высоте должен быть центр подголовника?|A la de los ojos|На уровне глаз|A la del cuello|На уровне шеи|A la de los hombros|На уровне плеч
113|¿Qué lesión ayuda a prevenir el apoyacabeza?|От какой травмы помогает защитить подголовник?|Latigazo cervical|Хлыстовой травмы шеи|Fractura de muñeca|Перелома запястья|Lesión de rodilla|Травмы колена
114|¿Se puede prescindir del cinturón si hay airbag?|Можно ли обходиться без ремня, если есть подушка безопасности?|No, se complementan|Нет, они дополняют друг друга|Sí, en ciudad|Да, в городе|Sí, en el asiento delantero|Да, на переднем сиденье
120|¿Qué matafuego indica el manual para un auto particular?|Какой огнетушитель указан в пособии для личного автомобиля?|ABC de 1 kg|ABC на 1 кг|Sólo A de 1 kg|Только A на 1 кг|BC de 0,5 kg|BC на 0,5 кг
120|¿Dónde se lleva el matafuego?|Где перевозят огнетушитель?|Fijado en el habitáculo al alcance del conductor|Закреплённым в салоне в пределах досягаемости водителя|Suelto bajo los pedales|Незакреплённым под педалями|Debajo del equipaje|Под багажом
120|¿Dónde debe estar el chaleco reflectivo en CABA?|Где в CABA должен находиться светоотражающий жилет?|En el habitáculo|В салоне|En el baúl bajo la rueda|В багажнике под запаской|En el garaje|В гараже
51|Si hay personas heridas en un choque, ¿qué obligación tenés?|Что вы обязаны сделать при ДТП с пострадавшими?|Solicitar auxilio y evitar más riesgos|Вызвать помощь и предотвратить новые опасности|Irme si no tuve la culpa|Уехать, если я не виноват|Esperar a que otro llame|Ждать, пока позвонит другой
51|En ciudad, ¿a qué distancias recomienda el manual colocar las dos balizas portátiles ante un incidente?|На каких расстояниях пособие рекомендует выставить два переносных предупреждающих знака при происшествии в городе?|30 y 60 m|30 и 60 м|5 y 10 m|5 и 10 м|100 y 200 m|100 и 200 м
`.trim().split('\n').map(row=>{
 const [page,es,ru,...a]=row.split('|')
 const options=a.length===3?a.map(v=>[v+' km/h',v+' км/ч']):[a.slice(0,2),a.slice(2,4),a.slice(4)]
 return {page,q:[es,ru],options}
})
const circle='<circle cx="50" cy="50" r="44" fill="white" stroke="red" stroke-width="11"/>'
const stripe='<path stroke="red" stroke-width="10" d="M19 19L81 81"/>'
const label=t=>'<text x="50" y="70" font-size="56" text-anchor="middle" font-weight="bold">'+t+'</text>'
const diamond='<path fill="#ffe500" stroke="black" d="M50 1L99 50 50 99 1 50Z"/>'
function sign(page,shape,answers){
 let a=answers.split('|')
 bank.push({page,shape,q:['¿Qué indica esta señal?','Что означает этот знак?'],options:[a.slice(0,2),a.slice(2,4),a.slice(4)]})
}
sign(185,'<circle cx="50" cy="50" r="48" fill="red"/><path stroke="white" stroke-width="15" d="M7 50H93"/>','Contramano|Въезд запрещён, встречное движение|Fin de restricciones|Конец ограничений|Prohibido estacionar|Стоянка запрещена')
sign(185,circle+label('E')+stripe,'Prohibido estacionar|Стоянка запрещена|Estacionamiento exclusivo|Специальная парковка|Prohibido estacionar y detenerse|Стоянка и остановка запрещены')
sign(185,circle+label('E')+stripe+'<path stroke="red" stroke-width="10" d="M81 19L19 81"/>','Prohibido estacionar y detenerse|Стоянка и остановка запрещены|Fin del estacionamiento medido|Конец платной парковки|Sólo se prohíbe estacionar|Запрещена только стоянка')
sign(186,circle+label('60'),'Máxima de 60 km/h|Максимум 60 км/ч|Mínima de 60 km/h|Минимум 60 км/ч|Distancia de 60 metros|Дистанция 60 метров')
sign(186,circle+'<circle cx="50" cy="50" r="39" fill="blue"/><g fill="white">'+label('35')+'</g>','Mínima de 35 km/h|Минимум 35 км/ч|Máxima de 35 km/h|Максимум 35 км/ч|Ruta 35|Трасса 35')
sign(186,'<path fill="red" d="M30 2H70L98 30V70L70 98H30L2 70V30Z"/><text fill="white" font-size="31" font-weight="bold" x="50" y="61" text-anchor="middle">PARE</text>','Detención obligatoria|Обязательная остановка|Sólo reducir la velocidad|Только снизить скорость|Parada de colectivos|Автобусная остановка')
sign(187,diamond+'<path stroke="black" stroke-width="11" d="M50 22V78M22 50H78"/>','Cruce de caminos|Перекрёсток|Hospital|Больница|Paso ferroviario|Железнодорожный переезд')
sign(187,diamond+'<path d="M20 47H80V57H20ZM34 47Q50 22 66 47Z"/>','Lomada|Выпуклая неровность|Badén|Впадина|Calzada dividida|Разделённая проезжая часть')
sign(187,diamond+'<path d="M25 34H75V45H55V70H45V45H25Z"/>','Cruce en T|Т-образный перекрёсток|Calle sin salida|Тупик|Puente móvil|Разводной мост')
sign(188,diamond+'<rect x="37" y="16" width="26" height="68" rx="4"/><circle cx="50" cy="29" r="9" fill="red"/><circle cx="50" cy="50" r="9" fill="gold"/><circle cx="50" cy="71" r="9" fill="lime"/>','Proximidad de semáforo|Впереди светофор|Semáforo fuera de servicio|Светофор отключён|Prioridad de paso|Преимущество в движении')

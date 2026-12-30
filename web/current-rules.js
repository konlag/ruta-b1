// Reviewed training is a separate, deliberately limited selection, not the live exam bank.
// Do not edit the archived wording, options, media or key in archive.js.
const reviewedOn='30.12.2026'
const currentSources={
 speed:{title:'GCBA · Velocidades seguras',url:'https://buenosaires.gob.ar/VelocidadesSeguras'},
 park:{title:'GCBA · Normas de estacionamiento',url:'https://buenosaires.gob.ar/movilidad-e-infraestructura/movilidad/normas-de-estacionamiento'},
 vto:{title:'GCBA · Verificación Técnica Obligatoria',url:'https://buenosaires.gob.ar/tramites/verificacion-tecnica-vehicular-obligatoria'},
 licence:{title:'GCBA · Renovación de licencia de conducir',url:'https://buenosaires.gob.ar/tramites/renovacion-de-licencia-de-conducir'},
 card:{title:'ANSV · Disposición DNRPA 29/2024',url:'https://www.argentina.gob.ar/node/424871'}
}
const archiveOnly={
 98:{source:'card',note:['La documentación cambió: la cédula verde no vence por el paso del tiempo y la cédula azul ya no es exigible.','Правила изменились: срок зелёной карточки бессрочный, синяя карточка больше не обязательна.']},
 99:{source:'card',note:['La pregunta corresponde al régimen anterior de cédulas azules; ya no se exige una nueva cédula azul.','Вопрос относится к прежней системе синих карточек; новая синяя карточка больше не обязательна.']},
 100:{source:'card',note:['La pregunta es del régimen anterior. Las cédulas azules emitidas siguen vigentes hasta que el titular las revoque; no autorizan a cualquier conductor.','Вопрос относится к прежней системе. Выданные синие карточки действуют до отзыва владельцем; они не дают права управления любому водителю.']},
 108:{source:'vto',note:['Para vehículos particulares radicados en CABA, la primera VTO se realiza una vez cumplidos cinco años desde el patentamiento, en el mes correspondiente a la patente; el kilometraje ya no determina la primera revisión.','Для личных авто, зарегистрированных в CABA, первый техосмотр проводят после пяти полных лет с регистрации, в месяц по номеру автомобиля; пробег больше не определяет срок первого осмотра.']},
 297:{source:'park',note:['En avenidas, salvo otra señalización, la restricción general en días hábiles de 7 a 21 se aplica a ambos lados.','На проспектах без иных знаков запрет в рабочие дни с 7 до 21 действует с обеих сторон.']},
 298:{source:'park',note:['En calles comunes, se puede estacionar de ambos lados todo el día, salvo señalización u otras prohibiciones.','На обычной улице парковка разрешена с обеих сторон круглосуточно, если знаки и иные ограничения не запрещают её.']}
}
const currentInfo=new Map()
// Stable original reference numbers; only these explicitly reviewed original keys are used.
for(const [ref,source] of [[96,'licence'],[109,'vto'],[269,'speed'],[271,'speed'],[272,'speed'],[296,'park']]){
 const id=bank.findIndex(x=>x.ref===ref)
 if(id<0||bank[id].key===null||archiveOnly[ref])throw Error('Invalid reviewed archive id '+ref)
 currentInfo.set(id,{source})
}
// First 70 rows are existing non-archival educational questions. Indexes are stable.
for(const [idx,source] of [[0,'speed'],[1,'speed'],[2,'speed'],[3,'speed'],[8,'speed'],[27,'speed'],[28,'park'],[29,'park'],[30,'park'],[47,'speed']]){
 if(!bank[idx]||bank[idx].ref)throw Error('Invalid reviewed exercise '+idx)
 currentInfo.set(idx,{source})
}
// New educational questions are appended after ALL original rows to preserve stored archive IDs.
function currentExercise(source,q,options,note){
 const id=bank.length
 bank.push({currentOnly:true,q,options,note})
 currentInfo.set(id,{source})
}
currentExercise('park',
 ['En una calle común de CABA sin señalización especial ni otra prohibición, ¿dónde podés estacionar?','Где можно парковаться на обычной улице CABA без особых знаков и других запретов?'],
 [['Junto a ambos cordones','У обоих бордюров'],['Sólo junto al cordón derecho','Только у правого бордюра'],['Sólo junto al cordón izquierdo','Только у левого бордюра']],
 ['La regla general permite estacionar de ambos lados; respetá las señales y las restricciones específicas.','Общее правило допускает парковку с обеих сторон; соблюдайте знаки и специальные ограничения.'])
currentExercise('vto',
 ['¿A partir de qué antigüedad corresponde la primera VTO de un auto particular radicado en CABA?','С какого возраста автомобиля нужен первый техосмотр личного авто, зарегистрированного в CABA?'],
 [['Cinco años cumplidos desde el patentamiento, en el mes que corresponda','Пять полных лет с регистрации, в соответствующий месяц'],['Tres años cumplidos','Три полных года'],['Siempre al alcanzar 60.000 km','Всегда при достижении 60 000 км']],
 ['El kilometraje dejó de determinar la primera verificación. El mes depende de la terminación de la patente.','Пробег больше не определяет срок первого техосмотра. Месяц зависит от последней цифры номера.'])
currentExercise('vto',
 ['Si la VTO da resultado rechazado por desperfectos graves, ¿podés circular antes de repararlos?','Можно ли ездить до устранения серьёзных неисправностей, если техосмотр не пройден?'],
 [['No','Нет'],['Sí durante el plazo de reverificación','Да, в течение срока повторного осмотра'],['Sí, si pedís turno','Да, если записаться на осмотр']],
 ['Hay 60 días hábiles para volver a verificar sin cargo, pero no se permite circular hasta solucionar los defectos graves.','На бесплатный повторный осмотр даётся 60 рабочих дней, но ездить до устранения серьёзных неисправностей нельзя.'])
currentExercise('licence',
 ['Tu licencia de conducir de CABA venció ayer. ¿Podés manejar durante el año de gracia para renovarla?','Вчера истекли права CABA. Можно ли водить в течение льготного года для продления?'],
 [['No','Нет'],['Sí durante un año','Да, в течение года'],['Sí durante treinta días','Да, в течение 30 дней']],
 ['El plazo de gracia es para renovar la licencia, no una autorización para conducir.','Льготный срок предусмотрен для продления, а не для управления автомобилем.'])
currentExercise('card',
 ['¿Es obligatorio tramitar una nueva cédula azul para circular dentro de Argentina con autorización del titular?','Обязательно ли получать новую синюю карточку для поездок по Аргентине с разрешения владельца?'],
 [['No, ya no es un documento obligatorio','Нет, она больше не является обязательным документом'],['Sí, siempre','Да, всегда'],['Sólo si el auto tiene más de cinco años','Только если авто старше пяти лет']],
 ['La cédula verde no vence por el paso del tiempo; las cédulas azules ya emitidas pueden seguir vigentes hasta su revocación.','Срок зелёной карточки не истекает со временем; ранее выданные синие карточки могут действовать до отзыва.'])
currentExercise('speed',
 ['En CABA, frente a una escuela durante el ingreso o egreso, en una calle común con máxima general de 40 km/h y sin otra señal, ¿qué máxima precautoria corresponde?','Какова максимальная безопасная скорость при въезде и выходе учащихся у школы на обычной улице CABA с общим пределом 40 км/ч, без другого знака?'],
 [['20 km/h','20 км/ч'],['40 km/h','40 км/ч'],['30 km/h','30 км/ч']],
 ['En esos horarios, el límite precautorio es la mitad del límite general de la arteria.','В это время безопасный предел составляет половину общего ограничения для соответствующей дороги.'])

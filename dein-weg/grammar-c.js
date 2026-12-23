/* Grammar lessons C1–C2. src: [title, url] of the checked reference */
window.GR=(window.GR||[]).concat([
{id:"c1-konj1",l:"C1",t:"الكلام المنقول وصيغة Konjunktiv I",d:"Indirekte Rede, Konjunktiv I",
x:`<p>في الأخبار والنصوص الرسمية يُنقل كلام الآخرين بصيغة <b class="de">Konjunktiv I</b>، ليبقى الناقل محايداً. الصيغة: جذر المصدر + ‎-e‎: er komme، sie habe، er sei.</p><p><b>قاعدة الاستبدال</b>: إذا تطابقت صيغة Konjunktiv I مع المضارع العادي (غالباً مع ich وwir وsie) نستعمل <b class="de">Konjunktiv II</b>، وإذا تطابق هذا أيضاً مع الماضي نستعمل <b class="de">würde + مصدر</b>.</p><p>الماضي: <b class="de">habe / sei + Partizip II</b>. المستقبل: <b class="de">werde + مصدر</b>.</p>`,
tb:[["الضمير","sein","haben","kommen"],["ich","sei","hätte (بدل habe)","käme / würde kommen"],["du","sei(e)st","habest","kommest"],["er/sie/es","sei","habe","komme"],["wir","seien","hätten","kämen / würden kommen"],["sie/Sie","seien","hätten","kämen / würden kommen"]],
ex:["Der Minister sagte, die Lage sei stabil.|قال الوزير إن الوضع مستقر.","Sie erklärte, sie habe nichts davon gewusst.|أوضحت أنها لم تكن تعلم شيئاً عن ذلك.","Die Firma teilte mit, sie werde 200 Stellen schaffen.|أعلنت الشركة أنها ستوفّر 200 وظيفة."],
q:[["Er behauptet, er ___ krank.",["sei","ist","wäre gewesen"],"Konjunktiv I من sein: sei."],["Sie sagten, sie ___ keine Zeit.",["hätten","haben","habe"],"sie haben = المضارع، فنستبدل بـ hätten."],["Der Sprecher sagte, man ___ das Problem bald lösen.",["werde","wird","würde gelöst"],"المستقبل في الكلام المنقول: werde."]],
src:[["Duden: Konjunktiv I oder II?","https://www.duden.de/sprachwissen/sprachratgeber/konjunktiv-1-oder-2"]]},

{id:"c1-modal-subjektiv",l:"C1",t:"المعنى الذاتي للأفعال المساعدة",d:"Subjektive Modalverben",
x:`<p>الأفعال المساعدة تعبّر أيضاً عن <b>درجة اليقين</b> أو <b>نقل ادعاء</b>، لا عن الإمكانية أو الواجب فقط:</p><p><b class="de">muss</b>: يقين كبير (لا بد أنّ). <b class="de">dürfte</b>: احتمال قوي. <b class="de">kann / könnte</b>: احتمال. <b class="de">soll</b>: يُقال إنّ (ادعاء غيره). <b class="de">will</b>: يدّعي هو نفسه.</p><p>مع الماضي: الفعل المساعد + Partizip II + haben/sein: Er muss den Zug verpasst haben.</p>`,
tb:[["الجملة","المعنى"],["Er muss krank sein.","لا بد أنه مريض."],["Sie dürfte schon zu Hause sein.","على الأرجح هي في البيت الآن."],["Das könnte stimmen.","ربما يكون هذا صحيحاً."],["Der Politiker soll Geld genommen haben.","يُقال إن السياسي أخذ مالاً."],["Er will das allein geschafft haben.","يدّعي أنه أنجز ذلك وحده."]],
ex:["Das Restaurant soll sehr gut sein.|يقولون إن المطعم جيد جداً."],
q:[["Laut Zeugen ___ der Täter geflohen sein.",["soll","will","muss"],"نقل كلام الآخرين: soll."],["Er ___ den Text allein übersetzt haben, aber ich glaube ihm nicht.",["will","soll","dürfte"],"ادعاؤه هو: will."],["Das Licht ist an, er ___ zu Hause sein.",["muss","soll","will"],"استنتاج يقيني: muss."]]},

{id:"c1-erweitertes-partizip",l:"C1",t:"الصفة الموسّعة (اسم الفاعل/المفعول الممتد)",d:"Erweiterte Partizipialattribute",
x:`<p>في النصوص العلمية والصحفية تأتي جملة كاملة مضغوطة <b>بين الأداة والاسم</b>. اقرأها هكذا: ابدأ بالأداة، ثم اقفز إلى الاسم، ثم ارجع إلى الصفة في آخر المجموعة، ثم اقرأ ما قبلها.</p><p>التحويل إلى جملة موصولة يسهّل الفهم: das <b>seit Jahren in Berlin lebende</b> Ehepaar = das Ehepaar, das seit Jahren in Berlin lebt.</p>`,
tb:[["الصفة الموسعة","الجملة الموصولة"],["die von der Regierung beschlossenen Maßnahmen","die Maßnahmen, die von der Regierung beschlossen wurden"],["der seit Monaten steigende Mietpreis","der Mietpreis, der seit Monaten steigt"],["die noch zu klärenden Fragen","die Fragen, die noch geklärt werden müssen"]],
ex:["Die im letzten Jahr veröffentlichte Studie zeigt …|الدراسة التي نُشرت العام الماضي تُظهر …"],
q:[["die Fragen, die noch beantwortet werden müssen → die noch ___ Fragen",["zu beantwortenden","beantworteten","beantwortenden"],"zu + Partizip I = يجب أن يُفعل."],["der Zug, der gerade ankommt → der gerade ___ Zug",["ankommende","angekommene","anzukommende"],"يحدث الآن: Partizip I."],["die Bücher, die man gestern gekauft hat → die gestern ___ Bücher",["gekauften","kaufenden","zu kaufenden"],"منتهٍ ومجهول: Partizip II."]]},

{id:"c1-funktionsverb",l:"C1",t:"الأفعال الوظيفية",d:"Funktionsverbgefüge",
x:`<p>فعل «فارغ المعنى» (bringen، kommen، stehen، stellen، nehmen، setzen، geraten) + اسم يحمل المعنى. كثيرة في الإدارة والقانون والإعلام. بعضها يحمل معنى البداية (kommen / geraten) أو الحالة (stehen) أو التسبّب (bringen / setzen).</p>`,
tb:[["التعبير","المعنى بالعربية","يعادل"],["zur Sprache bringen","يطرح للنقاش","ansprechen"],["in Gang setzen","يطلق / يبدأ","starten"],["in Betracht ziehen","يأخذ في الحسبان","erwägen"],["zum Ausdruck bringen","يعبّر عن","ausdrücken"],["unter Druck geraten","يقع تحت الضغط","—"],["zur Diskussion stehen","يكون قيد النقاش","diskutiert werden"],["Anwendung finden","يُطبَّق","angewendet werden"],["in Anspruch nehmen","يستفيد من / يستغرق","nutzen"]],
ex:["Der Vorschlag steht nicht zur Diskussion.|الاقتراح ليس قيد النقاش.","Er brachte seine Sorge zum Ausdruck.|عبّر عن قلقه."],
q:[["Das Thema wurde in der Sitzung zur Sprache ___ .",["gebracht","gestellt","genommen"],"zur Sprache bringen."],["Die Firma ist in Schwierigkeiten ___ .",["geraten","gestellt","gebracht"],"in Schwierigkeiten geraten."],["Die Regel findet hier keine ___ .",["Anwendung","Verwendung","Benutzung"],"Anwendung finden."]]},

{id:"c1-textkohaerenz",l:"C1",t:"ترابط النص وأدوات المنطق",d:"Textkohärenz und Konnektoren",
x:`<p>في الكتابة على مستوى C1 يُقيَّم النص بترابطه. استعمل أدوات متنوعة وضعها في المكان الصحيح:</p><p><b>الإضافة</b>: darüber hinaus، zudem، ferner. <b>المقابلة</b>: hingegen، demgegenüber، wohingegen (جملة فرعية). <b>السبب والنتيجة</b>: folglich، somit، infolgedessen، zumal (جملة فرعية: «لا سيما أنّ»). <b>التنازل</b>: dennoch، nichtsdestotrotz، wenngleich (فرعية). <b>الخلاصة</b>: zusammenfassend lässt sich sagen، alles in allem.</p>`,
tb:[["الأداة","موقع الفعل","مثال"],["darüber hinaus","بعدها مباشرة","Darüber hinaus spielen die Kosten eine Rolle."],["wohingegen","آخر الجملة","…, wohingegen die Mieten stark gestiegen sind."],["zumal","آخر الجملة","…, zumal er keine Erfahrung hat."],["somit","بعدها مباشرة","Somit ist das Ziel erreicht."]],
ex:["Die Methode ist teuer; darüber hinaus ist sie zeitaufwendig.|الطريقة مكلفة؛ وعلاوة على ذلك تستغرق وقتاً."],
q:[["Er bekam die Stelle nicht, ___ er keine Erfahrung hatte.",["zumal","darüber hinaus","somit"],"جملة فرعية بمعنى «لا سيما أنّ»: zumal."],["Die Stadt wächst, ___ das Dorf schrumpft.",["wohingegen","hingegen","demgegenüber"],"فرعية للمقابلة: wohingegen."],["Alle Bedingungen sind erfüllt. ___ kann das Projekt beginnen.",["Somit","Zumal","Wenngleich"],"النتيجة مع الفعل بعدها: Somit."]]},

{id:"c1-wortbildung",l:"C1",t:"بناء الكلمات: البادئات واللواحق",d:"Wortbildung",
x:`<p>فهم بناء الكلمة يضاعف المفردات. <b>بادئات أفعال تغيّر المعنى</b>: ver- (خطأ أو تغيير: sich verlaufen، verschlafen)، er- (الإنجاز: erreichen، erkämpfen)، zer- (التدمير: zerbrechen)، ent- (الإزالة: entfernen، entkommen)، miss- (الخطأ: missverstehen).</p><p><b>لواحق الأسماء</b>: ‎-ung‎ (الحدث)، ‎-heit/-keit‎ (الصفة)، ‎-schaft‎ (الجماعة / الحالة)، ‎-tum‎. <b>لواحق الصفات</b>: ‎-bar‎ (يمكن)، ‎-los‎ (بلا)، ‎-reich‎ (كثير)، ‎-haft‎، ‎-ig‎، ‎-lich‎.</p>`,
tb:[["الأصل","الكلمة الجديدة","المعنى"],["schlafen","verschlafen","يفوته الموعد بسبب النوم"],["brechen","zerbrechen","يتحطّم"],["arbeiten","arbeitslos","عاطل عن العمل"],["der Erfolg","erfolgreich","ناجح"],["verstehen","missverstehen","يسيء الفهم"],["frei","die Freiheit","الحرية"]],
ex:["Ich habe heute verschlafen.|نمت اليوم وفاتني الموعد."],
q:[["Das Glas ist auf den Boden gefallen und ___ .",["zerbrochen","verbrochen","erbrochen"],"zer- = تحطّم."],["Ohne Hoffnung = ___",["hoffnungslos","hoffnungsbar","hoffnungsreich"],"‎-los‎ = بلا."],["Man kann es waschen. Es ist ___ .",["waschbar","waschlos","waschlich"],"‎-bar‎ = يمكن."]]},

/* ===== C2 ===== */
{id:"c2-register",l:"C2",t:"الأسلوب ومستويات اللغة",d:"Stil und Register",
x:`<p>على مستوى C2 لا يكفي أن تكون الجملة صحيحة؛ يجب أن تناسب <b>الموقف</b>. المستويات: لغة عامية (umgangssprachlich)، لغة عادية محايدة، لغة رسمية أو أدبية (gehoben)، لغة متخصصة (fachsprachlich).</p><p>الكلمة نفسها لها مقابلات حسب المستوى، والخلط بينها في نص رسمي يُعدّ خطأً أسلوبياً.</p>`,
tb:[["عامي","محايد","رسمي / أدبي"],["kriegen","bekommen","erhalten"],["kapieren","verstehen","nachvollziehen"],["abhauen","weggehen","sich entfernen"],["klasse / super","sehr gut","hervorragend"],["Kohle","Geld","finanzielle Mittel"]],
ex:["Wir haben Ihr Schreiben erhalten.|تلقّينا رسالتكم. (رسمي)","Hast du meine Nachricht gekriegt?|وصلتك رسالتي؟ (عامي)"],
q:[["رسالة رسمية: «Wir haben Ihre Bewerbung ___.»",["erhalten","gekriegt","gekommen"],"رسمي: erhalten."],["مقال علمي: «Die Ergebnisse sind ___.»",["bemerkenswert","krass","echt cool"],"المستوى العلمي: bemerkenswert."]]},

{id:"c2-konj-sonder",l:"C2",t:"استعمالات خاصة لصيغ الشرط",d:"Konjunktiv: Sonderfälle",
x:`<p><b>المقارنة غير الواقعية</b>: <b class="de">als ob / als wenn + Konj. II</b>، أو <b class="de">als + الفعل مباشرة</b>: Er tut, als wäre nichts passiert.</p><p><b>Konjunktiv I للأمر والتمني</b> في الوصفات والرياضيات والعبارات الثابتة: Man nehme 200 g Mehl. Es lebe die Freiheit! Gott sei Dank.</p><p><b>الشرط بلا wenn</b>: نبدأ بالفعل: Hätte ich das gewusst, wäre ich gekommen. Sollten Sie Fragen haben, rufen Sie uns an.</p><p><b>Konjunktiv II للتحفّظ</b>: Ich würde sagen … / Das dürfte reichen.</p>`,
tb:[["الحالة","مثال"],["als + Konj. II","Sie sah aus, als hätte sie nicht geschlafen."],["Konj. I للأمر","Man nehme zwei Eier."],["شرط بلا wenn","Sollte der Zug Verspätung haben, nehmen wir ein Taxi."],["تمنٍّ ثابت","Es lebe der König!"]],
ex:["Sollten Sie verhindert sein, sagen Sie bitte ab.|إذا حدث ما يمنعكم، يرجى الاعتذار."],
q:[["Er spricht, als ___ er Muttersprachler.",["wäre","ist","sei gewesen"],"als + Konj. II مع تقديم الفعل."],["___ Sie Fragen haben, wenden Sie sich an uns.",["Sollten","Sollen","Wenn sollten"],"شرط بلا wenn: Sollten."],["Man ___ dreimal täglich eine Tablette.",["nehme","nimmt","nähme"],"Konj. I للتعليمات: nehme."]],
src:[["Duden: Konjunktiv II oder würde-Form?","https://www.duden.de/sprachwissen/sprachratgeber/Konjunktiv-2-oder-w%C3%BCrde-Form"]]},

{id:"c2-wortstellung",l:"C2",t:"ترتيب الكلمات المتقدم",d:"Satzklammer, Vorfeld, Ausklammerung",
x:`<p>الجملة الألمانية «قوس»: الجزء الأول من الفعل في المكان الثاني، والجزء الثاني في الآخر. بينهما «الوسط» (Mittelfeld).</p><p><b>المكان الأول (Vorfeld)</b>: نضع فيه ما نريد إبرازه أو ما يربط بالجملة السابقة: Diesen Fehler hat niemand bemerkt.</p><p><b>ترتيب الوسط</b> عادة: الضمائر أولاً، ثم Dativ قبل Akkusativ للأسماء (لكن Akkusativ قبل Dativ للضمائر)، ثم الظروف بترتيب «te-ka-mo-lo»: زمان، سبب، طريقة، مكان.</p><p><b>الإخراج (Ausklammerung)</b>: يمكن وضع عناصر طويلة بعد القوس لتسهيل القراءة: Ich habe ihn getroffen <b>in der Bibliothek der Universität</b>.</p>`,
tb:[["القاعدة","مثال"],["ضمير Akk قبل ضمير Dat","Ich gebe es ihm."],["اسم Dat قبل اسم Akk","Ich gebe dem Mann das Buch."],["te-ka-mo-lo","Ich fahre morgen wegen der Arbeit mit dem Zug nach Köln."],["إبراز في Vorfeld","Mit dem Zug fahre ich morgen nach Köln (nicht mit dem Auto)."]],
ex:["Gestern hat mir mein Kollege das Dokument geschickt.|أرسل لي زميلي الوثيقة أمس."],
q:[["Ich habe ___ gegeben.",["es ihm","ihm es","es ihn"],"ضميران: Akk قبل Dat."],["Wir fahren ___ nach Berlin.",["morgen mit dem Zug","mit dem Zug morgen nach","nach Berlin morgen"],"te-ka-mo-lo: الزمان قبل الطريقة."]]},

{id:"c2-genitivverben",l:"C2",t:"أفعال وصفات تأخذ Genitiv",d:"Verben und Adjektive mit Genitiv",
x:`<p>في اللغة الرسمية والأدبية بقيت أفعال قليلة تأخذ مفعولاً في Genitiv: <b class="de">bedürfen</b> (يحتاج)، <b class="de">gedenken</b> (يحيي ذكرى)، <b class="de">sich bedienen</b> (يستعين بـ)، <b class="de">sich erinnern</b> (أدبي)، <b class="de">jemanden einer Sache beschuldigen / verdächtigen / überführen</b>، <b class="de">sich einer Sache bewusst sein</b>، <b class="de">sich einer Sache schämen</b>.</p><p>وصفات: <b class="de">bewusst، sicher، würdig، fähig، schuldig, mächtig</b> + Genitiv.</p>`,
tb:[["التعبير","مثال"],["bedürfen","Das bedarf einer genauen Prüfung."],["gedenken","Wir gedenken der Opfer."],["beschuldigen","Man beschuldigt ihn des Diebstahls."],["sich bewusst sein","Sie ist sich der Gefahr bewusst."],["einer Sprache mächtig sein","Er ist der deutschen Sprache mächtig."]],
ex:["Dieser Plan bedarf keiner weiteren Erklärung.|هذه الخطة لا تحتاج إلى مزيد من الشرح."],
q:[["Die Sache bedarf ___ Klärung.",["einer","eine","einen"],"bedürfen + Gen: einer."],["Wir gedenken ___ Verstorbenen.",["der","den","die"],"gedenken + Gen جمع: der."],["Er wurde ___ Betrugs verdächtigt.",["des","dem","den"],"verdächtigen + Gen: des."]],
src:[["Duden: Die Genitivregel","https://www.duden.de/sprachwissen/sprachratgeber/Die-Genitivregel"]]},

{id:"c2-zweifelsfaelle",l:"C2",t:"حالات الشك الشائعة",d:"Grammatische Zweifelsfälle",
x:`<p>أسئلة يختلف فيها حتى الناطقون بالألمانية، والجواب هنا حسب المعيار المكتوب (Duden):</p><p><b class="de">wegen + Genitiv</b> في الكتابة: wegen des Wetters. أما wegen dem Wetter فشائعة في الكلام فقط. ومع الضمائر الأفضل: meinetwegen، deinetwegen.</p><p><b class="de">größer als</b> (للمقارنة) و<b class="de">so groß wie</b> (للتساوي). «größer wie» غير معيارية.</p><p><b>قاعدة ظهور الـ Genitiv</b>: يجب أن تظهر علامة Genitiv في كلمة واحدة على الأقل؛ لذلك نقول trotz Problemen (لا *trotz Probleme) وder Kauf von Orangen (لا *der Kauf Orangen).</p><p><b class="de">das gleiche / dasselbe</b>: في الاستعمال الدقيق dasselbe = الشيء نفسه بعينه، das gleiche = شيء مماثل.</p>`,
tb:[["غير معياري / عامي","المعيار المكتوب"],["wegen dem Regen","wegen des Regens"],["Er ist größer wie ich.","Er ist größer als ich."],["trotz Probleme","trotz Problemen / trotz der Probleme"],["Ich habe das gleiche Handy wie du. (مماثل)","✓ صحيح للتشابه"],["Wir wohnen im gleichen Haus. (البيت نفسه)","Wir wohnen im selben Haus."]],
ex:["Meinetwegen können wir später gehen.|بالنسبة لي، يمكننا الذهاب لاحقاً."],
q:[["رسالة رسمية: «___ des Feiertags ist das Büro geschlossen.»",["Wegen","Wegen dem","Weil"],"wegen + Genitiv."],["Sie ist älter ___ ihr Bruder.",["als","wie","so"],"مقارنة: als."],["Er kam trotz ___ Staus pünktlich.",["des","dem","den"],"trotz + Genitiv في الكتابة: des Staus."]],
src:[["Duden: Die Präposition „wegen“","https://www.duden.de/sprachwissen/sprachratgeber/Die-Pr%C3%A4position-%E2%80%9Ewegen%E2%80%9C"],["Duden: Die Genitivregel","https://www.duden.de/sprachwissen/sprachratgeber/Die-Genitivregel"]]},

{id:"c2-idiomatik",l:"C2",t:"التعابير الاصطلاحية",d:"Redewendungen und Idiomatik",
x:`<p>التعابير الاصطلاحية لا تُفهم من كلماتها. استعمالها الصحيح علامة إتقان على مستوى C2، لكن احذر من استعمالها في النصوص الرسمية جداً.</p>`,
tb:[["التعبير","المعنى بالعربية"],["Tomaten auf den Augen haben","لا يرى الشيء الواضح"],["den Nagel auf den Kopf treffen","أصاب كبد الحقيقة"],["um den heißen Brei herumreden","يلفّ ويدور"],["jemandem einen Bären aufbinden","يكذب على أحد مازحاً"],["ins Fettnäpfchen treten","يُحرج نفسه بكلمة غير موفّقة"],["die Daumen drücken","يتمنى التوفيق لأحد"],["etwas auf die lange Bank schieben","يؤجّل الأمر"],["Das ist nicht mein Bier.","ليس من شأني"]],
ex:["Ich drücke dir die Daumen für die Prüfung!|بالتوفيق في الامتحان!"],
q:[["Hör auf, um den heißen Brei ___ !",["herumzureden","zu reden","herumreden"],"um den heißen Brei herumreden."],["Du hast den Nagel auf den Kopf ___ .",["getroffen","geschlagen","gelegt"],"den Nagel auf den Kopf treffen."],["Er schiebt die Arbeit immer auf die lange ___ .",["Bank","Straße","Seite"],"auf die lange Bank schieben."]]}
]);

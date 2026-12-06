# cv_web: all texts of the site (EN / RU / KK)

This is the only source of text for the site. `site/js/translations.js` must contain exactly these keys and values. No other text may appear on the site.

Not translated: the language buttons `ҚАЗ` (aria-label "Қазақша"), `РУС` ("Русский"), `ENG` ("English"); course codes; the word "GitDB"; the chips `Go`, `B+tree`, `SQL`, `Copy-on-write`; the email address.

## Global
| Key | EN | RU | KK |
|---|---|---|---|
| site.name | Yerassyl Kadyrzhan | Ерасыл Кадыржан | Ерасыл Қадыржан |
| nav.label | Main navigation | Основная навигация | Негізгі навигация |
| nav.home | Home | Главная | Басты бет |
| nav.education | Education | Образование | Білім |
| nav.projects | Projects | Проекты | Жобалар |
| nav.contact | Contact | Контакты | Байланыс |
| ui.skip | Skip to content | Перейти к содержимому | Мазмұнға өту |
| ui.menu | Menu | Меню | Мәзір |
| ui.newTab | (opens in a new tab) | (откроется в новой вкладке) | (жаңа қойындыда ашылады) |
| ui.langGroup | Choose language | Выбор языка | Тілді таңдау |
| ui.themeToDark | Switch to dark theme | Включить тёмную тему | Қараңғы тақырыпқа ауысу |
| ui.themeToLight | Switch to light theme | Включить светлую тему | Ашық тақырыпқа ауысу |
| footer.privacy | Privacy | Конфиденциальность | Құпиялылық |
| footer.copy | © 2026 Yerassyl Kadyrzhan | © 2026 Ерасыл Кадыржан | © 2026 Ерасыл Қадыржан |

## Page titles and descriptions
| Key | EN | RU | KK |
|---|---|---|---|
| page.home.title | Yerassyl Kadyrzhan: Information Systems student at KBTU | Ерасыл Кадыржан, студент КБТУ | Ерасыл Қадыржан, ҚБТУ студенті |
| page.home.description | Personal website of Yerassyl Kadyrzhan, a 3rd-year Information Systems student at KBTU: education, projects and contacts. | Личный сайт Ерасыла Кадыржана, студента 3 курса КБТУ по программе «Информационные системы»: образование, проекты и контакты. | Ерасыл Қадыржанның жеке сайты: ҚБТУ-дағы «Ақпараттық жүйелер» бағдарламасының 3-курс студенті. Білімі, жобалары және байланыс. |
| page.education.title | Education: Yerassyl Kadyrzhan | Образование: Ерасыл Кадыржан | Білім: Ерасыл Қадыржан |
| page.education.description | Education of Yerassyl Kadyrzhan: KBTU, Information Systems programme, School No. 40 in Shu, and completed university courses. | Образование Ерасыла Кадыржана: КБТУ, программа «Информационные системы», школа № 40 города Шу и пройденные курсы. | Ерасыл Қадыржанның білімі: ҚБТУ, «Ақпараттық жүйелер» бағдарламасы, Шу қаласындағы №40 мектеп және өткен курстар. |
| page.projects.title | Projects: Yerassyl Kadyrzhan | Проекты: Ерасыл Кадыржан | Жобалар: Ерасыл Қадыржан |
| page.projects.description | Projects of Yerassyl Kadyrzhan, including GitDB, an embedded database in Go with Git-like versioning, and his future plans. | Проекты Ерасыла Кадыржана, включая GitDB, встраиваемую базу данных на Go с версионированием как в Git, и планы на будущее. | Ерасыл Қадыржанның жобалары, соның ішінде GitDB (Git сияқты нұсқалауы бар Go тіліндегі ендірілген дерекқор) және болашақ жоспарлары. |
| page.contact.title | Contact: Yerassyl Kadyrzhan | Контакты: Ерасыл Кадыржан | Байланыс: Ерасыл Қадыржан |
| page.contact.description | How to contact Yerassyl Kadyrzhan: email, GitHub and LinkedIn, plus a short statement on what this website stores. | Как связаться с Ерасылом Кадыржаном: email, GitHub и LinkedIn, а также короткое заявление о том, что хранит этот сайт. | Ерасыл Қадыржанмен байланысу жолдары: email, GitHub және LinkedIn, сондай-ақ сайттың не сақтайтыны туралы қысқа мәлімдеме. |
| page.notfound.title | Page not found: Yerassyl Kadyrzhan | Страница не найдена: Ерасыл Кадыржан | Бет табылмады: Ерасыл Қадыржан |
| page.notfound.description | The page you are looking for does not exist. Return to the home page of Yerassyl Kadyrzhan's website. | Запрошенной страницы не существует. Вернитесь на главную страницу сайта Ерасыла Кадыржана. | Сіз іздеген бет жоқ. Ерасыл Қадыржан сайтының басты бетіне оралыңыз. |

## Home (index.html)
| Key | EN | RU | KK |
|---|---|---|---|
| home.greeting | Hi, I'm Yerassyl | Привет, я Ерасыл | Сәлем, мен Ерасылмын |
| home.tagline | 3rd-year Information Systems student at KBTU | Студент 3 курса КБТУ, программа «Информационные системы» | ҚБТУ-дағы «Ақпараттық жүйелер» бағдарламасының 3-курс студенті |
| home.ctaProjects | View projects | Смотреть проекты | Жобаларды көру |
| home.ctaContact | Contact me | Написать мне | Маған жазу |
| home.aboutTitle | About me | Обо мне | Мен туралы |
| home.about | I study Information Systems at the School of Information Technology and Engineering of Kazakh-British Technical University in Almaty. In my free time I build personal software projects. The main one is GitDB, a small database engine written in Go. I also like drawing. | Я учусь на программе «Информационные системы» в Школе информационных технологий и инженерии Казахстанско-Британского технического университета в Алматы. В свободное время делаю личные программные проекты. Главный из них GitDB, небольшой движок базы данных на Go. Ещё я люблю рисовать. | Мен Алматыдағы Қазақстан-Британ техникалық университетінің Ақпараттық технологиялар және инженерия мектебінде «Ақпараттық жүйелер» бағдарламасы бойынша оқимын. Бос уақытымда жеке бағдарламалық жобалар жасаймын. Солардың ең негізгісі Go тілінде жазылған шағын дерекқор қозғалтқышы GitDB. Сондай-ақ сурет салғанды ұнатамын. |
| home.beyondTitle | Beyond study | Помимо учёбы | Оқудан тыс |
| home.hobbyTitle | Hobby | Хобби | Хобби |
| home.hobby | Drawing. | Рисование. | Сурет салу. |
| home.achievementTitle | Achievement | Достижение | Жетістік |
| home.achievement | Participant of the "Russian Bear Cub" linguistics competition, 8th grade. | Участник лингвистического конкурса «Русский медвежонок», 8 класс. | «Русский медвежонок» лингвистикалық байқауының қатысушысы, 8-сынып. |
| home.extraTitle | Extracurricular | Внеучебная деятельность | Оқудан тыс белсенділік |
| home.extra | Building my own software projects, such as GitDB. | Собственные программные проекты, например GitDB. | Өз бағдарламалық жобаларымды жасау, мысалы GitDB. |

## Education (education.html)
| Key | EN | RU | KK |
|---|---|---|---|
| edu.title | Education | Образование | Білім |
| edu.uniTitle | University | Университет | Университет |
| edu.uni | Kazakh-British Technical University (KBTU), Almaty | Казахстанско-Британский технический университет (КБТУ), Алматы | Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы |
| edu.schoolLabel | School | Школа | Мектеп |
| edu.school | School of Information Technology and Engineering | Школа информационных технологий и инженерии | Ақпараттық технологиялар және инженерия мектебі |
| edu.programmeLabel | Programme | Образовательная программа | Білім беру бағдарламасы |
| edu.programme | Information Systems | Информационные системы | Ақпараттық жүйелер |
| edu.yearLabel | Year of study | Курс | Курс |
| edu.year | 3rd year | 3 курс | 3-курс |
| edu.highSchoolTitle | High school | Средняя школа | Орта мектеп |
| edu.highSchool | School No. 40, Shu, Zhambyl Region, Kazakhstan | Школа № 40, г. Шу, Жамбылская область, Казахстан | №40 мектеп, Шу қаласы, Жамбыл облысы, Қазақстан |
| edu.coursesTitle | Completed courses | Пройденные курсы | Өткен курстар |
| course.CSCI2105.title | Algorithms and Data Structures | Алгоритмы и структуры данных | Алгоритмдер және деректер құрылымдары |
| course.CSCI2105.desc | Core data structures and algorithms for sorting, searching and graphs, with complexity analysis. | Основные структуры данных и алгоритмы сортировки, поиска и работы с графами, анализ сложности. | Негізгі деректер құрылымдары, сұрыптау, іздеу және графтар алгоритмдері, күрделілікті талдау. |
| course.CSCI2104.title | Databases | Базы данных | Дерекқорлар |
| course.CSCI2104.desc | Relational data modelling, SQL, normalisation, indexes and transactions. | Реляционное моделирование данных, SQL, нормализация, индексы и транзакции. | Реляциялық деректерді модельдеу, SQL, нормализация, индекстер және транзакциялар. |
| course.CSCI2106.title | Object-Oriented Programming and Design | Объектно-ориентированное программирование и проектирование | Объектіге бағытталған бағдарламалау және жобалау |
| course.CSCI2106.desc | Classes, encapsulation, inheritance, polymorphism and design principles. | Классы, инкапсуляция, наследование, полиморфизм и принципы проектирования. | Кластар, инкапсуляция, мұрагерлік, полиморфизм және жобалау қағидаттары. |
| course.CSCI3115.title | Computer Architecture | Архитектура компьютера | Компьютер архитектурасы |
| course.CSCI3115.desc | Data representation, processor organisation, instruction sets and memory hierarchy. | Представление данных, устройство процессора, системы команд и иерархия памяти. | Деректерді ұсыну, процессордың құрылысы, нұсқаулар жүйесі және жад иерархиясы. |
| course.INFT2102.title | IT Infrastructure and Computer Networks | ИТ-инфраструктура и компьютерные сети | АТ инфрақұрылымы және компьютерлік желілер |
| course.INFT2102.desc | Network models and protocols (TCP/IP), addressing, routing and IT infrastructure basics. | Сетевые модели и протоколы (TCP/IP), адресация, маршрутизация и основы ИТ-инфраструктуры. | Желілік модельдер мен хаттамалар (TCP/IP), адрестеу, маршруттау және АТ инфрақұрылымының негіздері. |
| course.INFT2205.title | Web Development | Веб-разработка | Веб-әзірлеу |
| course.INFT2205.desc | Building web applications with HTML, CSS, JavaScript and client–server interaction. | Создание веб-приложений: HTML, CSS, JavaScript и клиент-серверное взаимодействие. | HTML, CSS, JavaScript көмегімен веб-қосымшалар жасау және клиент пен сервердің өзара әрекеттесуі. |
| course.INFT4139.title | System Design | Проектирование систем | Жүйелерді жобалау |
| course.INFT4139.desc | Designing scalable systems: architecture styles, load balancing, caching and data storage. | Проектирование масштабируемых систем: архитектурные стили, балансировка нагрузки, кеширование и хранение данных. | Масштабталатын жүйелерді жобалау: архитектуралық стильдер, жүктемені теңгеру, кэштеу және деректерді сақтау. |

Course order: CSCI2105, CSCI2104, CSCI2106, CSCI3115, INFT2102, INFT2205, INFT4139.

## Projects (projects.html)
| Key | EN | RU | KK |
|---|---|---|---|
| proj.title | Projects | Проекты | Жобалар |
| proj.gitdbSummary | An embedded single-file database written in Go without external dependencies, with Git-like versioning of data. | Встраиваемая база данных в одном файле, написанная на Go без внешних зависимостей, с версионированием данных как в Git. | Go тілінде сыртқы тәуелділіксіз жазылған, бір файлда сақталатын ендірілген дерекқор. Деректерді Git сияқты нұсқалайды. |
| proj.f1 | Copy-on-write B+tree on disk and crash-safe commits | B+дерево на диске с copy-on-write и устойчивые к сбоям коммиты | Дискідегі copy-on-write B+ ағашы және ақауға төзімді коммиттер |
| proj.f2 | Transactions with snapshot readers | Транзакции с чтением из снимка данных | Деректердің лездік көшірмесінен оқитын транзакциялар |
| proj.f3 | PostgreSQL-like SQL with JOIN, GROUP BY, indexes and EXPLAIN ANALYZE | SQL как в PostgreSQL: JOIN, GROUP BY, индексы и EXPLAIN ANALYZE | PostgreSQL-ге ұқсас SQL: JOIN, GROUP BY, индекстер және EXPLAIN ANALYZE |
| proj.f4 | Git for data: commit log, AS OF queries, branches, diff and merge | Git для данных: журнал коммитов, запросы AS OF, ветки, diff и merge | Деректерге арналған Git: коммиттер журналы, AS OF сұраныстары, тармақтар, diff және merge |
| proj.f5 | psql-like console and a web interface | Консоль в стиле psql и веб-интерфейс | psql тәрізді консоль және веб-интерфейс |
| proj.github | View on GitHub | Открыть на GitHub | GitHub-та ашу |
| plans.title | Future plans | Планы на будущее | Болашақ жоспарлар |
| plans.step1 | Complete my bachelor's degree in Information Systems at KBTU. | Окончить бакалавриат по программе «Информационные системы» в КБТУ. | ҚБТУ-да «Ақпараттық жүйелер» бағдарламасы бойынша бакалавриатты аяқтау. |
| plans.step2 | Continue my studies in a master's programme. | Продолжить обучение в магистратуре. | Магистратурада оқуды жалғастыру. |

GitDB link: https://github.com/Yogksai/gitDB

## Contact (contact.html)
| Key | EN | RU | KK |
|---|---|---|---|
| contact.title | Contact | Контакты | Байланыс |
| contact.intro | The easiest way to reach me is by email. I am also on GitHub and LinkedIn. | Проще всего связаться со мной по email. Также я есть на GitHub и LinkedIn. | Маған email арқылы жазған ыңғайлы. Сондай-ақ GitHub пен LinkedIn-де бармын. |
| form.title | Write a message | Написать сообщение | Хабарлама жазу |
| form.hint | The form opens your own mail app with a prepared letter. This website does not send or store anything. | Форма откроет ваше почтовое приложение с готовым письмом. Сайт сам ничего не отправляет и не хранит. | Форма сіздің пошта қолданбаңызды дайын хатпен ашады. Сайттың өзі ештеңе жібермейді және сақтамайды. |
| form.name | Your name | Ваше имя | Атыңыз |
| form.subject | Subject | Тема | Тақырып |
| form.message | Message | Сообщение | Хабарлама |
| form.submit | Open in mail app | Открыть в почте | Поштада ашу |
| form.bodyName | Name | Имя | Аты |
| form.success | Your mail app should open now. If it did not, write to the address above. | Сейчас должно открыться почтовое приложение. Если этого не произошло, напишите на адрес выше. | Қазір пошта қолданбасы ашылуы керек. Ашылмаса, жоғарыдағы мекенжайға жазыңыз. |
| error.name | Please enter your name (2 to 80 characters). | Введите имя (от 2 до 80 символов). | Атыңызды енгізіңіз (2-ден 80 таңбаға дейін). |
| error.subject | Please enter a subject (3 to 120 characters). | Введите тему (от 3 до 120 символов). | Тақырыпты енгізіңіз (3-тен 120 таңбаға дейін). |
| error.message | Please write a message (10 to 2000 characters). | Напишите сообщение (от 10 до 2000 символов). | Хабарлама жазыңыз (10-нан 2000 таңбаға дейін). |
| privacy.title | Privacy | Конфиденциальность | Құпиялылық |
| privacy.text | This website does not use cookies, analytics or tracking. Your language and theme choices are saved only in your browser (localStorage). The font is loaded from Google Fonts. I do not publish my phone number, address, grades or documents here. | Этот сайт не использует cookies, аналитику и отслеживание. Выбранные язык и тема сохраняются только в вашем браузере (localStorage). Шрифт загружается с Google Fonts. Я не публикую здесь номер телефона, адрес, оценки и документы. | Бұл сайт cookie файлдарын, аналитиканы және бақылауды қолданбайды. Таңдаған тіліңіз бен тақырыбыңыз тек браузеріңізде (localStorage) сақталады. Қаріп Google Fonts қызметінен жүктеледі. Мен мұнда телефон нөмірімді, мекенжайымды, бағаларымды және құжаттарымды жарияламаймын. |

Links: email `kadirzhanerasyl@gmail.com` (as a mailto link; the link text is the address); GitHub https://github.com/Yogksai (text "github.com/Yogksai"); LinkedIn https://www.linkedin.com/in/yerassyl-kadyrzhan-1706b0357/ (text "LinkedIn"). The privacy section has `id="privacy"`.

## 404 (404.html)
| Key | EN | RU | KK |
|---|---|---|---|
| notfound.title | Page not found | Страница не найдена | Бет табылмады |
| notfound.text | The page you are looking for does not exist. | Такой страницы нет. | Сіз іздеген бет жоқ. |
| notfound.home | Back to home | На главную | Басты бетке оралу |

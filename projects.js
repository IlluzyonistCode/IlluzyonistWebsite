const projects = [
    {
        id: 'geoquest',
        category: 'websites',
        emoji: '🗺️🌍',
        name: 'GeoQuest',
        description: {
            en: 'Full-stack geospatial web application with a React frontend, Flask API, and PostGIS database',
            ru: 'Полнофункциональное геопространственное веб-приложение с React-фронтендом, Flask API и базой данных PostGIS',
            tr: 'React ön ucu, Flask API ve PostGIS veritabanıyla tam yığın jeouzaysal web uygulaması'

        },
        link: 'https://geoquest.corruptor.pro'
    },
    {
        id: 'illuzyonistblog',
        category: 'websites',
        emoji: '📝👁️',
        name: 'Illuzyonist Blog',
        description: {
            en: 'Flask-powered personal blog with a Markdown admin panel, SQLite storage, and per-post like/view tracking',
            ru: 'Персональный блог на Flask с Markdown-панелью администратора, хранилищем SQLite и отслеживанием лайков/просмотров для каждого поста',
            tr: 'Markdown yönetici paneli, SQLite depolama ve gönderi başına beğeni/görüntülenme takibiyle Flask tabanlı kişisel blog'

        },
        github: 'https://github.com/IlluzyonistCode/IlluzyonistBlog'
    },
    {
        id: 'notalone',
        category: 'websites',
        emoji: '🤝🔐',
        name: 'NotAlone',
        description: {
            en: 'Next.js social web application with Google OAuth authentication and persistent user data',
            ru: 'Next.js социальное веб-приложение с Google OAuth-аутентификацией и постоянными пользовательскими данными',
            tr: 'Google OAuth kimlik doğrulama ve kalıcı kullanıcı verileriyle Next.js sosyal web uygulaması'

        },
        link: 'https://not-alone.corruptor.pro'
    },
    {
        id: 'vitcom',
        category: 'websites',
        emoji: '🛒🌐',
        name: 'VitCom',
        description: {
            en: 'Next.js e-commerce platform for browsing, filtering, and purchasing products',
            ru: 'Next.js платформа электронной коммерции для просмотра, фильтрации и покупки товаров',
            tr: 'Ürünlere göz atmak, filtrelemek ve satın almak için Next.js e-ticaret platformu'

        },
        github: 'https://github.com/IlluzyonistCode/VitCom'
    },
    {
        id: 'vithome',
        category: 'websites',
        emoji: '🏠🔍',
        name: 'VitHome',
        description: {
            en: 'Full-stack MERN application for property rental discovery and booking',
            ru: 'Полнофункциональное MERN-приложение для поиска и бронирования аренды недвижимости',
            tr: 'Kiralık mülk keşfi ve rezervasyonu için tam yığın MERN uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/VitHome'
    },
    {
        id: 'vitnet',
        category: 'websites',
        emoji: '💬🌐',
        name: 'VitNet',
        description: {
            en: 'Django-based social network with MySQL backend and standard MVT architecture',
            ru: 'Социальная сеть на Django с MySQL-бэкендом и стандартной MVT-архитектурой',
            tr: 'MySQL arka ucu ve standart MVT mimarisine sahip Django tabanlı sosyal ağ'

        },
        link: 'https://vitnet.corruptor.pro'
    },
    {
        id: 'vitshelf',
        category: 'websites',
        emoji: '📚🌐',
        name: 'VitShelf',
        description: {
            en: 'Full-stack personal library app with a React/Redux frontend and an Express.js REST API backed by SQLite',
            ru: 'Полнофункциональное приложение личной библиотеки с React/Redux-фронтендом и Express.js REST API на SQLite',
            tr: 'React/Redux ön ucu ve SQLite destekli Express.js REST API ile tam yığın kişisel kütüphane uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/VitShelf'
    },
    {
        id: 'vitshelf2',
        category: 'websites',
        emoji: '📚⚡',
        name: 'VitShelf2',
        description: {
            en: 'VitShelf rebuilt as a TypeScript monorepo with Next.js, MobX, and SQLite',
            ru: 'VitShelf, переработанный как TypeScript-монорепозиторий с Next.js, MobX и SQLite',
            tr: 'Next.js, MobX ve SQLite ile TypeScript monorepo olarak yeniden inşa edilmiş VitShelf'

        },
        github: 'https://github.com/IlluzyonistCode/VitShelf2'
    },
    {
        id: 'vittube',
        category: 'websites',
        emoji: '🎬🌐',
        name: 'VitTube',
        description: {
            en: 'React video hosting web application with Redux Toolkit state management and Material UI',
            ru: 'React видеохостинговое веб-приложение с управлением состоянием Redux Toolkit и Material UI',
            tr: 'Redux Toolkit durum yönetimi ve Material UI ile React video barındırma web uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/VitTube'
    },
    {
        id: 'vitaplant',
        category: 'websites',
        emoji: '🌿🌱',
        name: 'VitaPlant',
        description: {
            en: 'Django web application for plant care and growth tracking',
            ru: 'Django веб-приложение для отслеживания ухода за растениями и их роста',
            tr: 'Bitki bakımı ve büyüme takibi için Django web uygulaması'

        },
        link: 'https://vitaplantsar.ru'
    },
    {
        id: 'vithenics',
        category: 'websites',
        emoji: '💪🏋️',
        name: 'Vithenics',
        description: {
            en: 'Calisthenics training web application with a structured exercise and progression database',
            ru: 'Веб-приложение для тренировок по калистенике со структурированной базой данных упражнений и прогрессий',
            tr: 'Yapılandırılmış egzersiz ve ilerleme veritabanıyla kalistenik antrenman web uygulaması'

        },
        link: 'https://vithenics.corruptor.pro'
    },
    {
        id: 'vitlingo',
        category: 'websites',
        emoji: '🌍🎵',
        name: 'Vitlingo',
        description: {
            en: 'Full-stack Turkish language learning platform with a Next.js client and a Node.js backend',
            ru: 'Полнофункциональная платформа изучения турецкого языка с клиентом на Next.js и бэкендом на Node.js',
            tr: 'Next.js istemcisi ve Node.js arka ucu ile tam yığın Türkçe öğrenme platformu'

        },
        link: 'https://vitlingo.corruptor.pro'
    },
    
    {
        id: 'architect',
        category: 'software',
        emoji: '🏗️🖥️',
        name: 'Architect',
        description: {
            en: 'PyQt6 desktop application for 3D structural modeling using a custom declarative language and boolean CSG pipeline',
            ru: 'Десктопное приложение PyQt6 для 3D-структурного моделирования с пользовательским декларативным языком и булевым CSG-конвейером',
            tr: 'Özel bildirimsel dil ve boolean CSG ardışık düzeni kullanan 3D yapısal modelleme için PyQt6 masaüstü uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/Architect'
    },
    {
        id: 'betlookup',
        category: 'software',
        emoji: '🧠⚽',
        name: 'BetLookUp',
        description: {
            en: 'Self-evolving sports betting analysis engine that trains neural networks via NEAT against historical data',
            ru: 'Самоэволюционирующий движок анализа ставок на спорт, обучающий нейросети через NEAT на исторических данных',
            tr: 'Tarihsel veriler üzerinde NEAT aracılığıyla sinir ağlarını eğiten kendi kendini geliştiren spor bahis analiz motoru'

        },
        github: 'https://github.com/IlluzyonistCode/BetLookUp'
    },
    {
        id: 'bullseye',
        category: 'software',
        emoji: '🎯📐',
        name: 'Bullseye',
        description: {
            en: 'PyQt6 desktop application for real-time ballistic trajectory visualization and aiming analysis',
            ru: 'Десктопное приложение PyQt6 для визуализации баллистических траекторий в реальном времени и анализа прицеливания',
            tr: 'Gerçek zamanlı balistik yörünge görselleştirme ve nişan alma analizi için PyQt6 masaüstü uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/Bullseye'
    },
    {
        id: 'crimsonedge',
        category: 'software',
        emoji: '🎯💉',
        name: 'CrimsonEdge',
        description: {
            en: 'Windows BloodStrike overlay that reads live process memory, applies skeletal bone matrix tracking, and renders an aimbot UI via PyQt6',
            ru: 'Windows-оверлей для BloodStrike, читающий живую память процесса, применяющий скелетное отслеживание костных матриц и отображающий UI аимбота через PyQt6',
            tr: 'Canlı süreç belleğini okuyan, iskelet kemik matrisi izleme uygulayan ve PyQt6 aracılığıyla nişan yardımı arayüzü oluşturan Windows BloodStrike kaplaması'

        },
        github: 'https://github.com/IlluzyonistCode/CrimsonEdge'
    },
    {
        id: 'evildetective',
        category: 'software',
        emoji: '🔍📱',
        name: 'EvilDetective',
        description: {
            en: 'Desktop tool for Android forensic analysis that extracts and decrypts application artifacts via ADB (based on Andriller)',
            ru: 'Десктопный инструмент для криминалистического анализа Android, извлекающий и расшифровывающий артефакты приложений через ADB (на основе Andriller)',
            tr: 'ADB aracılığıyla uygulama yapıtlarını çıkaran ve şifresini çözen Android adli analiz masaüstü aracı (Andriller tabanlı)'

        },
        github: 'https://github.com/IlluzyonistCode/EvilDetective'
    },
    {
        id: 'habitgame',
        category: 'software',
        emoji: '🎮✅',
        name: 'HabitGame',
        description: {
            en: 'PyQt6 habit tracker that gamifies personal progress with local SQLite storage and Google Drive sync',
            ru: 'Трекер привычек на PyQt6, превращающий личный прогресс в игру с локальным хранилищем SQLite и синхронизацией с Google Drive',
            tr: 'Yerel SQLite depolama ve Google Drive senkronizasyonuyla kişisel ilerlemeyi oyunlaştıran PyQt6 alışkanlık takipçisi'

        },
        github: 'https://github.com/IlluzyonistCode/HabitGame'
    },
    {
        id: 'hannibal',
        category: 'software',
        emoji: '🧠🎙️',
        name: 'Hannibal',
        description: {
            en: 'Electron desktop application for rhetoric training and forensic text analysis powered by OpenRouter AI',
            ru: 'Десктопное Electron-приложение для тренировки риторики и криминалистического анализа текста на базе OpenRouter AI',
            tr: 'OpenRouter AI destekli retorik eğitimi ve adli metin analizi için Electron masaüstü uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/Hannibal'
    },
    {
        id: 'lbsstudio',
        category: 'software',
        emoji: '🎥🖥️',
        name: 'LBS Studio',
        description: {
            en: 'Native C++ Qt desktop application for screen capture and streaming',
            ru: 'Нативное C++ Qt десктопное приложение для захвата экрана и стриминга',
            tr: 'Ekran yakalama ve yayın için yerel C++ Qt masaüstü uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/LBS-Studio'
    },
    {
        id: 'radar',
        category: 'software',
        emoji: '✈️📡',
        name: 'Radar',
        description: {
            en: 'Real-time aircraft tracking application that demodulates ADS-B signals and renders flight positions on a live map',
            ru: 'Приложение отслеживания самолётов в реальном времени, демодулирующее сигналы ADS-B и отображающее позиции рейсов на живой карте',
            tr: 'ADS-B sinyallerini demodüle eden ve uçuş konumlarını canlı haritada görüntüleyen gerçek zamanlı uçak takip uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/Radar'
    },
    {
        id: 'riddler',
        category: 'software',
        emoji: '🧩🔐',
        name: 'Riddler',
        description: {
            en: 'Plugin-based terminal application for interactive riddle sessions with entropy-scored answer validation',
            ru: 'Плагин-ориентированное терминальное приложение для интерактивных сессий загадок с энтропийной валидацией ответов',
            tr: 'Entropi puanlı cevap doğrulamasıyla interaktif bilmece oturumları için eklenti tabanlı terminal uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/Riddler'
    },
    {
        id: 'sentry',
        category: 'software',
        emoji: '🎯👁️',
        name: 'Sentry',
        description: {
            en: 'Webcam-tracking pan-tilt turret with an ESP32 firmware and OpenCV control app that only fires compressed-air darts on a human\'s command',
            ru: 'Наводящаяся по камере пан-тилт турель с прошивкой ESP32 и OpenCV-приложением управления, стреляющая дротиками сжатым воздухом только по команде человека',
            tr: 'ESP32 üretici yazılımı ve OpenCV kontrol uygulamasıyla web kamerasından hareketi izleyen pan-tilt taret, yalnızca bir insanın komutuyla sıkıştırılmış havayla dart ateşler'

        },
        github: 'https://github.com/IlluzyonistCode/Sentry'
    },
    {
        id: 'vitalarm',
        category: 'software',
        emoji: '⏰🔔',
        name: 'VitAlarm',
        description: {
            en: 'PyQt6 desktop alarm manager with WAV playback, state transitions, and a structured event model',
            ru: 'Менеджер будильников PyQt6 с воспроизведением WAV, переходами состояний и структурированной моделью событий',
            tr: 'WAV oynatma, durum geçişleri ve yapılandırılmış olay modeliyle PyQt6 masaüstü alarm yöneticisi'

        },
        github: 'https://github.com/IlluzyonistCode/VitAlarm'
    },
    {
        id: 'vitgdm',
        category: 'software',
        emoji: '🎮🌐',
        name: 'VitGDM',
        description: {
            en: 'Geometry Dash 2.1 multiplayer game client with TCP control messaging, UDP game state sync, and automatic UPnP port forwarding (OUTDATED)',
            ru: 'Клиент многопользовательской игры Geometry Dash 2.1 с TCP-сообщениями управления, UDP-синхронизацией игрового состояния и автоматической переадресацией портов UPnP (УСТАРЕЛО)',
            tr: 'TCP kontrol mesajlaşması, UDP oyun durumu senkronizasyonu ve otomatik UPnP port yönlendirmesiyle Geometry Dash 2.1 çok oyunculu oyun istemcisi (ESKİ)'

        },
        github: 'https://github.com/IlluzyonistCode/VitGDM'
    },
    {
        id: 'vitmusic',
        category: 'software',
        emoji: '🎵🖥️',
        name: 'VitMusic',
        description: {
            en: 'Hybrid Python/C++ desktop music player built with PyQt6 and OpenGL',
            ru: 'Гибридный Python/C++ десктопный музыкальный плеер на PyQt6 и OpenGL',
            tr: 'PyQt6 ve OpenGL ile oluşturulmuş hibrit Python/C++ masaüstü müzik çalar'

        },
        github: 'https://github.com/IlluzyonistCode/VitMusic'
    },
    {
        id: 'vitsleep',
        category: 'software',
        emoji: '😴📊',
        name: 'VitSleep',
        description: {
            en: 'React PWA for sleep tracking and analysis with offline capability and mobile responsiveness',
            ru: 'React PWA для отслеживания и анализа сна с возможностью работы офлайн и адаптивным дизайном',
            tr: 'Çevrimdışı özellik ve mobil uyumlulukla uyku takibi ve analizi için React PWA'

        },
        github: 'https://github.com/IlluzyonistCode/VitSleep'
    },

    {
        id: 'analyst',
        category: 'utilities',
        emoji: '📈🤖',
        name: 'Analyst',
        description: {
            en: 'Unified engine for market data ingestion, ML forecasting, and automated trading insight generation',
            ru: 'Унифицированный движок для сбора рыночных данных, ML-прогнозирования и генерации торговых инсайтов',
            tr: 'Piyasa verisi toplama, ML tahmini ve otomatik ticaret içgörüsü üretimi için birleşik motor'

        },
        github: 'https://github.com/IlluzyonistCode/Analyst'
    },
    {
        id: 'blight',
        category: 'utilities',
        emoji: '🖥️⚙️',
        name: 'Blight',
        description: {
            en: 'Python CLI tool for remote system administration and deployment automation',
            ru: 'Python CLI-инструмент для удалённого системного администрирования и автоматизации',
            tr: 'Uzaktan sistem yönetimi ve otomasyon için Python CLI aracı'

        },
        github: 'https://github.com/IlluzyonistCode/Blight'
    },
    {
        id: 'bomber',
        category: 'utilities',
        emoji: '📲📢',
        name: 'Bomber',
        description: {
            en: 'Multi-channel communication orchestration engine for concurrent SMS and voice call campaigns',
            ru: 'Многоканальный движок оркестрации для параллельных SMS и голосовых кампаний',
            tr: 'Eşzamanlı SMS ve sesli arama kampanyaları için çok kanallı iletişim orkestrasyon motoru'

        },
        github: 'https://github.com/IlluzyonistCode/Bomber'
    },
    {
        id: 'corruptor',
        category: 'utilities',
        emoji: '🕵️💻',
        name: 'Corruptor',
        description: {
            en: 'Remote command execution framework with a modular, sandbox-evading architecture',
            ru: 'Фреймворк удалённого выполнения команд с модульной архитектурой обхода песочниц',
            tr: 'Modüler, sandbox atlatma mimarisine sahip uzaktan komut yürütme çerçevesi'

        },
        github: 'https://github.com/IlluzyonistCode/Corruptor'
    },
    {
        id: 'doorbellwatcher',
        category: 'utilities',
        emoji: '🔔👁️',
        name: 'DoorbellWatcher',
        description: {
            en: 'Cross-platform CLI tool that monitors doorbell events and delivers system notifications',
            ru: 'Кроссплатформенный CLI-инструмент, отслеживающий события дверного звонка и доставляющий системные уведомления',
            tr: 'Kapı zili olaylarını izleyen ve sistem bildirimleri ileten platformlar arası CLI aracı'

        },
        github: 'https://github.com/IlluzyonistCode/DoorbellWatcher'
    },
    {
        id: 'editor',
        category: 'utilities',
        emoji: '🎬✂️',
        name: 'Editor',
        description: {
            en: 'Python toolkit for automated video production that assembles comparison videos and slideshows from media assets',
            ru: 'Python-инструментарий для автоматизированного производства видео, собирающий сравнительные ролики и слайдшоу из медиаресурсов',
            tr: 'Medya varlıklarından karşılaştırmalı videolar ve slayt gösterileri derleyen otomatik video prodüksiyonu için Python araç takımı'

        },
        github: 'https://github.com/IlluzyonistCode/Editor'
    },
    {
        id: 'hefesto',
        category: 'utilities',
        emoji: '🔧⚙️',
        name: 'Hefesto',
        description: {
            en: 'Professional Minecraft server pentesting toolkit (based on MCPTool)',
            ru: 'Профессиональный инструментарий пентестинга серверов Minecraft (на основе MCPTool)',
            tr: 'MCPTool tabanlı profesyonel Minecraft sunucu sızma testi araç takımı'

        },
        github: 'https://github.com/IlluzyonistCode/Hefesto'
    },
    {
        id: 'illusionist',
        category: 'utilities',
        emoji: '🕸️🔀',
        name: 'Illusionist',
        description: {
            en: 'Network manipulation toolkit that performs ARP spoofing and DNS override via a Django interface',
            ru: 'Инструментарий манипуляций с сетью, выполняющий ARP-спуфинг и переопределение DNS через интерфейс Django',
            tr: 'Django arayüzü üzerinden ARP aldatma ve DNS geçersiz kılma gerçekleştiren ağ manipülasyon araç takımı'

        },
        github: 'https://github.com/IlluzyonistCode/Illusionist'
    },
    {
        id: 'instigator',
        category: 'utilities',
        emoji: '💉🪟',
        name: 'Instigator',
        description: {
            en: 'Windows automation toolkit for system-level operations and code injection workflows (requires VitInject)',
            ru: 'Инструментарий автоматизации Windows для системных операций и рабочих процессов внедрения кода (требует VitInject)',
            tr: 'Sistem düzeyinde işlemler ve kod enjeksiyon iş akışları için Windows otomasyon araç takımı (VitInject gerektirir)'

        },
        github: 'https://github.com/IlluzyonistCode/Instigator'
    },
    {
        id: 'lurker',
        category: 'utilities',
        emoji: '🕵️🌐',
        name: 'Lurker',
        description: {
            en: 'Real-time DNS traffic capture and analysis tool with persistent, filterable query logs',
            ru: 'Инструмент захвата и анализа DNS-трафика в реальном времени с постоянными фильтруемыми журналами запросов',
            tr: 'Kalıcı, filtrelenebilir sorgu günlükleriyle gerçek zamanlı DNS trafiği yakalama ve analiz aracı'

        },
        github: 'https://github.com/IlluzyonistCode/Lurker'
    },
    {
        id: 'mapper',
        category: 'utilities',
        emoji: '🗺️📍',
        name: 'Mapper',
        description: {
            en: 'Python utility for programmatic generation and management of interactive geospatial maps',
            ru: 'Python-утилита для программной генерации и управления интерактивными геопространственными картами',
            tr: 'İnteraktif jeouzaysal haritaların programatik oluşturulması ve yönetimi için Python yardımcı programı'

        },
        github: 'https://github.com/IlluzyonistCode/Mapper'
    },
    {
        id: 'splitter',
        category: 'utilities',
        emoji: '🎵✂️',
        name: 'Splitter',
        description: {
            en: 'ML-based audio source separation tool that isolates vocals, drums, bass, and other stems from mixed tracks',
            ru: 'Инструмент разделения аудио на основе ML, изолирующий вокал, барабаны, бас и другие инструменты из смешанных треков',
            tr: 'Karışık parçalardan vokal, davul, bas ve diğer enstrümanları izole eden ML tabanlı ses kaynak ayrıştırma aracı'

        },
        github: 'https://github.com/IlluzyonistCode/Splitter'
    },
    {
        id: 'trickster',
        category: 'utilities',
        emoji: '🎭🔓',
        name: 'Trickster',
        description: {
            en: 'Network security testing toolkit for man-in-the-middle attack simulation and traffic interception',
            ru: 'Инструментарий тестирования сетевой безопасности для симуляции атак «человек посередине» и перехвата трафика',
            tr: 'Ortadaki adam saldırısı simülasyonu ve trafik müdahalesi için ağ güvenlik test araç takımı'

        },
        github: 'https://github.com/IlluzyonistCode/Trickster'
    },
    {
        id: 'verbatim',
        category: 'utilities',
        emoji: '🎙️📝',
        name: 'Verbatim',
        description: {
            en: 'CLI tool that converts Markdown text into natural Russian speech via Silero TTS, with automatic and manual word-stress placement',
            ru: 'CLI-инструмент, конвертирующий Markdown-текст в естественную русскую речь через Silero TTS с автоматической и ручной расстановкой ударений',
            tr: 'Markdown metnini Silero TTS aracılığıyla otomatik ve manuel vurgu yerleştirmeyle doğal Rusça konuşmaya dönüştüren CLI aracı'

        },
        github: 'https://github.com/IlluzyonistCode/Verbatim'
    },
    {
        id: 'vitbackup',
        category: 'utilities',
        emoji: '🔒💾',
        name: 'VitBackup',
        description: {
            en: 'Automated backup solution with encryption and flexible local or remote storage targets',
            ru: 'Автоматизированное решение для резервного копирования с шифрованием и гибкими целями хранения',
            tr: 'Şifreleme ve esnek yerel veya uzak depolama hedefleriyle otomatik yedekleme çözümü'

        },
        github: 'https://github.com/IlluzyonistCode/VitBackup'
    },
    {
        id: 'vitinject',
        category: 'utilities',
        emoji: '💉⚡',
        name: 'VitInject',
        description: {
            en: 'Python library for runtime code injection backed by native C extensions',
            ru: 'Python-библиотека для внедрения кода во время выполнения на нативных C-расширениях',
            tr: 'Yerel C uzantılarıyla desteklenen çalışma zamanı kod enjeksiyonu için Python kütüphanesi'

        },
        github: 'https://github.com/IlluzyonistCode/VitInject'
    },
    {
        id: 'vitscript',
        category: 'utilities',
        emoji: '📝🪟',
        name: 'VitScript',
        description: {
            en: 'Compiler that transforms a custom scripting language into standalone Windows executables',
            ru: 'Компилятор, превращающий пользовательский скриптовый язык в автономные Windows-исполняемые файлы',
            tr: 'Özel bir betik dilini bağımsız Windows yürütülebilir dosyalarına dönüştüren derleyici'

        },
        github: 'https://github.com/IlluzyonistCode/VitScript'
    },
    {
        id: 'viterface',
        category: 'utilities',
        emoji: '🖼️⚙️',
        name: 'Viterface',
        description: {
            en: 'Python toolkit for GUI application development with system integration and configuration handling',
            ru: 'Python-инструментарий для разработки GUI-приложений с системной интеграцией и обработкой конфигурации',
            tr: 'Sistem entegrasyonu ve yapılandırma yönetimiyle GUI uygulama geliştirme için Python araç takımı'

        },
        github: 'https://github.com/IlluzyonistCode/Viterface'
    },
    {
        id: 'vitsploit',
        category: 'utilities',
        emoji: '🔍💣',
        name: 'Vitsploit',
        description: {
            en: 'Security automation framework that aggregates reconnaissance tools and external APIs into a unified workflow',
            ru: 'Фреймворк автоматизации безопасности, объединяющий инструменты разведки и внешние API в единый рабочий процесс',
            tr: 'Keşif araçlarını ve harici API lerini birleşik bir iş akışında toplayan güvenlik otomasyon çerçevesi'

        },
        github: 'https://github.com/IlluzyonistCode/Vitsploit'
    },

    {
        id: 'astronomer',
        category: 'bots',
        emoji: '🌦️🤖',
        name: 'Astronomer',
        description: {
            en: 'Telegram bot that delivers real-time weather conditions, wind data, and sunrise/sunset times via inline keyboard navigation',
            ru: 'Telegram-бот, доставляющий данные о погоде, ветре и времени восхода/заката через навигацию по инлайн-клавиатуре',
            tr: 'Satır içi klavye navigasyonu aracılığıyla gerçek zamanlı hava durumu, rüzgar verileri ve gün doğumu/batımı bilgilerini sunan Telegram botu'

        },
        github: 'https://github.com/IlluzyonistCode/Astronomer'
    },
    {
        id: 'coinchecker',
        category: 'bots',
        emoji: '💰📊',
        name: 'CoinChecker',
        description: {
            en: 'Cryptocurrency price monitoring bot that pushes live market alerts to users via Viber',
            ru: 'Бот мониторинга криптовалютных курсов, отправляющий живые рыночные уведомления пользователям через Viber',
            tr: 'Viber üzerinden kullanıcılara canlı piyasa uyarıları ileten kripto para fiyat izleme botu'

        },
        github: 'https://github.com/IlluzyonistCode/CoinChecker'
    },
    {
        id: 'gambler',
        category: 'bots',
        emoji: '🃏🎮',
        name: 'Gambler',
        description: {
            en: 'Python bot for the Russian online card game "101 Online" with session management and server communication',
            ru: 'Python-бот для российской онлайн-карточной игры «101 Online» с управлением сессиями и серверной коммуникацией',
            tr: 'Oturum yönetimi ve sunucu iletişimiyle Rus çevrimiçi kart oyunu "101 Online" için Python botu'

        },
        github: 'https://github.com/IlluzyonistCode/Gambler'
    },
    {
        id: 'unique',
        category: 'bots',
        emoji: '🕵️⚙️',
        name: 'Unique',
        description: {
            en: 'VK dating service with a system of finding a unique "hash couple"',
            ru: 'VK-сервис знакомств с системой поиска уникальной «хэш-пары»',
            tr: 'Benzersiz bir "hash çifti" bulma sistemiyle VK flört servisi'

        },
        github: 'https://github.com/IlluzyonistCode/Unique'
    },
    {
        id: 'vendingtracker',
        category: 'bots',
        emoji: '🏪📡',
        name: 'VendingTracker',
        description: {
            en: 'Asynchronous monitoring MAX bot for managing Linkit vending machines with real-time API integration and notifications',
            ru: 'Асинхронный MAX-бот мониторинга для управления вендинговыми автоматами Linkit с интеграцией API в реальном времени и уведомлениями',
            tr: 'Linkit otomatlarını gerçek zamanlı API entegrasyonu ve bildirimlerle yönetmek için asenkron MAX izleme botu'

        },
        github: 'https://github.com/IlluzyonistCode/VendingTracker'
    },
    {
        id: 'vitcasino',
        category: 'bots',
        emoji: '🎰🤖',
        name: 'VitCasino',
        description: {
            en: 'Telegram-based casino bot framework with multiple game types and user management',
            ru: 'Фреймворк Telegram-казино-бота с несколькими типами игр и управлением пользователями',
            tr: 'Birden fazla oyun türü ve kullanıcı yönetimiyle Telegram tabanlı kumarhane botu çerçevesi'

        },
        github: 'https://github.com/IlluzyonistCode/VitCasino'
    },
    {
        id: 'warden',
        category: 'bots',
        emoji: '🛡️🤖',
        name: 'Warden',
        description: {
            en: 'Telegram bot for community moderation, rule enforcement, and engagement tracking',
            ru: 'Telegram-бот для модерации сообщества, применения правил и отслеживания активности',
            tr: 'Topluluk moderasyonu, kural uygulama ve etkileşim takibi için Telegram botu'

        },
        github: 'https://github.com/IlluzyonistCode/Warden'
    },

    {
        id: 'shapeshifter',
        category: 'services',
        emoji: '🔒🌐',
        name: 'Shapeshifter',
        description: {
            en: 'Secure tunneling service that conceals traffic through TLS-based transport with cryptographic handshakes',
            ru: 'Сервис безопасного туннелирования, скрывающий трафик через TLS-транспорт с криптографическими рукопожатиями',
            tr: 'Kriptografik el sıkışmalarla TLS tabanlı aktarım aracılığıyla trafiği gizleyen güvenli tünelleme hizmeti'

        },
        github: 'https://github.com/IlluzyonistCode/Shapeshifter'
    },
    {
        id: 'soulbinder',
        category: 'services',
        emoji: '🛠️⚙️',
        name: 'Soulbinder',
        description: {
            en: 'Pure-Python infrastructure management framework unifying network analysis, security auditing, automation, and monitoring into one event-driven core',
            ru: 'Фреймворк управления инфраструктурой на чистом Python, объединяющий сетевой анализ, аудит безопасности, автоматизацию и мониторинг в едином событийно-ориентированном ядре',
            tr: 'Ağ analizi, güvenlik denetimi, otomasyon ve izlemeyi tek bir olay güdümlü çekirdekte birleştiren saf Python altyapı yönetim çerçevesi'

        },
        github: 'https://github.com/IlluzyonistCode/Soulbinder'
    },
    {
        id: 'tspux',
        category: 'services',
        emoji: '🌐🔬',
        name: 'TSPU X',
        description: {
            en: 'Polyglot network traffic management platform with a C++ packet engine, Elixir orchestration layer, Scala aggregator, and Python admin interface',
            ru: 'Полиглот-платформа управления сетевым трафиком с C++-движком пакетов, уровнем оркестрации Elixir, агрегатором Scala и Python-интерфейсом администратора',
            tr: 'C++ paket motoru, Elixir orkestrasyon katmanı, Scala toplayıcı ve Python yönetici arayüzüyle çok dilli ağ trafiği yönetim platformu'

        },
        github: 'https://github.com/IlluzyonistCode/TSPU-X'
    },
    {
        id: 'vitcoin',
        category: 'services',
        emoji: '⛓️💸',
        name: 'VitCoin',
        description: {
            en: 'Peer-to-peer blockchain application with async node communication, wallet key pairs, and a full transaction lifecycle',
            ru: 'Одноранговое блокчейн-приложение с асинхронной коммуникацией узлов, парами ключей кошелька и полным жизненным циклом транзакций',
            tr: 'Asenkron düğüm iletişimi, cüzdan anahtar çiftleri ve tam işlem yaşam döngüsüyle eşler arası blok zinciri uygulaması'

        },
        github: 'https://github.com/IlluzyonistCode/VitCoin'
    },
    {
        id: 'vitline',
        category: 'services',
        emoji: '🌐🔐',
        name: 'Vitline',
        description: {
            en: 'Privacy-first ISP stack unifying RADIUS auth, WireGuard, BGP, DoH DNS, NetFlow monitoring, and a DPI-evasion tunnel',
            ru: 'Приватный ISP-стек, объединяющий RADIUS-аутентификацию, WireGuard, BGP, DoH DNS, мониторинг NetFlow и туннель для обхода DPI',
            tr: 'RADIUS kimlik doğrulama, WireGuard, BGP, DoH DNS, NetFlow izleme ve DPI atlatma tünelini birleştiren gizlilik odaklı ISP yığını'

        },
        github: 'https://github.com/IlluzyonistCode/Vitline'
    },

    {
        id: 'mestoad',
        category: 'yandex',
        emoji: '🟡💻',
        name: 'mesto-ad',
        description: {
            en: 'Yandex Frontend course: Mesto',
            ru: 'Курс Frontend-разработки Яндекса: Место',
            tr: 'Yandex Frontend kursu: Mesto'
        },
        github: 'https://github.com/IlluzyonistCode/mesto-ad'
    },
    {
        id: 'mestoproduction',
        category: 'yandex',
        emoji: '🟡💻',
        name: 'mesto-production',
        description: {
            en: 'Yandex Frontend course: Mesto Production',
            ru: 'Курс Frontend-разработки Яндекса: Место (продакшн)',
            tr: 'Yandex Frontend kursu: Mesto Production'
        },
        github: 'https://github.com/IlluzyonistCode/mesto-production'
    },
    {
        id: 'todopre',
        category: 'yandex',
        emoji: '🟡💻',
        name: 'to-do-pre',
        description: {
            en: 'Yandex Frontend course: To do',
            ru: 'Курс Frontend-разработки Яндекса: Список дел',
            tr: 'Yandex Frontend kursu: To do'
        },
        github: 'https://github.com/IlluzyonistCode/to-do-pre'
    },
    {
        id: 'zakrivayuschiyteg',
        category: 'yandex',
        emoji: '🟡💻',
        name: 'zakrivayuschiy-teg-ad',
        description: {
            en: 'Yandex Frontend course: Zakrivayuschiy teg',
            ru: 'Курс Frontend-разработки Яндекса: Закрывающий тег',
            tr: 'Yandex Frontend kursu: Zakrivayuschiy teg'
        },
        github: 'https://github.com/IlluzyonistCode/zakrivayuschiy-teg-ad'
    },
    {
        id: 'posmotrivokno',
        category: 'yandex',
        emoji: '🟡💻',
        name: 'posmotri-v-okno-ad',
        description: {
            en: 'Yandex Frontend course: Posmotri v okno',
            ru: 'Курс Frontend-разработки Яндекса: Посмотри в окно',
            tr: 'Yandex Frontend kursu: Posmotri v okno'
        },
        github: 'https://github.com/IlluzyonistCode/posmotri-v-okno-ad'
    },
    {
        id: 'slozhnososredotochitsya',
        category: 'yandex',
        emoji: '🟡💻',
        name: 'slozhno-sosredotochitsya-ad',
        description: {
            en: 'Yandex Frontend course: Slozhno sosredotochitsya',
            ru: 'Курс Frontend-разработки Яндекса: Сложно сосредоточиться',
            tr: 'Yandex Frontend kursu: Slozhno sosredotochitsya'
        },
        github: 'https://github.com/IlluzyonistCode/slozhno-sosredotochitsya-ad'
    },
    {
        id: 'onotebonado',
        category: 'yandex',
        emoji: '🟡💻',
        name: 'ono-tebe-nado-ad',
        description: {
            en: 'Yandex Frontend course: Ono tebe nado',
            ru: 'Курс Frontend-разработки Яндекса: Оно тебе надо',
            tr: 'Yandex Frontend kursu: Ono tebe nado'
        },
        github: 'https://github.com/IlluzyonistCode/ono-tebe-nado-ad'
    },

    {
        id: 'hisphere',
        category: 'hisphere',
        emoji: '🌐🤝',
        name: 'HiSphere',
        description: {
            en: 'A social network built around shared interests and real connections — a space where communities form around what actually matters to their members.',
            ru: 'Социальная сеть, построенная вокруг общих интересов и настоящих связей — пространство, где сообщества формируются вокруг того, что действительно важно.',
            tr: 'Ortak ilgi alanları ve gerçek bağlantılar etrafında kurulu sosyal ağ — toplulukların gerçekten önemli olan şeyler etrafında oluştuğu bir alan.'
        },
        link: 'https://hisphere.net'
    },
    {
        id: 'connect-me',
        category: 'hisphere',
        emoji: '💬🔗',
        name: 'ConnectMe',
        description: {
            en: 'A messaging and discovery platform within the HiSphere ecosystem, designed for meaningful one-on-one and group conversations.',
            ru: 'Мессенджер и платформа знакомств внутри экосистемы HiSphere, созданная для содержательных личных и групповых разговоров.',
            tr: 'HiSphere ekosistemi içinde anlamlı birebir ve grup konuşmaları için tasarlanmış mesajlaşma ve keşif platformu.'
        },
        link: 'https://connect-me.hisphere.net'
    },
    {
        id: 'hizip',
        category: 'hisphere',
        emoji: '📦⚡',
        name: 'HiZip',
        description: {
            en: 'A fast and minimal file sharing tool in the HiSphere ecosystem — send and receive files without friction or unnecessary overhead.',
            ru: 'Быстрый и минималистичный инструмент обмена файлами в экосистеме HiSphere — отправляй и получай файлы без лишних шагов.',
            tr: 'HiSphere ekosisteminde hızlı ve minimal dosya paylaşım aracı — sürtünme veya gereksiz ek yük olmadan dosya gönder ve al.'
        },
        link: 'https://hisphere.net'
    },

    {
        id: 'mentalist',
        category: 'mentalist',
        emoji: '🐺🧠',
        name: 'Mentalist',
        description: {
            en: 'Advanced intelligence system for Wolvesville — tracks roles, analyses game state via Monte Carlo simulation, predicts player activity, and automates in-game actions',
            ru: 'Продвинутая система интеллекта для Wolvesville — отслеживает роли, анализирует игровое состояние через симуляцию Монте-Карло и автоматизирует внутриигровые действия',
            tr: 'Wolvesville için gelişmiş zeka sistemi — rolleri izler, Monte Carlo simülasyonu aracılığıyla oyun durumunu analiz eder ve oyun içi eylemleri otomatikleştirir'

        },
        link: 'https://mentalist.corruptor.pro'
    },

    {
        id: 'apexaudio',
        category: 'danilchenko',
        emoji: '🎵🖥️',
        name: 'Apex Audio',
        description: {
            en: 'Electron desktop music player with sidebar library management and playlist support.',
            ru: 'Electron десктопный музыкальный плеер с управлением библиотекой через боковую панель и поддержкой плейлистов.',
            tr: 'Kenar çubuğu kütüphane yönetimi ve çalma listesi desteğiyle Electron masaüstü müzik çalar.'
        },
        github: 'https://github.com/danilcenkodanil89-cpu/Apex-Audio'
    },
    {
        id: 'nexusforge',
        category: 'danilchenko',
        emoji: '🎮🚀',
        name: 'Nexus Forge',
        description: {
            en: 'Electron-based game launcher with a glass-morphism UI and secure process architecture.',
            ru: 'Electron-лаунчер игр с UI в стиле стекломорфизма и безопасной архитектурой процессов.',
            tr: 'Cam morfizm UI ve güvenli süreç mimarisine sahip Electron tabanlı oyun başlatıcı.'
        },
        github: 'https://github.com/danilcenkodanil89-cpu/Nexus-Forge'
    },
    {
        id: 'qwenchat',
        category: 'danilchenko',
        emoji: '🤖💬',
        name: 'Qwen Chat',
        description: {
            en: 'Electron desktop AI chat client with a built-in code editor for technical conversations.',
            ru: 'Electron десктопный AI чат-клиент со встроенным редактором кода для технических разговоров.',
            tr: 'Teknik konuşmalar için yerleşik kod editörüyle Electron masaüstü AI sohbet istemcisi.'
        },
        github: 'https://github.com/danilcenkodanil89-cpu/Qwen-Chat'
    },

    {
        id: 'lionsystems',
        category: 'lionsystems',
        emoji: '🦁⚙️',
        name: 'LIONSYSTEMS',
        description: {
            en: 'A LiFePO4 battery monitoring ecosystem: an ESP32 board transmits telemetry over BLE and Wi-Fi to a mobile app that displays battery parameters and lets you control the board in real time.',
            ru: 'Экосистема мониторинга LiFePO4-батарей: плата на ESP32 передаёт телеметрию по BLE и Wi-Fi в мобильное приложение, которое показывает параметры батареи и позволяет управлять платой в реальном времени.',
            tr: 'LiFePO4 batarya izleme ekosistemi: ESP32 tabanlı kart, telemetri verilerini BLE ve Wi-Fi üzerinden mobil uygulamaya iletir; uygulama batarya parametrelerini gösterir ve kartı gerçek zamanlı olarak kontrol etmenizi sağlar.'
        },
        link: 'https://app.battchain.ru'
    },

    {
        id: 'sawwolvesville',
        category: 'stories',
        emoji: '🐺🩸',
        name: 'Saw: Wolvesville',
        description: {
            en: '"Saw: Wolvesville" online book',
            ru: 'Онлайн-книга «Saw: Wolvesville»',
            tr: '"Saw: Wolvesville" çevrimiçi kitabı'

        },
        link: 'https://saw-wolvesville.corruptor.pro'
    },
    {
        id: 'theclassmate',
        category: 'stories',
        emoji: '🎓🔪',
        name: 'The Classmate',
        description: {
            en: '"The Classmate" online book',
            ru: 'Онлайн-книга «The Classmate»',
            tr: '"The Classmate" çevrimiçi kitabı'

        },
        link: 'https://the-classmate.corruptor.pro'
    }
];

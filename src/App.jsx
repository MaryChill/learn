import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Code2,
  Flame,
  Layers3,
  Menu,
  Pause,
  Rocket,
  Sparkles,
  Target,
  Terminal,
  X,
} from 'lucide-react';

const weeks = [
  {
    title: 'Основы Node.js',
    topics: [
      'Что такое сервер и клиент',
      'Среда выполнения Node.js',
      'Модули, npm, package.json',
      'Event Loop в Node.js',
      'HTTP-запросы и ответы',
      'Создание простого HTTP-сервера',
      'Знакомство с Cursor или Claude Code',
    ],
    result: 'Самостоятельно запустить сервер и обработать запрос.',
  },
  {
    title: 'REST API',
    topics: [
      'HTTP-методы и статус-коды',
      'REST и CRUD',
      'Express: маршрутизация и middleware',
      'JSON, заголовки, параметры запросов',
      'Postman или Bruno',
      'Обработка ошибок',
    ],
    result: 'Написать API для создания, редактирования и удаления задач.',
  },
  {
    title: 'NestJS',
    topics: [
      'Модули, контроллеры и сервисы',
      'Dependency Injection',
      'DTO и валидация',
      'Guards, Pipes и Filters',
      'Конфигурация приложения',
      'Документирование API через Swagger',
    ],
    result: 'Перенести своё API на NestJS.',
  },
  {
    title: 'PostgreSQL и SQL',
    topics: [
      'Таблицы, типы данных и ограничения',
      'Первичные и внешние ключи',
      'SELECT, INSERT, UPDATE, DELETE',
      'JOIN, GROUP BY, агрегатные функции',
      'Связи между таблицами',
      'Индексы и транзакции',
    ],
    result: 'Спроектировать базу данных своего приложения.',
  },
  {
    title: 'ORM и авторизация',
    topics: [
      'Prisma и миграции',
      'Подключение PostgreSQL к NestJS',
      'Хеширование паролей',
      'Cookies, сессии и JWT',
      'Роли и права доступа',
      'Основы XSS, CSRF и SQL-инъекций',
    ],
    result: 'Реализовать регистрацию, вход и защищённые маршруты.',
  },
  {
    title: 'Linux и сети',
    topics: [
      'Терминал и Bash',
      'Файловая система и права доступа',
      'Процессы, порты и переменные окружения',
      'SSH',
      'DNS, TCP/IP, HTTP и HTTPS',
      'Основы Nginx',
    ],
    result: 'Запустить приложение на Linux-сервере.',
  },
  {
    title: 'Docker',
    topics: [
      'Образы и контейнеры',
      'Dockerfile',
      'Volumes и сети',
      'Docker Compose',
      'Контейнеризация фронтенда и бэкенда',
      'Запуск PostgreSQL в контейнере',
    ],
    result: 'Запускать весь проект одной командой.',
  },
  {
    title: 'CI/CD и деплой',
    topics: [
      'GitHub Actions',
      'Этапы сборки и проверки кода',
      'Автоматический запуск тестов',
      'Секреты и переменные окружения',
      'Деплой приложения',
      'HTTPS, логи и основы отката релиза',
    ],
    result: 'Развернуть доступное через интернет приложение.',
  },
  {
    title: 'Тестирование',
    topics: [
      'Unit, integration и E2E-тесты',
      'Vitest или Jest',
      'React Testing Library',
      'Supertest для API',
      'Playwright',
      'Тестирование с помощью AI',
    ],
    result: 'Покрыть ключевые пользовательские сценарии тестами.',
  },
  {
    title: 'Продуктовая аналитика',
    topics: [
      'Бизнес-цели и пользовательские сценарии',
      'Событийная аналитика',
      'Конверсия и воронки',
      'Retention, DAU и MAU',
      'Основы A/B-тестирования',
      'Подключение PostHog',
    ],
    result: 'Отслеживать действия пользователей и построить воронку.',
  },
  {
    title: 'Архитектура и AI',
    topics: [
      'Разделение ответственности между модулями',
      'Кеширование и знакомство с Redis',
      'Основы очередей задач',
      'Работа AI-агента с репозиторием',
      'Декомпозиция задач для агента',
      'Code review, отладка и проверка AI-кода',
    ],
    result: 'Самостоятельно реализовать новую фичу с помощью AI-агента.',
  },
  {
    title: 'Подготовка к трудоустройству',
    topics: [
      'Рефакторинг проекта',
      'Документация и README',
      'Описание архитектуры',
      'Повторение вопросов по JavaScript и React',
      'Подготовка к Fullstack-собеседованиям',
      'Обновление резюме и портфолио',
    ],
    result: 'Уметь продемонстрировать проект и объяснить принятые решения.',
  },
];
const frontend = [
  [
    '01—04',
    'JavaScript',
    '«Выразительный JavaScript», замыкания, прототипы, асинхронность, Event Loop',
  ],
  ['05—06', 'TypeScript', 'Generics, utility types, narrowing, conditional и mapped types'],
  ['07—08', 'React', 'Reconciliation, рендеринг, хуки, мемоизация, управление состоянием'],
  ['09—10', 'Next.js', 'SSR, SSG, ISR, Server Components, кеширование'],
  [
    '11—12',
    'Инженерный фронтенд',
    'Браузер, производительность, архитектура фронтенда, подготовка к собеседованиям',
  ],
];
const resources = [
  ['JavaScript', 'Выразительный JavaScript', 'https://eloquentjavascript.net/'],
  ['Теория фронтенда', 'Современный учебник JavaScript', 'https://learn.javascript.ru/'],
  ['Fullstack', 'Full Stack Open', 'https://fullstackopen.com/en/'],
  ['Node.js', 'Node.js Learn', 'https://nodejs.org/en/learn'],
  ['NestJS', 'Документация NestJS', 'https://docs.nestjs.com/'],
  ['SQL', 'SQLBolt', 'https://sqlbolt.com/'],
  ['PostgreSQL', 'PostgreSQL Tutorial', 'https://www.postgresql.org/docs/current/tutorial.html'],
  ['Docker', 'Docker Get Started', 'https://docs.docker.com/get-started/'],
  ['CI/CD', 'GitHub Actions', 'https://docs.github.com/en/actions'],
  ['AI', 'Документация Cursor', 'https://cursor.com/docs'],
  ['Аналитика', 'PostHog Tutorials', 'https://posthog.com/tutorials'],
  ['Тестирование', 'Playwright', 'https://playwright.dev/docs/intro'],
];
const days = [
  ['ПН', 'Фронтенд'],
  ['ВТ', 'Фронтенд'],
  ['СР', 'Смежные навыки'],
  ['ЧТ', 'Смежные навыки'],
  ['ПТ', 'Смежные навыки'],
  ['СБ', 'Отдых'],
  ['ВС', 'Отдых'],
];
const allocations = [
  [
    'Фронтенд',
    'JavaScript, TypeScript, React, Next.js',
    'Твоя основная специализация',
    40,
    '#b4df5b',
  ],
  [
    'Backend и базы данных',
    'Node.js, NestJS, PostgreSQL, Prisma',
    'Главная новая компетенция',
    30,
    '#6993f3',
  ],
  ['DevOps', 'Linux, Docker, CI/CD, Nginx', 'Самостоятельный деплой', 15, '#edac74'],
  ['AI-инструменты', 'Cursor или Claude Code', 'Работа с агентами и проверка кода', 10, '#b28adf'],
  ['Аналитика', 'PostHog, продуктовые метрики', 'Понимание результата разработки', 5, '#66c7b5'],
];
const jobs = [
  ['01', 'Месяц 1', 'Основы бэкенда', 'Продолжаешь откликаться на Frontend и React Developer.'],
  [
    '02',
    'Месяц 2',
    'Fullstack и деплой',
    'Добавляешь вакансии Fullstack TypeScript и Software Engineer с фронтенд-фокусом.',
  ],
  [
    '03',
    'Месяц 3',
    'Инженерные и продуктовые навыки',
    'Добавляешь Product Engineer и Frontend Engineer с расширенной ответственностью.',
  ],
  [
    '04',
    'Месяцы 4–5',
    'Финансовый резерв',
    'Приоритет — собеседования, трудоустройство и точечное закрытие пробелов.',
  ],
];
const safeRead = () => {
  try {
    return JSON.parse(localStorage.getItem('learning-plan-progress') || '{}');
  } catch {
    return {};
  }
};

function SectionTitle({ eyebrow, title, note }) {
  return (
    <div className="section-title">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </div>
  );
}

function App() {
  const [checked, setChecked] = useState(safeRead);
  const [open, setOpen] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const total = useMemo(() => weeks.reduce((sum, week) => sum + week.topics.length, 0), []);
  const completed = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((completed / total) * 100);
  useEffect(() => {
    localStorage.setItem('learning-plan-progress', JSON.stringify(checked));
  }, [checked]);
  const toggle = (id) => setChecked((current) => ({ ...current, [id]: !current[id] }));
  const clearProgress = () => {
    if (window.confirm('Сбросить весь прогресс обучения?')) setChecked({});
  };
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <Layers3 size={17} />
          </span>
          <span>
            FIELDNOTES<span className="brand-dot">.</span>
          </span>
        </a>
        <nav className={navOpen ? 'nav nav-open' : 'nav'}>
          <a href="#roadmap" onClick={() => setNavOpen(false)}>
            Программа
          </a>
          <a href="#frontend" onClick={() => setNavOpen(false)}>
            Фронтенд
          </a>
          <a href="#project" onClick={() => setNavOpen(false)}>
            Проект
          </a>
          <a href="#resources" onClick={() => setNavOpen(false)}>
            Ресурсы
          </a>
        </nav>
        <div className="top-progress">
          <span className="top-progress-label">ТВОЙ ПРОГРЕСС</span>
          <strong>{progress}%</strong>
          <span className="top-progress-track">
            <i style={{ width: `${progress}%` }} />
          </span>
        </div>
        <button className="menu-btn" aria-label="Открыть меню" onClick={() => setNavOpen(!navOpen)}>
          {navOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="live-dot" /> ПЕРСОНАЛЬНЫЙ ROADMAP <span className="kicker-line" /> 12
              НЕДЕЛЬ
            </div>
            <h1>
              От Middle Frontend
              <br />к <span>Fullstack</span> /<br />
              Product Engineer<span className="hero-period">.</span>
            </h1>
            <p className="hero-lede">
              План роста без гонки за всеми технологиями. Остаёшься сильным фронтенд-разработчиком и
              учишься доводить продукт от задачи до продакшена.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#roadmap">
                Начать обучение <ArrowDown size={16} />
              </a>
              <a className="text-link" href="#schedule">
                Как устроен план <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <div className="avatar-stack">
                <i>JS</i>
                <i>TS</i>
                <i>✳</i>
              </div>
              <span>
                Сначала — одна неделя.
                <br />
                <b>Остальное разберём по пути.</b>
              </span>
            </div>
          </div>
          <div className="hero-art" aria-label="Схема пути от интерфейса к продукту">
            <div className="art-top">
              <span>КАРТА НАВЫКОВ</span>
              <span className="art-top-right">
                <i /> НА ПУТИ
              </span>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-lines">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="art-center">
              <div className="art-center-icon">
                <Code2 size={26} />
              </div>
              <small>PRODUCT</small>
              <b>ENGINEER</b>
            </div>
            <div className="skill-node node-js">
              <span className="node-icon node-green">JS</span>
              <span>
                <b>Frontend</b>
                <small>React · Next.js</small>
              </span>
            </div>
            <div className="skill-node node-api">
              <span className="node-icon node-blue">
                <Layers3 size={17} />
              </span>
              <span>
                <b>Backend</b>
                <small>Node · NestJS</small>
              </span>
            </div>
            <div className="skill-node node-db">
              <span className="node-icon node-orange">◉</span>
              <span>
                <b>Data</b>
                <small>PostgreSQL</small>
              </span>
            </div>
            <div className="skill-node node-ship">
              <span className="node-icon node-purple">
                <Rocket size={16} />
              </span>
              <span>
                <b>Ship it</b>
                <small>CI/CD · Docker</small>
              </span>
            </div>
            <div className="art-index">
              01 — 12 <span>WEEKS</span>
            </div>
            <div className="art-stamp">
              <Sparkles size={14} /> BUILD
              <br />A PRODUCT
            </div>
          </div>
          <div className="hero-bottomline">
            <span>КАРЬЕРНЫЙ ПЕРЕХОД</span>
            <span>МОСКОВСКИЙ РЫНОК · FULLSTACK / PRODUCT</span>
          </div>
        </section>
        <section className="metrics wrap" id="schedule">
          <div className="metrics-intro">
            <span className="eyebrow">В ТВОЁМ ТЕМПЕ</span>
            <p>
              Системно и без выгорания.
              <br />
              План уже подстроен под жизнь.
            </p>
          </div>
          <div className="metric">
            <strong>
              04<span>ч</span>
            </strong>
            <small>В ДЕНЬ</small>
          </div>
          <div className="metric">
            <strong>
              20<span>ч</span>
            </strong>
            <small>В НЕДЕЛЮ</small>
          </div>
          <div className="metric">
            <strong>12</strong>
            <small>НЕДЕЛЬ</small>
          </div>
          <div className="metric">
            <strong>
              240<span>ч</span>
            </strong>
            <small>ВСЕГО</small>
          </div>
        </section>
        <section className="schedule-section wrap">
          <div className="schedule-head">
            <div>
              <span className="eyebrow">01 / РИТМ</span>
              <h2>
                Учись в удобном
                <br />
                для себя ритме.
              </h2>
            </div>
            <p>
              Не нужно вставать по будильнику в семь утра. Выбери удобное время начала занятий,
              раздели день на два блока и оставь вечера свободными.
            </p>
          </div>
          <div className="week-strip">
            {days.map(([day, label], i) => (
              <div className={`day ${i > 4 ? 'rest' : ''}`} key={day}>
                <span>{day}</span>
                <b>{label}</b>
                {i < 5 ? <i className="day-dot" /> : <Pause size={13} />}
              </div>
            ))}
          </div>
          <div className="job-note">
            <BriefcaseBusiness size={15} />
            <span>
              Ещё <b>30–60 минут в будни</b> — на поиск работы и отклики.
            </span>
          </div>
        </section>
        <section className="skills-section">
          <div className="wrap skills-layout">
            <div className="skills-copy">
              <span className="eyebrow">02 / ФОКУС</span>
              <h2>
                Распредели
                <br />
                внимание с умом.
              </h2>
              <p>
                Рекомендуемая доля учебного времени. Твоя сильная сторона остаётся основой, а бэкенд
                становится главным новым навыком.
              </p>
              <div className="skill-footnote">
                <CircleHelp size={15} /> Это баланс обучения, а не рейтинг спроса на рынке.
              </div>
            </div>
            <div className="skills-chart">
              <div className="stacked-bar">
                {allocations.map(([name, , , pct, color]) => (
                  <i
                    key={name}
                    title={`${name}: ${pct}%`}
                    style={{ width: `${pct}%`, background: color }}
                  />
                ))}
              </div>
              {allocations.map(([name, detail, caption, pct, color]) => (
                <div className="skill-row" key={name}>
                  <span className="skill-swatch" style={{ background: color }} />
                  <div className="skill-row-info">
                    <div>
                      <b>{name}</b>
                      <span>{pct}%</span>
                    </div>
                    <p>{detail}</p>
                    <small>{caption}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="roadmap wrap" id="roadmap">
          <SectionTitle
            eyebrow="03 / ПЛАН НА 12 НЕДЕЛЬ"
            title="Трекер обучения"
            note="Отмечай темы по мере прохождения — прогресс сохранится в этом браузере."
          />
          <div className="tracker-overview">
            <div className="tracker-icon">
              <Target size={19} />
            </div>
            <div className="tracker-copy">
              <b>{completed === 0 ? 'Твой путь начинается здесь' : `${completed} тем пройдено`}</b>
              <span>
                {completed} из {total} тем · {12} недель
              </span>
            </div>
            <div className="tracker-bar">
              <i style={{ width: `${progress}%` }} />
            </div>
            <strong>{progress}%</strong>
            <button className="reset-btn" onClick={clearProgress}>
              Сбросить
            </button>
          </div>
          <div className="week-list">
            {weeks.map((week, index) => {
              const count = week.topics.filter((_, i) => checked[`${index}-${i}`]).length;
              const expanded = open === index;
              return (
                <article className={`week-card ${expanded ? 'is-open' : ''}`} key={week.title}>
                  <button
                    className="week-trigger"
                    onClick={() => setOpen(expanded ? -1 : index)}
                    aria-expanded={expanded}
                  >
                    <span className="week-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="week-name">
                      <b>Неделя {index + 1}</b>
                      <span>{week.title}</span>
                    </span>
                    <span className="week-mini-progress">
                      <i style={{ width: `${(count / week.topics.length) * 100}%` }} />
                    </span>
                    <span className="week-count">
                      {count} <em>/ {week.topics.length}</em>
                    </span>
                    <ChevronDown className="week-chevron" size={17} />
                  </button>
                  {expanded && (
                    <div className="week-content">
                      <div className="topic-list">
                        {week.topics.map((topic, i) => (
                          <label
                            className={`topic ${checked[`${index}-${i}`] ? 'topic-checked' : ''}`}
                            key={topic}
                          >
                            <input
                              type="checkbox"
                              checked={!!checked[`${index}-${i}`]}
                              onChange={() => toggle(`${index}-${i}`)}
                            />
                            <span className="fake-check">
                              <Check size={12} />
                            </span>
                            <span>{topic}</span>
                          </label>
                        ))}
                      </div>
                      <div className="week-outcome">
                        <span className="outcome-icon">
                          <Sparkles size={15} />
                        </span>
                        <span>
                          <small>РЕЗУЛЬТАТ НЕДЕЛИ</small>
                          <b>{week.result}</b>
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <section className="frontend-section" id="frontend">
          <div className="wrap">
            <SectionTitle
              eyebrow="04 / НЕ ЗАБЫВАЙ О СВОЕЙ СИЛЬНОЙ СТОРОНЕ"
              title="Углубление фронтенда"
              note="Понедельник и вторник — твой фронтенд-трек параллельно с основной программой."
            />
            <div className="frontend-grid">
              {frontend.map(([weeksRange, title, desc], i) => (
                <article className="frontend-card" key={title}>
                  <span className="frontend-range">НЕДЕЛИ {weeksRange}</span>
                  <div className="frontend-icon">{['JS', 'TS', '⚛', 'N', '↗'][i]}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <span className="frontend-card-index">0{i + 1}</span>
                </article>
              ))}
            </div>
            <p className="frontend-note">
              <BookOpen size={16} /> Книгу читай в своём темпе. Не обязательно закончить её к
              определённой дате.
            </p>
          </div>
        </section>
        <section className="project-section wrap" id="project">
          <div className="project-copy">
            <span className="eyebrow">05 / ОДИН ПРОЕКТ · ЦЕЛЫЙ ПРОДУКТ</span>
            <h2>
              Не пять профессий.
              <br />
              <span>Один живой продукт.</span>
            </h2>
            <p>
              Сделай небольшой сервис управления проектами и задачами — упрощённый аналог Trello.
              Его можно заменить на любую идею, которая тебе интересна.
            </p>
            <div className="project-tags">
              <span>свой продукт</span>
              <span>можно заменить</span>
              <span>от задачи до релиза</span>
            </div>
          </div>
          <div className="project-visual">
            <div className="project-window">
              <div className="window-top">
                <i />
                <i />
                <i />
                <span>YOUR PRODUCT / ROADMAP</span>
              </div>
              <div className="project-flow">
                <div className="flow-step flow-done">
                  <span>
                    <Check size={13} />
                  </span>
                  <b>Интерфейс</b>
                  <small>React · Next.js</small>
                </div>
                <div className="flow-connector">
                  <i />
                </div>
                <div className="flow-step flow-current">
                  <span>
                    <Terminal size={14} />
                  </span>
                  <b>Приложение</b>
                  <small>NestJS · API</small>
                </div>
                <div className="flow-connector">
                  <i />
                </div>
                <div className="flow-step">
                  <span>
                    <Layers3 size={14} />
                  </span>
                  <b>Данные</b>
                  <small>PostgreSQL</small>
                </div>
                <div className="flow-connector">
                  <i />
                </div>
                <div className="flow-step">
                  <span>
                    <Rocket size={14} />
                  </span>
                  <b>Продакшен</b>
                  <small>Docker · CI/CD</small>
                </div>
              </div>
              <div className="window-bottom">
                <span>
                  <i /> BUILDING IN PUBLIC
                </span>
                <span>
                  12-WEEK BUILD <ArrowUpRight size={13} />
                </span>
              </div>
            </div>
            <div className="project-float">
              <span>240</span>
              <small>
                ЧАСОВ
                <br />
                ПРАКТИКИ
              </small>
            </div>
          </div>
          <div className="project-capabilities">
            <span>Регистрация</span>
            <i />
            <span>Проекты и задачи</span>
            <i />
            <span>Роли</span>
            <i />
            <span>Фильтры</span>
            <i />
            <span>Аналитика</span>
            <i />
            <span>Тесты</span>
            <i />
            <span>Деплой</span>
          </div>
        </section>
        <section className="resources-section" id="resources">
          <div className="wrap">
            <SectionTitle
              eyebrow="06 / УЧИСЬ БЕСПЛАТНО"
              title="Хорошие источники — уже есть."
              note="Пока не нужно покупать дорогие курсы. Учебные материалы доступны бесплатно; AI-инструменты и хостинг могут потребовать оплаты."
            />
            <div className="resources-grid">
              {resources.map(([type, name, url], i) => (
                <a href={url} target="_blank" rel="noreferrer" className="resource" key={name}>
                  <span className="resource-number">{String(i + 1).padStart(2, '0')}</span>
                  <span className="resource-text">
                    <small>{type}</small>
                    <b>{name}</b>
                  </span>
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="career-section wrap">
          <SectionTitle
            eyebrow="07 / ПОИСК РАБОТЫ"
            title="Расширяй горизонт постепенно."
            note="Продолжай откликаться уже сейчас. Каждые две недели пересматривай вакансии и подстраивай фокус под реальные требования и обратную связь с собеседований."
          />
          <div className="career-grid">
            {jobs.map(([num, period, title, desc]) => (
              <article className="career-card" key={num}>
                <span className="career-num">{num}</span>
                <small>{period}</small>
                <h3>{title}</h3>
                <p>{desc}</p>
                <i />
              </article>
            ))}
          </div>
          <div className="market-note">
            <Flame size={16} />
            <span>
              Это ориентир по московскому рынку, не гарантия трудоустройства. Некоторые вакансии
              требуют коммерческого backend-опыта.
            </span>
          </div>
        </section>
        <section className="hiring-section wrap">
          <SectionTitle
            eyebrow="ОРИЕНТИР / ВАКАНСИИ HH.RU"
            title="Навыки, которые встречаются в вакансиях."
            note="Несколько примеров московского рынка, на которых основан этот план."
          />
          <div className="hiring-list">
            {[
              ['Верный Код', 'Fullstack Developer', 'React · Next.js · Node.js · NestJS'],
              ['МСУ-1', 'Product Engineer', 'React · TypeScript · API · PostgreSQL'],
              ['Foxible', 'Fullstack Developer', 'React · Node.js · AI-инструменты'],
              [
                'МИРАКС Рекрутмент',
                'Backend Developer',
                'NestJS · PostgreSQL · Docker · CI/CD · тесты',
              ],
            ].map(([company, role, skills]) => (
              <article className="hiring-row" key={company}>
                <span className="hiring-company">{company}</span>
                <b>{role}</b>
                <span>{skills}</span>
                <ArrowUpRight size={14} />
              </article>
            ))}
          </div>
          <p className="hiring-disclaimer">
            Это выборка вакансий, а не полноценное исследование рынка. Часть позиций требует
            коммерческого backend-опыта, поэтому обучение само по себе не гарантирует соответствие
            всем требованиям.
          </p>
        </section>
        <section className="skip-section">
          <div className="wrap skip-layout">
            <div>
              <span className="eyebrow">08 / МОЖНО ПОЗЖЕ</span>
              <h2>
                Не распыляйся
                <br />
                на всё сразу.
              </h2>
            </div>
            <div className="skip-content">
              <p>Эти темы можно спокойно отложить, пока они не понадобятся.</p>
              <div className="skip-tags">
                {[
                  'Kubernetes и Terraform',
                  'Kafka и микросервисы',
                  'Несколько новых языков сразу',
                  'Machine Learning',
                  'Глубокое администрирование',
                  'Продвинутая статистика',
                ].map((x) => (
                  <span key={x}>
                    <X size={12} />
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="closing wrap">
          <div className="closing-mark">
            <Sparkles size={18} />
          </div>
          <div className="closing-copy">
            <span className="eyebrow">НА ЭТОЙ НЕДЕЛЕ</span>
            <h2>
              Всего две задачи.
              <br />
              <span>Этого достаточно.</span>
            </h2>
            <p>
              Продолжить читать «Выразительный JavaScript» и познакомиться с Node.js. Всё остальное
              будешь осваивать последовательно.
            </p>
          </div>
          <div className="closing-tasks">
            <div>
              <span>01</span>
              <b>«Выразительный JavaScript»</b>
              <BookOpen size={17} />
            </div>
            <div>
              <span>02</span>
              <b>Познакомиться с Node.js</b>
              <Terminal size={17} />
            </div>
            <a href="#roadmap" className="button button-lime">
              Открыть первую неделю <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">
              <Layers3 size={16} />
            </span>
            <span>
              FIELDNOTES<span className="brand-dot">.</span>
            </span>
          </a>
          <span>Персональный план обучения · 12 недель</span>
          <a href="#top">Наверх ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;

---
title: "Soliq Service — Полная спецификация (без контекста)"
author: "ГУП «Налог‑сервис»"
date: "2025‑09‑23"
---

## 1. Архитектурный макро‑обзор

- Клиент: SPA на Angular 19 (standalone, strict), lazy‑routing, адаптивный UI/UX, интерактивные карусели/слайдеры, якорная навигация, реактивные формы.
- Визуальный слой: Nebular 15, Eva Icons, стекловидные панели, контрастный футер, доступность (ARIA, фокус‑кольца), единый стилевой кодекс.
- Админ‑плоскость: унифицированные таблицы, иконко‑кнопки, формы с валидацией и кастомным file‑input (иконка, градиент, превью).
- Карты: Leaflet/OSM по умолчанию (без ключей) с graceful‑fallback на Google Maps; маркеры и fitBounds для мульти‑точек; координаты Мукими 166.
- Бэкенд‑референс: Java 21/Spring Boot 3, DDD/Hexagonal, OpenAPI 3, PostgreSQL + MinIO + Redis, Kafka, Keycloak, наблюдаемость через Micrometer/Prometheus/Grafana.

## 2. Фронтенд (Angular 19)

### 2.1 Парадигмы и стек

- Standalone Components (без NgModule), функциональные роуты и дочерние `children` для вложенных лейаутов (`/open-data/*`, `/admin/*`).
- RxJS для реактивности (интервалы, таймеры автопрокрутки, debouncing, управление состояниями), строгие шаблоны.
- RouterLink/RouterLinkActive с exact‑matching, a11y (aria‑label, role), семантическая разметка.

### 2.2 Ключевые экраны

- Главная: hero, сегменты ФЛ/ИП/ЮЛ, «быстрые действия», витрина сервисов, новостной слайдер (градиент‑оверлей), рекламная карусель (scroll‑snap, адаптивные кнопки), статблок.
- Сервисы: «Помощь налогоплательщикам», «ЭСФ», «Виртуальная касса», «Soliq App» (якоря/плавный скролл), «TaxPay» (реактивная форма, демо‑валидации), «Tax Free» (карта с 5 аэропортами), «Маркшейдерские услуги» (галерея), «Сертификат резидента».
- Открытые данные: левоменю (о компании, руководство, ЦА, регионы, структура, лицензии, награды, вакансии, видео, наборы), lazy‑loading, адаптивные сетки 3/2/1.
- Контакты: карточки (адрес, e‑mail, телефоны, 1198) с иконографикой; карта Leaflet (zoom 17) для Мукими 166.
- Админка: Новости (список/создание/редактирование) и Реклама (список/CRUD, загрузка файлов), единая стилистика кнопок.

### 2.3 Производительность и доступность

- Code splitting по маршрутам, предзагрузка критического CSS, кэш‑политики (ETag/Last‑Modified), HTTP/2, GZIP/Brotli.
- OnPush/IntersectionObserver по месту, ленивая загрузка изображений/иконок.
- A11y: контраст, фокус‑кольца, aria‑атрибуты, клавиатурная навигация.

## 3. Бэкенд (Java 21 / Spring Boot 3)

### 3.1 Принципы

- DDD/Bounded Contexts, Hexagonal (Ports‑and‑Adapters), CQRS‑friendly (по необходимости), idempotency‑keys для безопасных повторов.
- OpenAPI 3 — контракт‑первый подход; генерация клиентских SDK/типов, единая схема валидации.
- Безопасность: Keycloak (OIDC/OAuth2), RBAC/ABAC, политики на gateway и в сервисах.

### 3.2 Доменные контуры

| Контур | Назначение | Данные | Интеграции |
|---|---|---|---|
| content‑service | Новости, баннеры, медиа | PostgreSQL, MinIO | Kafka (publish events) |
| reference‑service | Справочники | PostgreSQL, Redis | — |
| gateway/edge | TLS, CORS, rate‑limit, routing | — | Keycloak, Prometheus |
| iam | Идентичность/доступ | Keycloak | gateway, сервисы |

### 3.3 Контракты API (фрагменты)

- `GET /api/news?page&size&sort`
- `POST /api/news` (multipart: JSON + image, `Idempotency-Key`)
- `PUT/DELETE /api/news/{id}`
- `GET/POST /api/ads` (MinIO + подписанные URL)

### 3.4 Данные и интеграции

- PostgreSQL (OLTP), миграции Flyway; MapStruct для DTO‑маппинга; JPA‑репозитории.
- MinIO (S3 API), ограничение типов/размеров, time‑bounded signed URLs.
- Redis (кэш/сессии), TTL/инвалидация; Kafka (event backbone, outbox‑паттерн).

## 4. Пользовательские подсистемы (FE)

- Карточно‑секционные экраны со стилистикой «glassy + gradient», анимации наведения, унифицированные ховеры.
- Новости: лента + избранные (слайдер), шапка таблиц sticky, иконко‑действия.
- Реклама: таблица № п/п, наименование, дата, действия; сид‑данные (демо) для UX.
- Открытые данные: активные состояния левого меню (inset‑бар), вложенный `<router-outlet>`.
- Контакты: анимации иконок, карта с корректными координатами.

## 5. Нефункциональные требования

- Производительность: p95 < 200 мс (чтение), < 400 мс (запись) при 1k RPS edge; CDN для тяжёлых медиа.
- Доступность: 99.9% (квартал), blue‑green/canary, HPA; graceful degradation.
- Безопасность: TLS 1.2+, CSP/SRI, OWASP Top‑10/ASVS L2, строгая валидация upload.

## 6. CI/CD и эксплуатация

- CI: линт/тесты (Angular/Jest, Spring/JUnit), SCA, security checks, сборки артефактов.
- CD: Docker/OCI, Helm, Kubernetes/Openshift; ConfigMaps/Secrets; миграции Flyway; sidecar для логов.
- Observability: Prometheus/Grafana (метрики), Loki/ELK (логи), Tempo/Jaeger (трейсы), алертинг по SLO.

## 7. Паттерны и термины

- DDD, Hexagonal, CQRS (избирательно), Idempotency‑Key, Eventual Consistency (outbox + Kafka), Backpressure, 12‑Factor.

## 8. Мини‑примеры контрактов

```http
GET /api/news?page=0&size=20&sort=publishDate,desc
Accept: application/json

200 OK
Content-Type: application/json
{ "content": [ { "id": 1, "title": "..." } ], "pageable": {"pageNumber":0}, "totalElements": 123 }
```

```http
POST /api/news
Content-Type: multipart/form-data; boundary=...
Idempotency-Key: 3cdb9b4e-...

--payload
{ "title": "...", "content": "..." }
--image
(binary)
```

---

© ГУП «Налог‑сервис». Полная спецификация (без раздела контекста) для контрактной/тендерной документации.



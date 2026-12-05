# eShop Admin

Административное веб-приложение для управления каталогом интернет-магазина eShop.

## Функциональность

- Просмотр и добавление брендов.
- Просмотр и добавление типов товаров.
- Просмотр и добавление товаров.
- Валидация вводимых данных.
- Постраничное отображение списка товаров.
- Взаимодействие с серверной частью eShop через API Gateway.

## Используемые технологии

- Angular 21
- TypeScript
- HTML, CSS
- Angular Reactive Forms
- Angular HttpClient
- REST API
- eShop, ASP.NET Core
- Aspire, Docker
- PostgreSQL

## Запуск приложения

### 1. Запуск eShop

Перейти в корневую папку проекта eShop и выполнить:

```bash
aspire run
```

Дождаться запуска всех необходимых ресурсов в Aspire Dashboard.

### 2. Установка зависимостей

Перейти в папку eshop-admin и выполнить:

```bash
npm ci
```

### 3. Настройка подключения к API

В Aspire Dashboard найти ресурс mobile-bff и скопировать его HTTP-адрес.

В файле proxy.conf.json указать соответствующий адрес в параметре target:

```json
{
  "/api/**": {
    "target": "http://localhost:59495",
    "secure": false,
    "changeOrigin": true
  }
}
```

Порт mobile-bff может отличаться при разных запусках eShop.

При необходимости также изменить адрес интернет-магазина в файле src/app/app.html.

### 4. Запуск Angular-приложения

```bash
ng serve --proxy-config proxy.conf.json
```

Административное приложение будет доступно по адресу:

http://localhost:4200

## Сборка приложения

```bash
ng build
```

Результат сборки сохраняется в папке dist/eshop-admin.

## Взаимодействие с серверной частью

Приложение использует API Gateway (mobile-bff) для отправки запросов к микросервису Catalog.API.

Используется версия API 1.0.

| Метод | URL | Назначение |
|---|---|---|
| GET | /api/catalog/catalogbrands | Получение брендов |
| POST | /api/catalog/catalogbrands | Добавление бренда |
| GET | /api/catalog/catalogtypes | Получение типов товаров |
| POST | /api/catalog/catalogtypes | Добавление типа товара |
| GET | /api/catalog/items | Получение товаров |
| POST | /api/catalog/items | Добавление товара |

К запросам добавляется параметр api-version=1.0.

Для добавления брендов и типов товаров необходима расширенная серверная часть eShop, реализующая соответствующие POST-методы.
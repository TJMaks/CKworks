Запуск программы:

  node --version
  v24.21.0

  npm install
  npx tsc --project tsconfig.json --noEmit
  npx tsc --project tsconfig.json
  node index.js

Две tsc должны пройти без сообщений.

Заказы:

  Набор стикеров, 250, 4, pickup, false
  Футболка, 1200, 2, courier, true

Вывод:

  Набор стикеров | подытог: 1000 | доставка: 0 | срочность: 0 | итого: 1000
  Футболка | подытог: 2400 | доставка: 300 | срочность: 500 | итого: 3200

Функции:

  @brief считает подытог, доставку, срочность, итог
  @param order заказ
  @returns объект из четырёх чисел
calculateOrder(order: Order)

  @brief печатает расчёт заказа
  @param order заказ
  @returns ничего
printOrder(order: Order): void

Тип DeliveryMethod это "pickup" | "courier", сам заказ описан интерфейсом Order.

Ограничения: без React, NestJS, классов, чтения и записи файлов, stdin, async, тестовых фреймворков, npm scripts, .env, pull request, округления тоже нет.

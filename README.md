# DevOps КТ3

Для запуска нужен Node.js 20. Установка зависимостей — `npm ci`.
Проверки — `npm run lint` и `npm test`. Команда `npm start` запускает сервер.

| Запрос | Ответ |
| --- | --- |
| GET / | KT3 App |
| GET /health | {"status":"ok"} |

Для сборки контейнера выполните `docker build -t kt3-app .`, затем
`docker run --rm -p 3000:3000 kt3-app`.

При push и pull request в main и develop запускаются ESLint и Jest.
В GitHub Actions дополнительно проверяется подключение к PostgreSQL.
После успешных проверок при push в main образ публикуется в ghcr.io/mntsssss/devops-kt3 с тегами latest и SHA коммита.

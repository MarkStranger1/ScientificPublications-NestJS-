// Injectable — позволяет использовать этот middleware через DI (например, в AppModule).
// NestMiddleware — интерфейс, который должен реализовать любой middleware в NestJS.
import { Injectable, NestMiddleware } from '@nestjs/common';

// Request, Response, NextFunction — стандартные типы из Express.
// NestJS под капотом использует Express, поэтому middleware пишутся как в Express.
import { Request, Response, NextFunction } from 'express';

/*
  LoggerMiddleware — это промежуточное ПО (middleware), которое
  выполняется ДО контроллеров.

  Оно применяется глобально (кроме /health) и логирует:
  — метод HTTP запроса (GET, POST…)
  — URL запроса
  — текущее время

  Т.е. при любом запросе в консоли появится: [GET] /publications — 2025-12-04T12:00:00.000Z
*/
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  
  /*
    Метод use(req, res, next) вызывается для каждого входящего запроса.
    
    req  — объект запроса
    res  — объект ответа
    next — функция, вызывающая следующий middleware или контроллер
  */
  use(req: Request, res: Response, next: NextFunction) {
    // Получаем текущее время в формате ISO
    const timestamp = new Date().toISOString();

    // Логируем метод, URL и время
    console.log(`[${req.method}] ${req.originalUrl} — ${timestamp}`);

    // Обязательно вызываем next(), чтобы запрос не "завис"
    next();
  }
}

// ExceptionFilter — базовый интерфейс для всех фильтров ловли исключений.
// Catch — декоратор, указывающий, какие типы ошибок перехватывать.
// ArgumentsHost — объект с контекстом выполнения (HTTP, RPC, WS).
// HttpException — стандартная ошибка NestJS (например, NotFoundException).
// HttpStatus — набор HTTP-кодов статуса (200, 404, 500 и т.д.)
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

// Типы Request и Response берём из Express.
// Благодаря этому работаем с настоящими объектами req и res.
import { Request, Response } from 'express';

/*
  @Catch()
  Без указания класса ошибки фильтр будет ловить абсолютно все исключения (и системные, и HttpException).
  Это удобно, потому что позволяет централизованно обрабатывать любые неожиданности в приложении.
*/
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  
  /*
    Метод catch вызывается автоматически, когда в приложении возникает ошибка.
    exception — сама ошибка
    host — объект с контекстом (здесь мы работаем в режиме HTTP)
  */
  catch(exception: unknown, host: ArgumentsHost) {
    // Переключаем контекст на HTTP, чтобы получить request и response.
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Время возникновения ошибки
    const timestamp = new Date().toISOString();

    // Если ошибка является HttpException (например throw new NotFoundException('...')), то мы можем извлечь статус и сообщение.
    if (exception instanceof HttpException) {
      const status = exception.getStatus();   // HTTP-код (404, 403, 400...)
      const message = exception.message;      // Сообщение ошибки

      // Логируем ошибку в консоль — удобно для отладки.
      console.error('HTTP Error:', {
        status,
        message,
        timestamp,
        path: request.url,
      });

      // Возвращаем унифицированный JSON-ответ, как требует задание.
      return response.status(status).json({
        statusCode: status,
        message,
        timestamp,
      });
    }

    /*
      Если ошибка неизвестная, не HttpException:

      Например:
      - ошибка в коде (TypeError)
      - ошибка базы данных
      - ошибка в логике
      - неожиданное исключение из сторонних библиотек

      Такие ошибки будут обрабатываться здесь.
    */
    console.error('Unexpected Error:', {
      exception,
      timestamp,
      path: request.url,
    });

    // Возвращаем стандартный ответ для необработанных ошибок.
    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: 500,
      message: 'Internal server error',
      timestamp,
    });
  }
}

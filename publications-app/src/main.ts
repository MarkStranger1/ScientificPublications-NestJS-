// NestFactory — фабрика для создания экземпляра Nest-приложения
import { NestFactory } from '@nestjs/core';

// Корневой модуль приложения
import { AppModule } from './app.module';

// Пайпы, фильтры, интерсепторы — глобальные middleware-like механизмы NestJS
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './core/http-exception.filter';
import { LoggingInterceptor } from './core/logging.interceptor';
import { TransformInterceptor } from './core/transform.interceptor';

/*
  bootstrap() — главная функция, которая запускает приложение NestJS.
  Она вызывается один раз и создает HTTP сервер.
*/
async function bootstrap() {
  // Создаём приложение на основе корневого модуля AppModule
  const app = await NestFactory.create(AppModule);

  /*
    Включаем глобальную валидацию для всех DTO.

    ValidationPipe:
    - проверяет тело запроса по декораторам class-validator
    - отбрасывает неизвестные поля (whitelist: true)
    - автоматически преобразует типы (transform: true), например, строку "123" к числу 123
  */
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  /*
    Регистрируем глобальный фильтр ошибок.

    HttpExceptionFilter:
    - перехватывает HttpException (NotFoundException, BadRequestException и т.д.)
    - обрабатывает любые неожиданные ошибки
    - возвращает унифицированный JSON-ответ
  */
  app.useGlobalFilters(new HttpExceptionFilter());

  /*
    Регистрация глобальных интерсепторов.
    
    LoggingInterceptor — логирует длительность обработки запроса.
    TransformInterceptor — форматирует успешные ответы:
      {
        data: ...,
        meta: { success: true, timestamp: ... }
      }
  */
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new TransformInterceptor(),
  );

  /*
    Запускаем HTTP-сервер.

    process.env.PORT ?? 3000 означает:
    — если PORT указан в окружении, использовать его
    — иначе использовать 3000
  */
  await app.listen(process.env.PORT ?? 3000);
}

// Запускаем приложение
bootstrap();

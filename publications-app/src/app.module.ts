// Импортируем декоратор Module — основной строительный блок NestJS
import { Module } from '@nestjs/common';

// Корневой контроллер и сервис приложения
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Импортируем функциональные модули приложения
import { PublicationsModule } from './publications/publications.module';
import { AuthModule } from './auth/auth.module';
import { CoreModule } from './core/core.module';

// Импорт инструментов для подключения middleware
import { MiddlewareConsumer, NestModule } from '@nestjs/common';

// Наш кастомный middleware для логирования запросов
import { LoggerMiddleware } from './core/logger.middleware';

/*
  AppModule — главный (root) модуль приложения.

  Здесь мы подключаем:
  - PublicationsModule — функционал публикаций
  - AuthModule — авторизация, гварды
  - CoreModule — глобальные интерсепторы, фильтры и middleware

  NestJS начнёт работу именно с AppModule.
*/
@Module({
  // imports — модули, от которых зависит приложение
  imports: [PublicationsModule, AuthModule, CoreModule],

  // controllers — список контроллеров, которые обслуживает модуль
  controllers: [AppController],

  // providers — сервисы, доступные в модуле
  providers: [AppService],
})
export class AppModule implements NestModule {
  /*
    Реализация интерфейса NestModule позволяет подключать middleware.
    Метод configure() вызывается автоматически при запуске приложения.
  */
  configure(consumer: MiddlewareConsumer) {
    consumer
      // Указываем, какое middleware применяем
      .apply(LoggerMiddleware)

      /*
        Исключаем маршрут /health из обработки middleware.
        Это типичная практика:
        — health-check вызывается часто (мониторингом)
        — он должен быть максимально лёгким
      */
      .exclude('/health')

      /*       
        Указываем, что middleware применяется для всех маршрутов:
        — GET
        — POST
        — PUT
        — DELETE
        — любые пути
      */
      .forRoutes('*');
  }
}

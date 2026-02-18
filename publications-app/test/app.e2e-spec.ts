// Импортируем средства тестирования из NestJS.
// Test — фабрика для сборки тестового модуля
// TestingModule — представляет собой модуль, созданный в тестовой среде
import { Test, TestingModule } from '@nestjs/testing';

// INestApplication — интерфейс реального Nest-приложения для e2e тестов
import { INestApplication } from '@nestjs/common';

// Импортируем supertest — библиотеку для отправки HTTP-запросов к тестовому серверу
import request from 'supertest';

// Тип App нужен для корректной типизации переменной app
import { App } from 'supertest/types';

// Импортируем корневой модуль приложения
import { AppModule } from './../src/app.module';

/*
  Этот тестовый блок — E2E тесты приложения.
  В отличие от юнит-тестов, e2e поднимают НАСТОЯЩИЙ HTTP-сервер на основе NestJS, и выполняют реальные запросы к нему.
*/
describe('AppController (e2e)', () => {
  // Переменная, в которой будет храниться экземпляр приложения
  let app: INestApplication<App>;

  /*
    beforeEach — выполняется перед каждым тестом.
    Здесь создаётся полноценное приложение NestJS.
  */
  beforeEach(async () => {
    // Создаём тестовый модуль с подключением AppModule
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule], // подключаем приложение полностью
    }).compile();

    // Создаём реальное приложение Nest внутри тестовой среды
    app = moduleFixture.createNestApplication();

    // Инициализируем приложение (подключаются middleware, pipes, фильтры)
    await app.init();
  });

  /*
    Тест проверяет:
    - что GET-запрос на корневой маршрут "/" возвращает:
      1) статус 200
      2) тело ответа "Hello World!"

    Это тестирует связку:
    AppController -> AppService.
  */
  it('/ (GET)', () => {
    return request(app.getHttpServer()) // создаём HTTP-клиент supertest
      .get('/')                         // выполняем запрос GET /
      .expect(200)                      // ожидаем статус 200
      .expect('Hello World!');          // ожидаем строку ответа
  });
});

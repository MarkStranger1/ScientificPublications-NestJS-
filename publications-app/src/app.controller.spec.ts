// Импортируем инструменты NestJS для тестирования.
// Test — фабрика для создания тестового модуля
// TestingModule — тип тестового модуля
import { Test, TestingModule } from '@nestjs/testing';

// Импорт контроллера и сервиса, которые будем тестировать
import { AppController } from './app.controller';
import { AppService } from './app.service';

/*
  Блок тестов для AppController.
  describe() — это Jest-функция для группировки тестов.
*/
describe('AppController', () => {
  let appController: AppController;

  /*
    beforeEach — запускается перед каждым тестом.
    Здесь создаётся изолированный тестовый модуль NestJS, который имитирует реальный модуль приложения.
  */
  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      // Регистрируем контроллер
      controllers: [AppController],
      // Регистрируем сервисы, которые нужны контроллеру
      providers: [AppService],
    }).compile();

    // Получаем экземпляр контроллера из DI-контейнера
    appController = app.get<AppController>(AppController);
  });

  // Внутренний describe — группа тестов для метода getHello().

  describe('root', () => {
    /*
      it() — конкретный тест.

      Проверяем, что метод getHello() возвращает строку "Hello World!".
      Это соответствует базовой реализации в AppService.
    */
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });
});

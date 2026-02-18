// Импортируем инструменты тестирования из NestJS:
// Test — фабрика модулей для тестирования
// TestingModule — тип тестового модуля
import { Test, TestingModule } from '@nestjs/testing';

// Импортируем контроллер, который собираемся тестировать
import { PublicationsController } from './publications.controller';


// describe — блок тестов (из Jest).
// Здесь мы группируем тесты, относящиеся к PublicationsController.
describe('PublicationsController', () => {
  let controller: PublicationsController;

  /*
    beforeEach() выполняется перед каждым тестом.
    Здесь создаётся отдельный тестовый модуль.
  */
  beforeEach(async () => {
    /*
      Создаём тестовый модуль NestJS.
      controllers: [PublicationsController] указываем, что модуль должен "поднять" только контроллер (без сервисов — они пока не нужны).
      Такие модули имитируют реальную NestJS-структуру, но используются только для тестирования.
    */
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PublicationsController],
    }).compile();

    // Получаем экземпляр контроллера из тестового модуля
    controller = module.get<PublicationsController>(PublicationsController);
  });

  /*
    it(...) — сам тест.
    Этот тест просто проверяет, что контроллер успешно создался и существует в DI-контейнере NestJS.
  */
  it('should be defined', () => {
    expect(controller).toBeDefined(); // контроллер должен быть не undefined
  });
});

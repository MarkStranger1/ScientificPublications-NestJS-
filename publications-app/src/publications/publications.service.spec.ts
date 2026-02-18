// Импортируем инструменты тестирования из NestJS
// Test — фабрика для создания тестовых модулей
// TestingModule — тип тестового модуля
import { Test, TestingModule } from '@nestjs/testing';

// Импортируем сервис, который будем тестировать
import { PublicationsService } from './publications.service';

// Блок тестов для PublicationsService
describe('PublicationsService', () => {
  let service: PublicationsService;

  /*
    beforeEach — выполняется перед каждым тестом.
    Здесь создаётся тестовый модуль, в котором мы регистрируем PublicationsService как provider.
    Это делает тестовую среду максимально похожей на реальный NestJS-контейнер DI.
  */
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PublicationsService], // регистрируем сервис
    }).compile();

    // Получаем экземпляр сервиса из DI-контейнера
    service = module.get<PublicationsService>(PublicationsService);
  });

  // Простейший тест — проверяем, что сервис вообще создался, и что NestJS корректно поднял его внутри тестового модуля.
  it('should be defined', () => {
    expect(service).toBeDefined(); // сервис должен существовать
  });
});

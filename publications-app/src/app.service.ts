// Injectable — делает сервис доступным для системы Dependency Injection (DI)
// Это значит, что NestJS сможет автоматически создавать экземпляр этого класса
// и передавать его в контроллеры или другие сервисы.
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  /*
    Простой метод getHello(), который возвращает строку.

    Этот метод вызывается из AppController.
    Вся логика контроллера:
      return this.appService.getHello();

    Это хороший пример того, как NestJS разделяет ответственность:
    — контроллер обрабатывает маршрут
    — сервис содержит бизнес-логику (в данном случае — просто строку)
  */
  getHello(): string {
    return 'Hello World!';
  }
}

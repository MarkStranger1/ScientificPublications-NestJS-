// Импорт декораторов и инструментов из NestJS.
// @Controller — делает класс контроллером
// @Get — обрабатывает GET-запросы
import { Controller, Get } from '@nestjs/common';

// Импортируем AppService — сервис, который содержит бизнес-логику
import { AppService } from './app.service';

// Пустой путь означает, что маршруты внутри этого контроллера будут базироваться на корневом URL: "/".
@Controller()
export class AppController {
  /*
    Через конструктор с модификатором private readonly NestJS автоматически внедряет экземпляр AppService.
    Это Dependency Injection (DI).
  */
  constructor(private readonly appService: AppService) {}

  /*
    @Get - этот декоратор обрабатывает GET-запросы по адресу "/".
    То есть:
      GET http://localhost:3000/
  */
  @Get()
  getHello(): string {
    // Контроллер НЕ должен содержать бизнес-логику.
    // Он просто вызывает метод сервиса.
    return this.appService.getHello();
  }
}

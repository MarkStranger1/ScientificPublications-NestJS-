// Импортируем декоратор Module — основной строительный блок NestJS.
// Через @Module мы объединяем контроллеры, сервисы и другие провайдеры.
import { Module } from '@nestjs/common';

// Контроллер, который обрабатывает HTTP-запросы по маршрутам /publications
import { PublicationsController } from './publications.controller';

// Сервис, содержащий бизнес-логику работы с публикациями
import { PublicationsService } from './publications.service';

/*
  PublicationsModule — это модуль, отвечающий за функционал публикаций.

  Он связывает:
  - PublicationsController (получает запросы)
  - PublicationsService (обрабатывает бизнес-логику)

  NestJS сам создаёт экземпляры сервисов/контроллеров, поддерживает зависимости и связывает их.
*/
@Module({
  // controllers — список контроллеров, работающих в рамках этого модуля
  controllers: [PublicationsController],

  // providers — список сервисов и других провайдеров, доступных в модуле
  providers: [PublicationsService],
})
export class PublicationsModule {}

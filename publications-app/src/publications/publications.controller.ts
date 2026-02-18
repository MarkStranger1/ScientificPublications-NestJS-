import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';

// Импортируем PublicationsService — контроллер общается только с сервисом
import { PublicationsService } from './publications.service';

// DTO для создания публикации
import { CreatePublicationDto } from './dto/create-publication.dto';

// DTO для обновления публикации
import { UpdatePublicationDto } from './dto/update-publication.dto';

// Guard, проверяющий наличие токена и записывающий user в req
import { AuthGuard } from '../auth/auth.guard';

// Guard, проверяющий роль пользователя
import { RolesGuard } from '../auth/roles.guard';

// Декоратор для указания ролей, которым разрешён доступ
import { Roles } from '../auth/roles.decorator';

// Тип Request из Express — нужен, чтобы TypeScript знал про req.user
import type { Request } from 'express';
import { Req } from '@nestjs/common';

// Все маршруты внутри контроллера будут начинаться с /publications
@Controller('publications')
export class PublicationsController {

  // Через DI получаем PublicationsService, который содержит всю бизнес-логику работы с публикациями.
  constructor(private readonly publicationsService: PublicationsService) {}

  /*
    GET /publications?author=...

    @Query('author') — читаем query-параметр запроса.
    Если параметр не передан? undefined — сервис вернёт все публикации.
  */
  @Get()
  getAll(@Query('author') author?: string) {
    return this.publicationsService.getAll(author);
  }

  /*
    GET /publications/:id
    
    @Param('id') — извлекаем значение параметра пути.
  */
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.publicationsService.getById(id);
  }

  /*
    POST /publications

    Создание публикации.

    @UseGuards(AuthGuard, RolesGuard)
    - AuthGuard проверяет токен и добавляет req.user
    - RolesGuard проверяет роли (через декоратор @Roles)

    @Roles('editor')
    Только редактор может создавать публикации.
  */
  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('editor')
  create(@Body() dto: CreatePublicationDto, @Req() req: Request) {
    /*
      req.user создаётся в AuthGuard:

      req.user = {
        userId: 1,
        roles: ['editor']
      }

      Второй аргумент — ID пользователя, который создаёт публикацию.
    */
    return this.publicationsService.create(dto, req.user.userId);
  }

  /*
    PUT /publications/:id

    Обновление публикации.

    Доступ имеют:
    - admin
    - editor
  */
  @Put(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin', 'editor')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePublicationDto,
    @Req() req: Request,
  ) {
    // Проверяем, является ли пользователь администратором
    const isAdmin = req.user.roles.includes('admin');

    /*
      Передаём:
      - id публикации
      - dto (данные)
      - userId — кто делает обновление
      - isAdmin — можно ли игнорировать автора
    */
    return this.publicationsService.update(id, dto, req.user.userId, isAdmin);
  }

  /*
    DELETE /publications/:id

    Доступ только для admin
  */
  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  delete(@Param('id') id: string) {
    return this.publicationsService.delete(id);
  }
}

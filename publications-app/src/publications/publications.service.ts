// Injectable — делает сервис доступным для DI (инъекции зависимостей)
// NotFoundException — выбрасывается, если публикация не найдена
// ForbiddenException — выбрасывается, если пользователь не имеет права выполнять действие
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

// DTO для создания публикации
import { CreatePublicationDto } from './dto/create-publication.dto';

// DTO для обновления публикации
import { UpdatePublicationDto } from './dto/update-publication.dto';

/*
  Интерфейс Publication — определяет, какие поля есть у публикации.
  userId — ID пользователя, который создал публикацию. Это нужно для проверки прав при обновлении.
*/
export interface Publication {
  id: string;
  title: string;
  author: string;
  year?: number;
  userId?: string; // автор (владелец) публикации
}

@Injectable()
export class PublicationsService {
  /*
    Хранилище публикаций.

    Это простой массив в памяти.
    Каждый перезапуск сервера будет очищать данные (имитация базы данных).
  */
  private publications: Publication[] = [];

  /*
    Возвращает все публикации.
    Если указать author=..., то будут возвращены только публикации конкретного автора.
  */
  getAll(author?: string): Publication[] {
    if (author) {
      // Фильтруем только публикации с совпадающим автором
      return this.publications.filter((p) => p.author === author);
    }
    // Если автор не указан, возвращаем весь список
    return this.publications;
  }

  /*
    Возвращает публикацию по ID.
    Если публикация не найдена — выбрасываем NotFoundException, который потом перехватит HttpExceptionFilter.
  */
  getById(id: string): Publication {
    const pub = this.publications.find((p) => p.id === id);
    if (!pub) throw new NotFoundException('Публикация не найдена');
    return pub;
  }

  /*
    Создает новую публикацию.
    dto — данные от пользователя
    userId — ID пользователя, который создает публикацию (берётся из токена)
  */
  create(dto: CreatePublicationDto, userId?: string): Publication {
    const newPub: Publication = {
      id: Date.now().toString(), // Генерируем уникальный ID по времени
      ...dto,                    // Копируем поля из DTO
      userId,                    // Запоминаем, кто создал
    };

    this.publications.push(newPub);
    return newPub;
  }

  /*
    id — какую публикацию обновлять
    dto — данные для обновления
    userId — какой пользователь делает запрос
    isAdmin — является ли пользователь админом (указываем в контроллере)

    Важно: редактор может обновлять ТОЛЬКО свои публикации, а админ может обновлять любые.
  */
  update(
    id: string,
    dto: UpdatePublicationDto,
    userId?: string,
    isAdmin = false,
  ): Publication {
    // Сначала получаем публикацию, если её нет — будет ошибка 404
    const pub = this.getById(id);

    /*
      Проверяем права.
      Если НЕ админ и пользователь не владелец — запрещаем действие.
    */
    if (!isAdmin && pub.userId !== userId) {
      throw new ForbiddenException('Можно обновлять только свои публикации');
    }

    // Обновляем публикацию — Object.assign копирует данные поверх существующих
    Object.assign(pub, dto);
    return pub;
  }

  /*
    Удаляет публикацию по ID.
    Если публикации нет — ошибка 404.
    Удаление происходит через splice по индексу.
  */
  delete(id: string): void {
    // Находим индекс нужной публикации
    const index = this.publications.findIndex((p) => p.id === id);

    // Если не нашли — выбрасываем ошибку
    if (index === -1) throw new NotFoundException('Публикация не найдена');

    // Удаляем публикацию из массива
    this.publications.splice(index, 1);
  }
}

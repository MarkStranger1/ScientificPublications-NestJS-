import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';

// Reflector — специальный класс NestJS, который позволяет читать метаданные, установленные декораторами (например, @Roles).
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  // Через конструктор получаем Reflector: он нужен, чтобы вытащить список ролей, указанных в декораторе @Roles().
  constructor(private reflector: Reflector) {}

  // canActivate — метод, который решает, есть ли у пользователя доступ. Должен вернуть true (доступ разрешён) или false (доступ запрещён).
  canActivate(context: ExecutionContext): boolean {
    /*
      Получаем список ролей, которые указаны в декораторе @Roles().
      Например:

        @Roles('admin', 'editor')

      Тогда required будет: ['admin', 'editor'].

      context.getHandler() — это текущий метод контроллера.
    */
    const required = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );

    // Если у метода нет декоратора @Roles(), значит доступ открыт.
    if (!required) return true;

    // Получаем объект запроса
    const req = context.switchToHttp().getRequest();

    // req.user был добавлен в AuthGuard после успешной проверки токена.
    const user = req.user;

    // Если пользователь не найден или в нём нет ролей — запрещаем доступ.
    if (!user || !user.roles) return false;

    /*
      Проверяем: есть ли среди ролей пользователя хоть одна роль, которая совпадает с требуемыми.
      Метод .some() вернёт true, если совпадение найдено.
    */
    const ok = required.some((role) => user.roles.includes(role));

    // Если совпадающих ролей нет — бросаем исключение 403 Forbidden.
    if (!ok) {
      throw new ForbiddenException('Недостаточно прав');
    }

    // Иначе доступ разрешён
    return true;
  }
}

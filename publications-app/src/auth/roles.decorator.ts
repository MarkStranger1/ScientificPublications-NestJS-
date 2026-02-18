// Импортируем SetMetadata — это специальная функция NestJS, которая позволяет привязать метаданные к методам контроллера.
// Эти метаданные позже можно прочитать через Reflector (в RolesGuard).
import { SetMetadata } from '@nestjs/common';

/*
  Декоратор @Roles(...roles)

  Он используется в контроллерах вот так:

      @Roles('admin')
      @Roles('editor', 'manager')

  Что делает этот декоратор?

  — Записывает в метаданные метода список ролей, которым разрешён доступ.
  — Эти метаданные будут использоваться RolesGuard'ом для проверки прав.

  Технически:
  SetMetadata('roles', roles)
  создаёт метаданные с ключом "roles" и значением массива ролей.
*/
export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

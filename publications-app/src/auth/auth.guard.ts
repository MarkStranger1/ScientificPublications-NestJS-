// CanActivate — интерфейс для создания Guard'ов (охранников)
// ExecutionContext — объект с информацией о текущем запросе
// Injectable — декоратор, позволяющий использовать класс как сервис (через DI)
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

// https://www.base64encode.org/ru/ - Сайт который помогает кодировать/декодировать строки в base64.

/*
  AuthGuard — это "охранник", который проверяет запрос перед тем,
  как он попадёт в контроллер.

  Он используется для:
  — проверки наличия токена
  — раскодирования токена
  — прикрепления информации о пользователе к req.user
*/
@Injectable()
export class AuthGuard implements CanActivate {
  
  // Основной метод guard'а — canActivate()
  // Возвращает true → доступ разрешён
  // Возвращает false → доступ запрещён
  canActivate(context: ExecutionContext): boolean {
    // Получаем объект req (Express Request)
    const req = context.switchToHttp().getRequest();

    // Достаём заголовок Authorization
    // Он должен быть вида: "Bearer <token>"
    const authHeader = req.headers['authorization'];

    // Если заголовка нет или он не начинается с "Bearer ", блокируем запрос
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return false;
    }

    // Вырезаем сам токен (всё, что идёт после "Bearer ")
    const token = authHeader.replace('Bearer ', '').trim();

    try {
      /*
        По заданию токен — это просто base64 строка, в которой хранится JSON.
        Например:

        {
          "userId": "u1",
          "roles": ["editor"]
        }

        Здесь мы:
        1) Декодируем base64 → обычная строка
        2) Парсим строку → JSON объект
      */
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
      
      // Добавляем в req.user данные пользователя. Теперь в контроллере мы сможем использовать req.user.userId и req.user.roles
      req.user = decoded; // ожидается структура: { userId, roles }

      // Возвращаем true — доступ разрешён
      return true;
    } catch (e) {
      // Если токен не смогли декодировать или JSON неправильный — запрещаем доступ
      return false;
    }
  }
}

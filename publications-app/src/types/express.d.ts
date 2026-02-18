// Импортируем тип UserPayload.
// Это тип данных, который хранится в req.user.
// Он описывает структуру объекта пользователя, которую мы кладём в AuthGuard.
import type { UserPayload } from './user-payload';

/*
  Этот файл расширяет стандартный интерфейс Request из Express.

  В AuthGuard мы делаем:

      req.user = decoded;

  Но по умолчанию TypeScript НЕ знает, что у объекта Request есть поле user.
  Поэтому он ругается: Property 'user' does not exist on type 'Request'.

  Чтобы исправить это, мы объявляем дополнительное поле в глобальной области.

  Теперь:
  — TypeScript знает про req.user
  — Подсветка работает
  — Ошибки типов исчезают
*/
declare global {
  namespace Express {
    export interface Request {
      // user теперь может присутствовать в любом Express Request
      user?: UserPayload;
    }
  }
}

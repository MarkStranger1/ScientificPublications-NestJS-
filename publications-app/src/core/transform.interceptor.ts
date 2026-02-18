import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';

// Observable — поток, который возвращает контроллер
import { Observable } from 'rxjs';

// map — оператор RxJS, который позволяет преобразовать данные, возвращаемые контроллером, перед отправкой клиенту.
import { map } from 'rxjs/operators';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  /*
    intercept() — вызывается для каждого успешного запроса.
    
    context — информация о запросе
    next — ссылка на следующий обработчик (контроллер)
    
    Этот интерсептор НЕ вызывается при ошибках — ими занимается ExceptionFilter.
  */
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    /*
      next.handle() — это выполнение контроллера.
      .pipe(map(...)) — перехватывает успешный результат (то, что вернул контроллер), и изменяет формат ответа.
    */
    return next.handle().pipe(
      map((data) => ({
        // Возвращаемые контроллером данные упаковываем в ключ "data"
        data,

        // Добавляем служебную информацию
        meta: {
          timestamp: new Date().toISOString(), // текущее время
          success: true,                       // флаг успеха
        },
      })),
    );
  }
}

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';

// Observable — поток данных (RxJS), через который проходят ответы контроллера.
import { Observable } from 'rxjs';

// tap — оператор RxJS, который позволяет выполнять побочный эффект (например, логирование), не изменяя данные.
import { tap } from 'rxjs/operators';

/*
  LoggingInterceptor — перехватчик запросов, который измеряет время выполнения каждого обработчика (контроллера) и выводит информацию в консоль.
  Интерсепторы работают ПОСЛЕ middleware и ДО контроллеров.
*/
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  
  /*
    intercept — основной метод интерсептора.
    
    context — объект контекста выполнения (информация о запросе)
    next — ссылка на следующий обработчик (обычно — контроллер)

    Interceptor должен вернуть Observable<any>, потому что он работает с потоком ответа.
  */
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Получаем Express Request из контекста выполнении
    const req = context.switchToHttp().getRequest();
    const method = req.method; // GET, POST, PUT, DELETE
    const url = req.url;       // например: /publications/123

    // Запоминаем время начала обработки
    const start = Date.now();

    /*
      next.handle() — запускает выполнение следующего участка цепочки, то есть самого контроллера или следующего интерсептора.
      .pipe(tap(...)) — позволяет выполнить код ПОСЛЕ того, как контроллер вернёт результат.
    */
    return next.handle().pipe(
      tap(() => {
        // Время выполнения = текущий момент — время старта
        const duration = Date.now() - start;

        // Выводим лог в консоль, например: [GET] /publications — 15ms
        console.log(`[${method}] ${url} — ${duration}ms`);
      }),
    );
  }
}

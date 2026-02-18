// Импорт декораторов валидации из class-validator. Они проверяют корректность данных, приходящих в теле запроса.
import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Min,
  Max,
} from 'class-validator';

/*
  UpdatePublicationDto — DTO для обновления публикации.
  В отличие от CreatePublicationDto, здесь ВСЕ поля являются необязательными (partial update).
  Это позволяет отправлять PATCH-запросы с любым набором полей.
*/
export class UpdatePublicationDto {
  // title — не обязателен, но если передан:
  @IsOptional()
  @IsString()  // должен быть строкой
  @Length(5)   // минимум 5 символов
  title?: string;

  // author — не обязателен, но если передан:
  @IsOptional()
  @IsEmail()   // должен быть валидным email
  author?: string;

  // year — не обязателен, но если передан:
  @IsOptional()
  @IsInt()     // должен быть целым числом
  @Min(1900)   // минимальное значение
  @Max(2025)   // максимальное значение
  year?: number;
}

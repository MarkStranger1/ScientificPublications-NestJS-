// Импортируем декораторы валидации из class-validator. Они позволяют автоматически проверять данные, приходящие в тело запроса.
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
  CreatePublicationDto — класс, описывающий форму входных данных для создания публикации.
  NestJS и class-validator будут автоматически проверять, что тело запроса соответствует этому формату.
*/
export class CreatePublicationDto {
  // Поле title должно быть строкой
  @IsString()
  // Минимальная длина строки — 5 символов
  @Length(5)
  title: string;

  // Поле author должно быть валидным email
  @IsEmail()
  author: string;

  // year — необязательное поле
  @IsOptional()
  // Если оно передано, то оно должно быть целым числом
  @IsInt()
  // Минимально допустимый год — 1900
  @Min(1900)
  // Максимально допустимый — 2025
  @Max(2025)
  year?: number;
}

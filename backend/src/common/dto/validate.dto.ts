import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';

export async function ValidateDto<T extends object>(
  dtoClass: new () => T,
  body: any,
): Promise<T> {
  const instance = plainToInstance(dtoClass, body);
  await validateOrReject(instance);
  return instance;
}

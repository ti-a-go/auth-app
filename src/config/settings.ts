import { DocumentBuilder } from '@nestjs/swagger';

export class Settings {
  static getSwaggerConfig() {
    return new DocumentBuilder()
      .setTitle('Auth App')
      .setDescription('API to manage user register and authentication.')
      .setVersion('1.0')
      .addTag('auth')
      .addTag('user')
      .addTag('login')
      .addTag('register')
      .build();
  }

  static getPort() {
    return process.env.PORT ?? 3000;
  }
}

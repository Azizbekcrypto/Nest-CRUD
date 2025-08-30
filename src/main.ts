import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpStatus, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const PORT = Number(process.env.API_PORT)
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('/api')

  app.useGlobalPipes(new ValidationPipe({  // Validatsiyadan qaytadigan error larni tutib, shu yerni o'zidan qaytarib yuboradi 
    whitelist: true,
    forbidNonWhitelisted: true,
    errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY
  }))

  await app.listen(PORT, () => console.log('server runing on port ', PORT));
}
bootstrap();

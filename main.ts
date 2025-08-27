import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: (process.env.CORS_ORIGIN||'*').split(',') });
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`API http://localhost:${port}`);
}
bootstrap();

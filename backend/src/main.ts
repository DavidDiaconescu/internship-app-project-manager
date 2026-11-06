import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  // CHANGED: validates every DTO (@Body, @Query) with the class-validator decorators.
  // whitelist: removes fields that are not declared in the DTO (e.g. projectId sent on POST)
  // transform: gives the controller the transformed DTO ("2" -> 2, trimmed search, "asc" -> "ASC")
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // CHANGED: allows the Next.js frontend (port 3000) to call this API (port 3001)
  app.enableCors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:3000' });

  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();

import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { Request, Response } from 'express';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

type ExpressHandler = (req: Request, res: Response) => void;

let cachedHandler: Promise<ExpressHandler> | null = null;

function getHandler(): Promise<ExpressHandler> {
  if (!cachedHandler) {
    cachedHandler = (async () => {
      const app = await NestFactory.create(AppModule);

      app.use(helmet());

      const corsOrigins = (process.env.CORS_ORIGIN ?? 'http://localhost:5173')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
      app.enableCors({ origin: corsOrigins });

      app.useGlobalPipes(
        new ValidationPipe({
          whitelist: true,
          forbidNonWhitelisted: true,
          transform: true,
        }),
      );
      app.useGlobalFilters(new HttpExceptionFilter());

      await app.init();
      return app.getHttpAdapter().getInstance() as ExpressHandler;
    })();
  }

  return cachedHandler;
}

export default async function handler(req: Request, res: Response) {
  const expressApp = await getHandler();
  return expressApp(req, res);
}

import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
    }
  }
}

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {    
    const existingRequestId = 
      req.headers['x-request-id'] as string ||
      req.headers['request-id'] as string ||
      req.headers['requestid'] as string;

    const requestId = existingRequestId || uuidv4();

    req.requestId = requestId;
    res.setHeader('x-request-id', requestId);

    console.log(`[${requestId}] ${req.method} ${req.originalUrl}`);

    next();
  }
}
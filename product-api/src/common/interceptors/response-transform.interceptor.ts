import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request } from 'express';
import { SuccessResponse } from '../interfaces';

@Injectable()
export class ResponseTransformInterceptor<T>
  implements NestInterceptor<T, SuccessResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<SuccessResponse<T>> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map((data) => ({
        status: 'success' as const,
        statusCode: response.statusCode,
        message: this.getSuccessMessage(request.method, response.statusCode),
        data,
      })),
    );
  }

  private getSuccessMessage(method: string, statusCode: number): string {
    const messages: Record<string, Record<number, string>> = {
      GET: {
        200: 'Data retrieved successfully',
        304: 'Not modified',
      },
      POST: {
        200: 'Resource processed successfully',
        201: 'Resource created successfully',
      },
      PUT: {
        200: 'Resource updated successfully',
        204: 'Resource updated successfully',
      },
      PATCH: {
        200: 'Resource updated successfully',
        204: 'Resource updated successfully',
      },
      DELETE: {
        200: 'Resource deleted successfully',
        204: 'Resource deleted successfully',
      },
    };

    return (
      messages[method]?.[statusCode] ||
      `${method} operation completed successfully`
    );
  }
}

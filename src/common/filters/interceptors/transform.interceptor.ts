import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ServiceResponse {
  message?: string;
  data?: unknown;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

function isServiceResponse(obj: unknown): obj is ServiceResponse {
  return (
    obj !== null &&
    typeof obj === 'object' &&
    ('message' in obj || 'data' in obj)
  );
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => {
        if (isServiceResponse(data)) {
          return {
            success: true,
            message: data.message || 'Request successful',
            data: data.data as T,
          };
        } else {
          return {
            success: true,
            message: 'Request successful',
            data: data as T,
          };
        }
      }),
    );
  }
}

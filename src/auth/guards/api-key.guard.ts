import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { API_KEY_SCOPES_KEY } from '../decorators/api-key-scope.decorator';
import { Reflector } from '@nestjs/core';
import { AuthService } from '../auth.service';
import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    const authHeader = request.headers['authorization'] as string;
    if (!authHeader) {
      throw new UnauthorizedException('Missing Api Key');
    }
    const key = authHeader.replace('Bearer ', '').trim();

    const apiKey = await this.authService.validateKey(key);

    const requiredScopes = this.reflector.get<string[]>(
      API_KEY_SCOPES_KEY,
      context.getHandler(),
    );

    if (!requiredScopes || requiredScopes.length === 0) return true;

    const hasScope = requiredScopes.every((scope) =>
      apiKey.scopes.includes(scope),
    );
    if (!hasScope) {
      throw new ForbiddenException('Insufficient API key scopes');
    }

    request['apiKey'] = apiKey;

    return true;
  }
}

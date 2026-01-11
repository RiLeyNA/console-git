import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DevAuthGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const isDevMode = this.configService.get('DEV_MODE') === 'true';

    if (isDevMode) {
      // In dev mode, inject mock user from headers or use default
      const mockUserId = request.headers['x-dev-user-id'] || '1';
      const mockRole = request.headers['x-dev-role'] || 'admin';

      request.user = {
        id: parseInt(mockUserId),
        fid: parseInt(mockUserId),
        name: `Dev User ${mockUserId}`,
        department: this.getDepartmentByRole(mockRole),
        role: mockRole,
      };

      return true;
    }

    // Production mode: validate session token
    const sessionHash =
      request.cookies?.console_session || request.headers.authorization;

    if (!sessionHash) {
      return false;
    }

    // TODO: Implement session validation
    // For now, allow all requests in production (will implement later)
    return true;
  }

  private getDepartmentByRole(role: string): number {
    const roleMap = {
      admin: 0,
      mdt: 1,
      cad: 2,
      civil: 3,
      fire: 4,
    };

    return roleMap[role] || 0;
  }
}

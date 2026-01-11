import { Controller, Post, Get, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  /**
   * POST /api/auth
   * Legacy endpoint for authentication
   */
  @Post()
  async authenticate(@Req() req: Request, @Res() res: Response) {
    // In dev mode, always return success
    const isDevMode = process.env.DEV_MODE === 'true';

    if (isDevMode) {
      return res.json({ success: true, message: 'Dev mode: Auth bypassed' });
    }

    // TODO: Implement forum API integration
    return res.json({ success: false, message: 'Not implemented' });
  }

  /**
   * GET /api/auth/me
   * Get current user info
   */
  @Get('me')
  async getCurrentUser(@Req() req: Request) {
    // Extract session from cookie or header
    const sessionHash = req.cookies?.console_session || req.headers.authorization;

    if (!sessionHash) {
      return { user: null };
    }

    const user = await this.authService.validateSession(sessionHash);
    return { user };
  }
}

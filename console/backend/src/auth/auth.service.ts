import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  /**
   * Validate session token from forum
   * In DEV_MODE, returns mock user
   */
  async validateSession(sessionHash: string) {
    const isDevMode = this.config.get('DEV_MODE') === 'true';

    if (isDevMode) {
      // Dev mode: return mock user
      return {
        id: 1,
        fid: 1,
        name: 'Dev User',
        department: 0,
      };
    }

    // Production: validate session from database
    const session = await this.prisma.session.findFirst({
      where: {
        hash: sessionHash,
        active: 1,
      },
    });

    if (!session) {
      return null;
    }

    const user = await this.prisma.user.findUnique({
      where: { fid: session.fid },
    });

    return user;
  }

  /**
   * Create new session (for production)
   */
  async createSession(fid: number, ip: string, useragent: string) {
    const hash = this.generateSessionHash();

    const session = await this.prisma.session.create({
      data: {
        hash,
        fid,
        ip,
        useragent,
        active: 1,
      },
    });

    return session;
  }

  /**
   * Generate random session hash
   */
  private generateSessionHash(): string {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    );
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  /**
   * Get user by ID
   */
  async findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  /**
   * Get user by Forum ID (fid)
   */
  async findByFid(fid: number) {
    return this.prisma.user.findUnique({
      where: { fid },
    });
  }

  /**
   * Get all users
   */
  async findAll() {
    return this.prisma.user.findMany();
  }

  /**
   * Update user notebook
   */
  async updateNotebook(userId: number, notebook: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { notebook },
    });
  }

  /**
   * Update user wallpaper
   */
  async updateWallpaper(userId: number, wallpaper: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { wallpaper },
    });
  }

  /**
   * Update user department
   */
  async updateDepartment(userId: number, department: number) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { department },
    });
  }

  /**
   * Toggle muted buttons
   */
  async toggleMutedButtons(userId: number) {
    const user = await this.findOne(userId);
    const newValue = user.mutedButtons === 1 ? 0 : 1;

    return this.prisma.user.update({
      where: { id: userId },
      data: { mutedButtons: newValue },
    });
  }
}

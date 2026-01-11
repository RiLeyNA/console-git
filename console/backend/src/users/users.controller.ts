import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { DevAuthGuard } from '../auth/guards/dev-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('user')
@UseGuards(DevAuthGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  /**
   * GET /api/user/profile
   * Get current user profile
   */
  @Get('profile')
  async getProfile(@CurrentUser() user: any) {
    return this.usersService.findOne(user.id);
  }

  /**
   * POST /api/user/notebook
   * Update user notebook
   */
  @Post('notebook')
  async updateNotebook(
    @CurrentUser() user: any,
    @Body('notebook') notebook: string,
  ) {
    return this.usersService.updateNotebook(user.id, notebook);
  }

  /**
   * POST /api/user/wallpaper
   * Update user wallpaper
   */
  @Post('wallpaper')
  async updateWallpaper(
    @CurrentUser() user: any,
    @Body('wallpaper') wallpaper: string,
  ) {
    return this.usersService.updateWallpaper(user.id, wallpaper);
  }

  /**
   * POST /api/user/select_dept
   * Update user department
   */
  @Post('select_dept')
  async selectDepartment(
    @CurrentUser() user: any,
    @Body('department') department: number,
  ) {
    return this.usersService.updateDepartment(user.id, department);
  }

  /**
   * POST /api/user/mute
   * Toggle muted buttons
   */
  @Post('mute')
  async toggleMute(@CurrentUser() user: any) {
    return this.usersService.toggleMutedButtons(user.id);
  }
}

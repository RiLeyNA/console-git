import { Controller, Get, Post, Body } from '@nestjs/common';
import { SettingsService } from './settings.service';

@Controller('server')
export class SettingsController {
  constructor(private settingsService: SettingsService) {}

  /**
   * GET /api/server/aop
   * Get Area of Play (Gamezone)
   */
  @Get('aop')
  async getAOP() {
    const gamezone = await this.settingsService.getGamezone();
    return { gamezone };
  }

  /**
   * GET /api/server/sto
   * Get Signal 100 state
   */
  @Get('sto')
  async getSTO() {
    const signal100 = await this.settingsService.getSignal100State();
    return { signal100 };
  }

  /**
   * GET /api/server/status
   * Get all server status (signal100, panic, priority, gamezone)
   */
  @Get('status')
  async getStatus() {
    const [signal100, panic, priority, gamezone] = await Promise.all([
      this.settingsService.getSignal100State(),
      this.settingsService.getPanicState(),
      this.settingsService.getPriorityState(),
      this.settingsService.getGamezone(),
    ]);

    return {
      signal100,
      panic,
      priority,
      gamezone,
    };
  }
}

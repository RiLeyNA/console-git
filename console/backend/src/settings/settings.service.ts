import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  /**
   * Get setting by key
   */
  async get(key: string) {
    return this.prisma.setting.findUnique({
      where: { sKey: key },
    });
  }

  /**
   * Get setting value by key
   */
  async getValue(key: string): Promise<string | null> {
    const setting = await this.get(key);
    return setting?.sValue || null;
  }

  /**
   * Set setting value
   */
  async set(key: string, value: string, api: number = 0) {
    return this.prisma.setting.upsert({
      where: { sKey: key },
      update: { sValue: value, sApi: api },
      create: { sKey: key, sValue: value, sApi: api },
    });
  }

  /**
   * Toggle boolean setting (0/1)
   */
  async toggle(key: string) {
    const setting = await this.get(key);
    const currentValue = setting?.sValue || '0';
    const newValue = currentValue === '1' ? '0' : '1';

    return this.set(key, newValue);
  }

  /**
   * Get all settings
   */
  async getAll() {
    return this.prisma.setting.findMany();
  }

  /**
   * Get signal100 (STO) state
   */
  async getSignal100State(): Promise<boolean> {
    const value = await this.getValue('signal100');
    return value === '1';
  }

  /**
   * Get panic state
   */
  async getPanicState(): Promise<boolean> {
    const value = await this.getValue('panic');
    return value === '1';
  }

  /**
   * Get priority state
   */
  async getPriorityState(): Promise<boolean> {
    const value = await this.getValue('priority');
    return value === '1';
  }

  /**
   * Get gamezone (AOP)
   */
  async getGamezone(): Promise<string> {
    return (await this.getValue('gamezone')) || 'San Andreas';
  }
}

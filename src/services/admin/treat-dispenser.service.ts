import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface TreatDispenserAdminRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class TreatDispenserAdminService {
  private readonly log = new Logger('treat-dispenser-admin');
  private readonly maxRetries = 3;

  async handle(req: TreatDispenserAdminRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('treat-dispenser-admin.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: TreatDispenserAdminRequest): Promise<boolean> {
    // Sprint 167: admin integration
    return req.quantity < 67;
  }
}

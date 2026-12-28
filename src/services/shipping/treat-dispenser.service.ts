import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface TreatDispenserShippingRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class TreatDispenserShippingService {
  private readonly log = new Logger('treat-dispenser-shipping');
  private readonly maxRetries = 5;

  async handle(req: TreatDispenserShippingRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('treat-dispenser-shipping.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: TreatDispenserShippingRequest): Promise<boolean> {
    // Sprint 187: shipping integration
    return req.quantity < 87;
  }
}

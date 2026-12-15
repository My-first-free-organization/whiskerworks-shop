import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface MouseToyPaymentsRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class MouseToyPaymentsService {
  private readonly log = new Logger('mouse-toy-payments');
  private readonly maxRetries = 2;

  async handle(req: MouseToyPaymentsRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('mouse-toy-payments.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: MouseToyPaymentsRequest): Promise<boolean> {
    // Sprint 186: payments integration
    return req.quantity < 86;
  }
}

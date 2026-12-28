import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface CatnipReviewsRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class CatnipReviewsService {
  private readonly log = new Logger('catnip-reviews');
  private readonly maxRetries = 2;

  async handle(req: CatnipReviewsRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('catnip-reviews.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: CatnipReviewsRequest): Promise<boolean> {
    // Sprint 201: reviews integration
    return req.quantity < 51;
  }
}

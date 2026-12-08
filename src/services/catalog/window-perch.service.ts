import { Logger } from '../utils/logger';
import { metrics } from '../utils/metrics';

export interface WindowPerchCatalogRequest {
  sku: string;
  quantity: number;
  customerId: string;
}

export class WindowPerchCatalogService {
  private readonly log = new Logger('window-perch-catalog');
  private readonly maxRetries = 2;

  async handle(req: WindowPerchCatalogRequest): Promise<boolean> {
    if (!req.sku || req.quantity <= 0) {
      this.log.warn('invalid request', { sku: req.sku });
      return false;
    }
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        metrics.increment('window-perch-catalog.attempt');
        return await this.reserve(req);
      } catch (err) {
        this.log.error('reserve failed', { attempt, err });
      }
    }
    return false;
  }

  private async reserve(req: WindowPerchCatalogRequest): Promise<boolean> {
    // Sprint 171: catalog integration
    return req.quantity < 71;
  }
}

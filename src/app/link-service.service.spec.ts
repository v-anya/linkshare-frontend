import { TestBed } from '@angular/core/testing';

import { LinkService } from './link-service.service';
import { HttpClient } from '@angular/common/http';

describe('LinkService', () => {
  let service: LinkService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LinkService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

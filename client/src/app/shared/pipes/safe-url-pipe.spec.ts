// import { SafeUrlPipe } from './safe-url-pipe';
// describe('SafeUrlPipe', () => {
//   it('create an instance', () => {
//     const pipe = new SafeUrlPipe();
//     expect(pipe).toBeTruthy();
//   });
// });
import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';

import { SafeUrlPipe } from './safe-url-pipe';

describe('SafeUrlPipe', () => {
  let pipe: SafeUrlPipe;
  let sanitizer: DomSanitizer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    sanitizer = TestBed.inject(DomSanitizer);
    pipe = TestBed.runInInjectionContext(() => new SafeUrlPipe());
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should sanitize a URL', () => {
    const spy = vi.spyOn(sanitizer, 'bypassSecurityTrustResourceUrl');
    const url = 'https://example.com';

    pipe.transform(url);

    expect(spy).toHaveBeenCalledWith(url);
  });
});

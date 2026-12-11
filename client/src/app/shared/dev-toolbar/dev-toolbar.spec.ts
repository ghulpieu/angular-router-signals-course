// import { provideHttpClient } from '@angular/common/http';
// import { provideHttpClientTesting } from '@angular/common/http/testing';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { DevToolbar } from './dev-toolbar';
// describe('DevToolbar', () => {
//   let component: DevToolbar;
//   let fixture: ComponentFixture<DevToolbar>;
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [DevToolbar],
//       providers: [provideHttpClient(), provideHttpClientTesting()],
//     }).compileComponents();
//     fixture = TestBed.createComponent(DevToolbar);
//     component = fixture.componentInstance;
//     await fixture.whenStable();
//   });
//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevToolbar } from './dev-toolbar';

describe('DevToolbar', () => {
  let component: DevToolbar;
  let fixture: ComponentFixture<DevToolbar>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevToolbar],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(DevToolbar);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    // Verify no unexpected HTTP requests remain open
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create and load initial feature flags', async () => {
    // Trigger initial change detection to fire the httpResource GET request
    fixture.detectChanges();

    // Expect and flush the initial GET request from FeatureFlagService
    const req = httpTesting.expectOne('/api/feature-flags');
    expect(req.request.method).toBe('GET');
    req.flush({ darkMode: true, betaCheckout: false });

    // Wait for the resource signal to settle and update the DOM
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component).toBeTruthy();

    const labels = fixture.nativeElement.querySelectorAll('.flag-toggle');
    expect(labels.length).toBe(2);
    expect(labels[0].textContent).toContain('darkMode');
    expect(labels[1].textContent).toContain('betaCheckout');

    const checkboxes: NodeListOf<HTMLInputElement> =
      fixture.nativeElement.querySelectorAll('input[type="checkbox"]');
    expect(checkboxes[0].checked).toBe(true);
    expect(checkboxes[1].checked).toBe(false);
  });

  it('should call toggle when a checkbox changes', async () => {
    fixture.detectChanges();

    const getReq = httpTesting.expectOne('/api/feature-flags');
    getReq.flush({ darkMode: false });

    await fixture.whenStable();
    fixture.detectChanges();

    const checkbox: HTMLInputElement =
      fixture.nativeElement.querySelector('input[type="checkbox"]');

    // Simulate user clicking the checkbox
    checkbox.click();
    fixture.detectChanges();

    // Expect the mutation request sent by FeatureFlagService.toggle()
    // Adjust the URL, method (PUT/PATCH/POST), and body to match your service implementation
    const toggleReq = httpTesting.expectOne((req) => req.url.includes('/api/feature-flags'));
    expect(['POST', 'PUT', 'PATCH']).toContain(toggleReq.request.method);
    toggleReq.flush({ darkMode: true });

    await fixture.whenStable();
  });
});

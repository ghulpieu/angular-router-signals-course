// import { provideHttpClient } from '@angular/common/http';
// import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { Home } from './home';
// describe('Home', () => {
//   let component: Home;
//   let fixture: ComponentFixture<Home>;
//   let httpTesting: HttpTestingController;
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [Home],
//       providers: [provideHttpClient(), provideHttpClientTesting()],
//     }).compileComponents();
//     httpTesting = TestBed.inject(HttpTestingController);
//     fixture = TestBed.createComponent(Home);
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

import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;

    // Trigger resource initialization, then flush the pending HTTP request
    fixture.detectChanges();
    const req = httpTesting.expectOne('/api/courses'); // Match your actual endpoint URL
    req.flush({ payload: [] }); // Match your expected response shape

    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

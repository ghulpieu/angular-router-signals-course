// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { HomeV2 } from './home-v2';
// describe('HomeV2', () => {
//   let component: HomeV2;
//   let fixture: ComponentFixture<HomeV2>;
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [HomeV2],
//     }).compileComponents();
//     fixture = TestBed.createComponent(HomeV2);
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

import { HomeV2 } from './home-v2';

describe('HomeV2', () => {
  let component: HomeV2;
  let fixture: ComponentFixture<HomeV2>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeV2],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(HomeV2);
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

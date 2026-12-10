import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevToolbar } from './dev-toolbar';

describe('DevToolbar', () => {
  let component: DevToolbar;
  let fixture: ComponentFixture<DevToolbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevToolbar],
    }).compileComponents();

    fixture = TestBed.createComponent(DevToolbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

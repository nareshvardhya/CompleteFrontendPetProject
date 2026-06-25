import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeEditform } from './employee-editform';

describe('EmployeeEditform', () => {
  let component: EmployeeEditform;
  let fixture: ComponentFixture<EmployeeEditform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeEditform],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeEditform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

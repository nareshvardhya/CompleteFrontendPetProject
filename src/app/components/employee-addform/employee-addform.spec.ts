import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeAddform } from './employee-addform';

describe('EmployeeAddform', () => {
  let component: EmployeeAddform;
  let fixture: ComponentFixture<EmployeeAddform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeAddform],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeAddform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

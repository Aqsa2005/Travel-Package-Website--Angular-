import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Packagedetails } from './packagedetails';

describe('Packagedetails', () => {
  let component: Packagedetails;
  let fixture: ComponentFixture<Packagedetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Packagedetails],
    }).compileComponents();

    fixture = TestBed.createComponent(Packagedetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

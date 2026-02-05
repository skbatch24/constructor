import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Newcomponent } from './newcomponent';

describe('Newcomponent', () => {
  let component: Newcomponent;
  let fixture: ComponentFixture<Newcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Newcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Newcomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

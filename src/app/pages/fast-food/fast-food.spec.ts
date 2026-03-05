import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FastFood } from './fast-food';

describe('FastFood', () => {
  let component: FastFood;
  let fixture: ComponentFixture<FastFood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FastFood]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FastFood);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

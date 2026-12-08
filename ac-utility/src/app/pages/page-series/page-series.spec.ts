import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageSeries } from './page-series';

describe('PageSeries', () => {
  let component: PageSeries;
  let fixture: ComponentFixture<PageSeries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageSeries],
    }).compileComponents();

    fixture = TestBed.createComponent(PageSeries);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageCatalogue } from './page-catalogue';

describe('PageCatalogue', () => {
  let component: PageCatalogue;
  let fixture: ComponentFixture<PageCatalogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageCatalogue],
    }).compileComponents();

    fixture = TestBed.createComponent(PageCatalogue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

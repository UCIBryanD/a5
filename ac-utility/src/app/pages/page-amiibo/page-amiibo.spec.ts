import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageAmiibo } from './page-amiibo';

describe('PageAmiibo', () => {
  let component: PageAmiibo;
  let fixture: ComponentFixture<PageAmiibo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageAmiibo],
    }).compileComponents();

    fixture = TestBed.createComponent(PageAmiibo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

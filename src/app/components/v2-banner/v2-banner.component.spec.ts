import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V2BannerComponent } from './v2-banner.component';

describe('V2BannerComponent', () => {
  let component: V2BannerComponent;
  let fixture: ComponentFixture<V2BannerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [V2BannerComponent]
    });
    fixture = TestBed.createComponent(V2BannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

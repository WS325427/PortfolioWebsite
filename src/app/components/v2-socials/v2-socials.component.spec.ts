import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V2SocialsComponent } from './v2-socials.component';

describe('V2SocialsComponent', () => {
  let component: V2SocialsComponent;
  let fixture: ComponentFixture<V2SocialsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [V2SocialsComponent]
    });
    fixture = TestBed.createComponent(V2SocialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

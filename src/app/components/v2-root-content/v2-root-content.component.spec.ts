import { ComponentFixture, TestBed } from '@angular/core/testing';

import { V2RootContentComponent } from './v2-root-content.component';

describe('V2RootContentComponent', () => {
  let component: V2RootContentComponent;
  let fixture: ComponentFixture<V2RootContentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [V2RootContentComponent]
    });
    fixture = TestBed.createComponent(V2RootContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

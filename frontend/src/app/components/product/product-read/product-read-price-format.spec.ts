import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { LOCALE_ID } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { MatTableModule } from '@angular/material/table';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { ProductReadComponent } from './product-read.component';
import { ProductService } from '../product.service';
import { Product } from '../product.model';

registerLocaleData(localePt);

describe('ProductReadComponent - Price Formatting', () => {
  let fixture: ComponentFixture<ProductReadComponent>;
  let mockProductService: jasmine.SpyObj<ProductService>;

  beforeEach(async(() => {
    mockProductService = jasmine.createSpyObj('ProductService', ['read']);
    mockProductService.read.and.returnValue(of([]));

    TestBed.configureTestingModule({
      declarations: [ProductReadComponent],
      imports: [
        CommonModule,
        MatTableModule,
        RouterTestingModule,
        HttpClientTestingModule,
        MatSnackBarModule,
        NoopAnimationsModule,
      ],
      providers: [
        { provide: ProductService, useValue: mockProductService },
        { provide: LOCALE_ID, useValue: 'pt-BR' },
      ],
    }).compileComponents();
  }));

  afterEach(() => {
    if (fixture) {
      fixture.destroy();
    }
  });

  function getPriceText(price: number): string {
    mockProductService.read.and.returnValue(
      of([{ id: 1, name: 'Test Product', price } as Product])
    );
    fixture = TestBed.createComponent(ProductReadComponent);
    fixture.detectChanges();
    fixture.detectChanges();

    const priceCell = fixture.nativeElement.querySelector('td.mat-column-price');
    return priceCell ? priceCell.textContent.trim() : '';
  }

  it('should display the R$ currency symbol', () => {
    const text = getPriceText(100);
    expect(text).toContain('R$');
  });

  it('should format the problem statement example 12345.67867 correctly', () => {
    const text = getPriceText(12345.67867);
    expect(text).toMatch(/R\$\s*12,345\.67867/);
  });

  it('should preserve all decimal digits without rounding', () => {
    const text = getPriceText(999.123456789);
    expect(text).toMatch(/R\$\s*999\.123456789/);
  });

  it('should use comma as thousands separator for large numbers', () => {
    const text = getPriceText(1234567.89);
    expect(text).toMatch(/R\$\s*1,234,567\.89/);
  });

  it('should use period as decimal separator instead of comma', () => {
    const text = getPriceText(1234.56);
    expect(text).toContain('1,234.56');
    expect(text).not.toContain('1.234,56');
  });

  it('should not round prices with many decimal places', () => {
    const text = getPriceText(50.9876);
    expect(text).toContain('50.9876');
  });

  it('should format integer prices with thousands separator', () => {
    const text = getPriceText(5000);
    expect(text).toContain('R$');
    expect(text).toContain('5,000');
  });

  it('should handle sub-unit prices correctly', () => {
    const text = getPriceText(0.12345);
    expect(text).toContain('R$');
    expect(text).toContain('0.12345');
  });

  it('should format prices with two decimal places correctly', () => {
    const text = getPriceText(49.99);
    expect(text).toMatch(/R\$\s*49\.99/);
  });

  it('should format a price with three decimal digits correctly', () => {
    const text = getPriceText(12345.678);
    expect(text).toMatch(/R\$\s*12,345\.678/);
  });

  it('should display prices with a single fractional digit properly', () => {
    const text = getPriceText(1234.5);
    expect(text).toMatch(/R\$\s*1,234\.50/);
  });

  it('should format a large price with many decimal places', () => {
    const text = getPriceText(1000000.123456);
    expect(text).toMatch(/R\$\s*1,000,000\.123456/);
  });
});

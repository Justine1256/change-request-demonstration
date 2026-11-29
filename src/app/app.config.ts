import { registerLocaleData } from '@angular/common';
import localeVi from '@angular/common/locales/vi';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

registerLocaleData(localeVi);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: LOCALE_ID, useValue: 'vi-VN' },
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.my-app-dark',
        },
      },
      translation: {
        emptyMessage: 'Không có dữ liệu',
        emptyFilterMessage: 'Không tìm thấy kết quả',
        emptySelectionMessage: 'Chưa chọn mục nào',
        selectionMessage: 'Đã chọn {0} mục',
        aria: {
          trueLabel: 'Đúng',
          falseLabel: 'Sai',
          nullLabel: 'Chưa chọn',
          close: 'Đóng',
          previous: 'Trước',
          next: 'Tiếp theo',
          navigation: 'Điều hướng',
        },
      },
      license:
        'eyJpZCI6ImFjZmVlMzkwLWE4NTAtNDBlMC1iODE4LWQ3Y2YyY2MwZWFhMSIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTI1NzQ3NTksImV4cCI6MTgyNDExMDc1OX0._vageyc2oL8Pi7HCwpFaSQx_uxfLMzLz2E5jbcLssyKqUnxv1GQoH4DZ4WkQif3Nv1UcZ06UhUl1acNpl4Y6Ag',
    }),
  ],
};

import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { RequestSubmission } from '../model';

@Component({
  standalone: true,
  imports: [CardModule, TagModule],
  selector: 'app-request-detail',
  styleUrl: './request-detail.css',
  templateUrl: './request-detail.html',
})
export class RequestDetail {
  @Input() submission!: RequestSubmission;

  getStatusLabel(status: RequestSubmission['status']): string {
    switch (status) {
      case 'Pending Request':
        return 'Chờ xử lý';
      case 'Developing':
        return 'Đang phát triển';
      case 'Reviewing':
        return 'Đang nghiệm thu';
      case 'Completed':
        return 'Hoàn tất';
    }
  }
}

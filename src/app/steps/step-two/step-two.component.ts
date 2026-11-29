import { DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { RequestMessage, RequestSubmission, Role } from '../../model';
import { RequestDetail } from '../../request-detail/request-detail';

@Component({
  selector: 'app-step-two',
  standalone: true,
  imports: [AvatarModule, CardModule, DatePipe, RequestDetail, TagModule],
  styleUrl: './step-two.component.css',
  templateUrl: './step-two.component.html',
})
export class StepTwoComponent {
  @Input() submissions: RequestSubmission[] = [];

  getInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  getNewestFirstRequestHistory(requestHistory: RequestMessage[]): RequestMessage[] {
    return [...requestHistory].reverse();
  }

  getRoleLabel(role: Role): string {
    return role === 'Business Analyst' ? 'Chuyên viên phân tích nghiệp vụ (BA)' : 'Khách hàng';
  }
}

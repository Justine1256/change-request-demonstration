import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { RequestSubmission } from '../../model';
import { RequestDetail } from '../../request-detail/request-detail';

@Component({
  selector: 'app-step-three',
  standalone: true,
  imports: [CardModule, RequestDetail],
  styleUrl: './step-three.component.css',
  templateUrl: './step-three.component.html',
})
export class StepThreeComponent {
  @Input() submissions: RequestSubmission[] = [];
}

import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { RequestSubmission } from '../../model';
import { StepTwoComponent } from '../step-two/step-two.component';

@Component({
  selector: 'app-step-four',
  standalone: true,
  imports: [CardModule, StepTwoComponent],
  styleUrl: './step-four.component.css',
  templateUrl: './step-four.component.html',
})
export class StepFourComponent {
  @Input() submissions: RequestSubmission[] = [];
}

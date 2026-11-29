import { Component, Input } from '@angular/core';
import { RequestSubmission } from '../../model';
import { StepTwoComponent } from '../step-two/step-two.component';

@Component({
  selector: 'app-step-five',
  standalone: true,
  imports: [StepTwoComponent],
  styleUrl: './step-five.component.css',
  templateUrl: './step-five.component.html',
})
export class StepFiveComponent {
  @Input() submissions: RequestSubmission[] = [];
}

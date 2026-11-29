import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonDirective } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { MOCK_REQUEST, RequestModel } from '../../model';

@Component({
  selector: 'app-step-one',
  standalone: true,
  imports: [
    ButtonDirective,
    CardModule,
    InputTextModule,
    ReactiveFormsModule,
    SelectModule,
    TextareaModule,
  ],
  styleUrl: './step-one.component.css',
  templateUrl: './step-one.component.html',
})
export class StepOneComponent {
  private readonly formBuilder = inject(FormBuilder);

  @Output() readonly submitted = new EventEmitter<RequestModel>();

  readonly categoryOptions = [
    { label: 'Yêu cầu tính năng', value: 'Yêu cầu tính năng' },
    { label: 'Điều chỉnh tính năng hiện có', value: 'Điều chỉnh tính năng hiện có' },
    { label: 'Sửa lỗi', value: 'Sửa lỗi' },
  ];

  readonly priorityOptions = [
    { label: 'Thấp', value: 'Thấp' },
    { label: 'Trung bình', value: 'Trung bình' },
    { label: 'Cao', value: 'Cao' },
    { label: 'Khẩn cấp', value: 'Khẩn cấp' },
  ];

  readonly requestForm = this.formBuilder.nonNullable.group({
    requester: [MOCK_REQUEST.requester, [Validators.required, Validators.minLength(2)]],
    requesterEmail: [MOCK_REQUEST.requesterEmail, [Validators.required, Validators.email]],
    project: [MOCK_REQUEST.project, Validators.required],
    category: [MOCK_REQUEST.category, Validators.required],
    priority: [MOCK_REQUEST.priority, Validators.required],
    title: [MOCK_REQUEST.title, [Validators.required, Validators.minLength(8)]],
    description: [MOCK_REQUEST.description, [Validators.required, Validators.minLength(20)]],
    acceptanceCriteria: [
      MOCK_REQUEST.acceptanceCriteria,
      [Validators.required, Validators.minLength(10)],
    ],
  });

  submitRequest() {
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }

    this.submitted.emit(this.requestForm.getRawValue());
  }

  fillMockAndSubmit() {
    this.requestForm.setValue(MOCK_REQUEST);
    this.submitRequest();
  }
}

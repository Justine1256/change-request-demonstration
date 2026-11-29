import { Component, HostListener, signal, ViewChild } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToolbarModule } from 'primeng/toolbar';
import { AngleLeft } from '@primeicons/angular/angle-left';
import { AngleDoubleLeft } from '@primeicons/angular/angle-double-left';
import { AngleDoubleRight } from '@primeicons/angular/angle-double-right';
import { AngleRight } from '@primeicons/angular/angle-right';
import {
  MOCK_REQUEST,
  AcceptanceSubstep,
  RequestMessage,
  RequestModel,
  RequestSubmission,
  ReviewSubstep,
} from './model';
import { StepFourComponent } from './steps/step-four/step-four.component';
import { StepOneComponent } from './steps/step-one/step-one.component';
import { StepFiveComponent } from './steps/step-five/step-five.component';
import { StepThreeComponent } from './steps/step-three/step-three.component';
import { StepTwoComponent } from './steps/step-two/step-two.component';

@Component({
  imports: [
    ButtonDirective,
    CardModule,
    ToolbarModule,
    AngleDoubleLeft,
    AngleLeft,
    AngleDoubleRight,
    AngleRight,
    StepOneComponent,
    StepTwoComponent,
    StepThreeComponent,
    StepFourComponent,
    StepFiveComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  @ViewChild(StepOneComponent) private stepOne!: StepOneComponent;

  readonly submittedRequests = signal<RequestSubmission[]>([]);

  currentStep = 1;
  currentReviewSubstep = 0;
  currentAcceptanceSubstep = 0;
  isAtPageBottom = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.updatePageBottomState();
  }

  @HostListener('window:resize')
  onWindowResize() {
    this.updatePageBottomState();
  }

  goToFirstStep() {
    this.goToStep(1);
  }

  goToPreviousStep() {
    if (this.currentStep === 4 && this.currentAcceptanceSubstep > 0) {
      this.currentAcceptanceSubstep--;
      return;
    }

    if (this.currentStep > 1) {
      this.goToStep(this.currentStep - 1);
    }
  }

  goToNextStep() {
    if (this.currentStep === 1) {
      this.stepOne.fillMockAndSubmit();
      return;
    }

    if (this.currentStep === 2) {
      switch (this.currentReviewSubstep) {
        case 0:
          this.activateReviewSubstep(1);
          return;
        case 1:
          this.activateReviewSubstep(2);
          return;
        case 2:
          this.activateReviewSubstep(3);
          return;
      }
    }

    if (this.currentStep === 4) {
      switch (this.currentAcceptanceSubstep) {
        case 0:
          this.activateAcceptanceSubstep(1);
          return;
        case 1:
          this.activateAcceptanceSubstep(2);
          return;
        case 2:
          this.activateAcceptanceSubstep(3);
          return;
        case 3:
          this.activateAcceptanceSubstep(4);
          return;
        case 4:
          this.goToStep(5);
          return;
      }
    }

    if (this.currentStep < 5) {
      this.goToStep(this.currentStep + 1);
    }
  }

  goToStep(step: number) {
    if (step === 2) {
      this.activateReviewSubstep(1);
      return;
    }

    if (step >= 3 && step <= 5) {
      this.activateReviewSubstep(3);
    }

    if (step === 4 || step === 5) {
      this.activateAcceptanceSubstep(step === 4 ? 1 : 4);
    }

    this.currentStep = step;

    if (step === 5) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (step === 3 || step === 4 || step === 5) {
      this.submittedRequests.update((submissions) => {
        const currentSubmissions =
          submissions.length > 0 ? submissions : [this.createSubmission(MOCK_REQUEST)];

        return currentSubmissions.map((submission) => ({
          ...submission,
          status: step === 5 || submission.status === 'Completed' ? 'Completed' : 'Developing',
        }));
      });
    }
  }

  activateReviewSubstep(step: ReviewSubstep) {
    this.currentStep = 2;

    if (step <= this.currentReviewSubstep) {
      this.currentReviewSubstep = step;
      return;
    }

    this.submittedRequests.update((submissions) => {
      const currentSubmissions =
        submissions.length > 0 ? submissions : [this.createSubmission(MOCK_REQUEST)];

      return currentSubmissions.map((submission) => {
        const existingReviewSteps = new Set(
          submission.requestHistory
            .map((message) => message.reviewStep)
            .filter((reviewStep): reviewStep is ReviewSubstep => reviewStep !== undefined),
        );
        const newMessages: RequestMessage[] = [];

        for (const reviewStep of [1, 2, 3] as const) {
          if (reviewStep > step) {
            break;
          }
          if (!existingReviewSteps.has(reviewStep)) {
            newMessages.push(this.createReviewMessage(reviewStep, submission.request));
          }
        }

        return {
          ...submission,
          requestHistory: [...submission.requestHistory, ...newMessages],
        };
      });
    });

    this.currentReviewSubstep = step;
  }

  activateAcceptanceSubstep(step: AcceptanceSubstep) {
    this.currentStep = 4;

    if (step <= this.currentAcceptanceSubstep) {
      this.currentAcceptanceSubstep = step;
      return;
    }

    this.submittedRequests.update((submissions) => {
      const currentSubmissions =
        submissions.length > 0 ? submissions : [this.createSubmission(MOCK_REQUEST)];

      return currentSubmissions.map((submission) => {
        const existingAcceptanceSteps = new Set(
          submission.requestHistory
            .map((message) => message.acceptanceStep)
            .filter(
              (acceptanceStep): acceptanceStep is AcceptanceSubstep => acceptanceStep !== undefined,
            ),
        );
        const newMessages: RequestMessage[] = [];

        for (const acceptanceStep of [1, 2, 3, 4] as const) {
          if (acceptanceStep > step) {
            break;
          }
          if (!existingAcceptanceSteps.has(acceptanceStep)) {
            newMessages.push(this.createAcceptanceMessage(acceptanceStep, submission.request));
          }
        }

        return {
          ...submission,
          requestHistory: [...submission.requestHistory, ...newMessages],
        };
      });
    });

    this.currentAcceptanceSubstep = step;
  }

  goToLastStep() {
    this.goToStep(5);
  }

  private updatePageBottomState() {
    const scrollHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
    );
    this.isAtPageBottom = window.scrollY + window.innerHeight >= scrollHeight - 1;
  }

  onSubmitRequest(request: RequestModel) {
    this.submittedRequests.set([this.createSubmission(request)]);
    this.currentReviewSubstep = 0;
    this.currentAcceptanceSubstep = 0;
    this.currentStep = 2;
  }

  private createSubmission(request: RequestModel): RequestSubmission {
    const submittedAt = new Date();

    return {
      key: crypto.randomUUID(),
      request,
      submittedAt,
      status: 'Pending Request',
      requestHistory: [
        {
          key: crypto.randomUUID(),
          sender: request.requester,
          message: request.description,
          senderRole: 'Customer',
          email: request.requesterEmail,
          createdDate: submittedAt,
        },
      ],
    };
  }

  private createReviewMessage(step: ReviewSubstep, request: RequestModel): RequestMessage {
    const messages: Record<
      ReviewSubstep,
      Omit<RequestMessage, 'key' | 'createdDate' | 'reviewStep'>
    > = {
      1: {
        sender: 'Morgan Lee',
        senderRole: 'Business Analyst',
        email: 'morgan@fptsoftware.com',
        message:
          'Tôi đề xuất đưa yêu cầu vào Sprint. CI sẽ chạy Coverity, Black Duck và kiểm thử; lỗi nghiêm trọng sẽ báo Dev/DevSecOps và chặn phát hành. Bạn xác nhận phạm vi này nhé?',
      },
      2: {
        sender: request.requester,
        senderRole: 'Customer',
        email: request.requesterEmail,
        message:
          'Tôi xác nhận. Vui lòng lưu mã commit, kết quả quét/kiểm thử và phiên bản phát hành; lỗi nghiêm trọng phải chặn triển khai.',
      },
      3: {
        sender: 'Morgan Lee',
        senderRole: 'Business Analyst',
        email: 'morgan@fptsoftware.com',
        message:
          'Đã đưa yêu cầu vào Sprint. Nhóm sẽ khắc phục lỗi, kiểm thử và bàn giao bản đạt yêu cầu lên môi trường kiểm thử để bạn nghiệm thu.',
      },
    };

    return {
      ...messages[step],
      key: crypto.randomUUID(),
      createdDate: new Date(),
      reviewStep: step,
    };
  }

  private createAcceptanceMessage(step: AcceptanceSubstep, request: RequestModel): RequestMessage {
    const messages: Record<
      AcceptanceSubstep,
      Omit<RequestMessage, 'key' | 'createdDate' | 'acceptanceStep'>
    > = {
      1: {
        sender: 'Morgan Lee',
        senderRole: 'Business Analyst',
        email: 'morgan@fptsoftware.com',
        message:
          'Bản 2.4.0 đã qua CI, Coverity, Black Duck và kiểm thử QA. Báo cáo đã sẵn sàng trên môi trường kiểm thử để bạn nghiệm thu.',
      },
      2: {
        sender: request.requester,
        senderRole: 'Customer',
        email: request.requesterEmail,
        message:
          'Kết quả tốt. Vui lòng thêm mã commit và môi trường triển khai vào đầu báo cáo để dễ nhận biết phiên bản đã kiểm thử.',
      },
      3: {
        sender: 'Morgan Lee',
        senderRole: 'Business Analyst',
        email: 'morgan@fptsoftware.com',
        message:
          'Đã cập nhật báo cáo, chạy lại các kiểm tra và lưu kết quả vào lịch sử. Mời bạn nghiệm thu lại.',
      },
      4: {
        sender: request.requester,
        senderRole: 'Customer',
        email: request.requesterEmail,
        message:
          'Tôi đã kiểm tra và phê duyệt. Vui lòng triển khai bản 2.4.0 lên môi trường chính thức.',
      },
    };

    return {
      ...messages[step],
      key: crypto.randomUUID(),
      createdDate: new Date(),
      acceptanceStep: step,
    };
  }
}

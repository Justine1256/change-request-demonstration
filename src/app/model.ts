export interface RequestModel {
  requester: string;
  requesterEmail: string;
  project: string;
  category: string;
  priority: string;
  title: string;
  description: string;
  acceptanceCriteria: string;
}

export const MOCK_REQUEST: RequestModel = {
  requester: 'Justine Huynh',
  requesterEmail: 'justine@example.com',
  project: 'Cổng thông tin bán lẻ toàn cầu',
  category: 'Yêu cầu tính năng',
  priority: 'Cao',
  title: 'Bổ sung báo cáo chất lượng phát hành',
  description:
    'Mỗi yêu cầu cần báo cáo CI gồm kết quả Coverity, Black Duck và QA. Lỗi nghiêm trọng phải báo đội phát triển và chặn phát hành; bản đạt yêu cầu được đưa lên môi trường kiểm thử để nghiệm thu.',
  acceptanceCriteria:
    'Báo cáo ghi mã commit, kết quả quét/kiểm thử, phiên bản và môi trường triển khai. Lỗi nghiêm trọng chặn phát hành; lưu kết quả và phê duyệt vào lịch sử.',
};

export interface RequestMessage {
  key: string;
  sender: string;
  senderRole: Role;
  email: string;
  message: string;
  createdDate: Date;
  reviewStep?: ReviewSubstep;
  acceptanceStep?: AcceptanceSubstep;
}

export interface RequestSubmission {
  key: string;
  request: RequestModel;
  submittedAt: Date;
  status: 'Pending Request' | 'Developing' | 'Reviewing' | 'Completed';
  requestHistory: RequestMessage[];
}

export type Role = 'Business Analyst' | 'Customer';
export type ReviewSubstep = 1 | 2 | 3;
export type AcceptanceSubstep = 1 | 2 | 3 | 4;

import { EnquiryController } from "@/controllers/enquiry.controller";

export function POST(request: Request) {
  return EnquiryController.create(request);
}

import { EnquiryModel } from "@/models/enquiry.model";

export const EnquiryController = {
  /** POST /api/enquiries */
  async create(request: Request) {
    const body: unknown = await request.json().catch(() => null);
    const { enquiry, errors } = EnquiryModel.validate(body);
    if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 422 });
    if (!EnquiryModel.canDeliver())
      return Response.json({ message: "Enquiry delivery is not set up." }, { status: 503 });
    const delivered = await EnquiryModel.deliver(enquiry).catch(() => false);
    return delivered
      ? Response.json({ message: "Message sent" }, { status: 201 })
      : Response.json({ message: "The message could not be delivered." }, { status: 502 });
  },
};

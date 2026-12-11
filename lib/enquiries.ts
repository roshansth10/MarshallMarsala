export interface CoutureEnquiryInput {
  fullName: string;
  email: string;
  phone: string;
  consultationType: "In-Atelier Fitting" | "Virtual Styling" | "Couture Enquiry";
  eventMonth: string;
  referencedLooks: string[];
  message: string;
}

export interface CoutureEnquiryRecord extends CoutureEnquiryInput {
  id: string;
  referenceCode: string;
  submittedAt: string;
}

/**
 * Frontend enquiry handler for private bridal appointments and couture requests.
 *
 * Backend Integration Note:
 * Replace this local persistence helper with a POST request to `/api/enquiries`
 * (e.g., Resend, SendGrid, or your CRM webhook) when deploying to production.
 */
export function buildEnquiryRecord(input: CoutureEnquiryInput): CoutureEnquiryRecord {
  const timestamp = new Date();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return {
    ...input,
    id: `${timestamp.getTime()}-${suffix}`,
    referenceCode: `MM-${timestamp.getFullYear().toString().slice(-2)}${String(
      timestamp.getMonth() + 1
    ).padStart(2, "0")}-${suffix}`,
    submittedAt: timestamp.toISOString(),
  };
}

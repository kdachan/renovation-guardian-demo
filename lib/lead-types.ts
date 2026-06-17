export type Lead = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string | null;
  preferred_contact_method: string;
  property_location: string;
  property_type: string;
  usable_area_sqft: number;
  room_count: string;
  has_floor_plan: boolean;
  has_existing_quotation: boolean;
  renovation_scope: string[];
  budget_range: string;
  expected_start_time: string;
  urgency_level: string;
  advisor_needs: string[];
  selected_service: string | null;
  selected_membership: string | null;
  partner_type: string | null;
  status: string;
  lead_score: number;
  notes: string | null;
};

export type LeadFile = {
  id: string;
  created_at: string;
  lead_id: string;
  file_type: string;
  file_name: string;
  file_url: string | null;
};

export type StartFormInput = {
  name: string;
  phone: string;
  email?: string;
  preferredContactMethod: string;
  propertyLocation: string;
  propertyType: string;
  usableAreaSqft: number;
  roomCount: string;
  hasFloorPlan: boolean;
  hasExistingQuotation: boolean;
  renovationScope: string[];
  budgetRange: string;
  expectedStartTime: string;
  urgencyLevel: string;
  advisorNeeds: string[];
  selectedService?: string | null;
  selectedMembership?: string | null;
  partnerType?: string | null;
};

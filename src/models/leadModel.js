import { LEAD_STATUS } from "../constants/leadStatus";
import { PRIORITY } from "../constants/priority";
import { generateId } from "../utils/helpers";

export const createLead = (data = {}) => ({
  id: generateId(),

  company: data.company || "",

  contact: data.contact || "",

  phone: data.phone || "",

  email: data.email || "",

  status: data.status || LEAD_STATUS.NEW,

  priority: data.priority || PRIORITY.MEDIUM,

  followUpDate: data.followUpDate || "",

  remarks: data.remarks || "",

  createdAt: data.createdAt || new Date().toISOString(),

  updatedAt: new Date().toISOString(),
});
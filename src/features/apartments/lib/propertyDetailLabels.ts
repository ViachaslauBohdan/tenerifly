import type { PropertyDetailCopy } from "@/features/apartments/types";

export function getStatusText(status: string, t: PropertyDetailCopy) {
  switch (status) {
    case "available":
      return t.available;
    case "reserved":
      return t.reserved;
    case "rented":
      return t.rented;
    case "sold":
      return t.sold;
    default:
      return status.toUpperCase();
  }
}

export function getStatusColor(status: string) {
  switch (status) {
    case "available":
      return "bg-green-100 text-green-800";
    case "reserved":
      return "bg-yellow-100 text-yellow-800";
    case "rented":
      return "bg-red-100 text-red-800";
    case "sold":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export function getTypeText(_type: string, t: PropertyDetailCopy) {
  return t.rent;
}

export function getTypeColor(_type?: string) {
  return "bg-blue-100 text-blue-800";
}

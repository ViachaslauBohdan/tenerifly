export type Transfer = {
  id: number | string;
  documentId: string;
  title: string;
  slug?: string;
  description: string;
  seats: number;
  price_south_airport: number;
  price_north_airport: number;
  currency: string;
  image?: string;
  images?: Array<{ url: string }>;
  contact?: {
    name?: string;
    email?: string;
    phone?: string;
    whatsapp?: string;
    telegram?: string;
  };
};

export type TransferCardCopy = {
  title: string;
  description: string;
};

export type PassengerCar = {
  title?: string;
  documentId?: string;
  description?: string;
  images?: Array<{ url?: string } | null> | null;
  specifications?: { make?: string; model?: string; seats?: number };
};

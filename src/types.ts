export type AuctionStatus = 'upcoming' | 'live' | 'ended';

export interface AuctionItem {
  id: number;
  title: string;
  description: string;
  category: string;
  estimatedValue: number;
  imageUrl: string;
  auctionHouse: string;
  endDate: string;
  status: AuctionStatus;
}

export enum IceCreamBase {
  Cup = 0,
  CakeCone = 1,
  SugarCone = 2,
  WaffleCone = 3,
}

export enum IceCreamFlavour {
  Vanilla = 0,
  Chocolate = 1,
  Strawberry = 2,
  CookiesAndCream = 3,
  MintChocolateChip = 4,
  CookieDough = 5,
  MooseTracks = 6,
}

export interface FlavourDetails {
  numberOfScoops: number;
  flavour: string;
}

export class PurchaseDetails {
  paymentAmount = 0;
  base: string | null = null;
  flavours: FlavourDetails[] = [];
  userName: number | null = null;
}

export interface PaymentDetails {
  paymentAmount: number;
  base: string;
  flavours: string[];
  userSeqNum: number;
}

export interface IceCreamConfig {
  iceCreamBaseCosts: { [base: string]: number };
  iceCreamScoopCosts: { [scoops: string]: number };
  maxScoops: number;
  apiHeaders: { [header: string]: string };
  users: Array<{
    userSeqNum: number;
    userName: string;
    userId: string;
    userAuthCd: string;
  }>;
}

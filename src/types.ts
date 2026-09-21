export type IntentionType =
  | 'tamanho'
  | 'cor'
  | 'estoque'
  | 'parecido'
  | 'promocao'
  | 'novidade'
  | 'outro';

export type IntentionStatus =
  | 'aguardando_produto'
  | 'produto_disponivel'
  | 'cliente_avisado'
  | 'aguardando_retorno'
  | 'convertida'
  | 'perdida'
  | 'sem_resposta';

export type PriorityLevel = 'alta' | 'media' | 'normal';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  color: string;
  sizes: string[];
  price: number;
  stock: number;
  minStock: number;
  imageUrl: string;
  description: string;
  createdAt: string;
}

export interface PurchaseHistoryItem {
  id: string;
  productId: string;
  productName: string;
  size?: string;
  color?: string;
  price: number;
  date: string;
  recoveredFromIntention?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  createdAt: string;
  consentGiven: boolean;
  purchaseHistory: PurchaseHistoryItem[];
  notes?: string;
}

export interface PurchaseIntention {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  productId: string;
  productName: string;
  productSku: string;
  category: string;
  productImageUrl?: string;
  productPrice: number;
  
  // Specific interest details
  intentionType: IntentionType;
  intentionLabel: string;
  requestedSize?: string;
  requestedColor?: string;
  notes?: string;
  
  priority: PriorityLevel;
  status: IntentionStatus;
  createdAt: string;
  updatedAt: string;
  
  notifiedAt?: string;
  convertedAt?: string;
  conversionValue?: number;
  lostReason?: string;
  notifiedMessage?: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  previousStock: number;
  quantityAdded: number;
  newStock: number;
  date: string;
  matchedIntentionsCount: number;
}

export interface StoreInfo {
  name: string;
  merchantName: string;
  slug: string;
  phone: string;
  category: string;
  city: string;
}

export interface SurveyAnswerData {
  totalMerchants: number;
  lostSalesPct: number; // % que já perdeu vendas por falta de estoque/tamanho/cor
  registersInterestPct: number; // % que registra interesses dos clientes hoje
  wantsNotificationPct: number; // % que gostaria de ser avisado quando o produto chegar
  wouldUsePosPct: number; // % que utilizaria o PÓS
  willingToPayPct: number; // % disposta a pagar mensalidade
  devicePreferencePct: number; // % que prefere dispositivo físico no balcão
}

export interface ActivityLogItem {
  id: string;
  type: 'intention_created' | 'stock_added' | 'customer_notified' | 'sale_converted' | 'status_changed';
  title: string;
  description: string;
  timestamp: string;
  entityId?: string;
  value?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: 'stock_match' | 'new_intention' | 'followup_pending' | 'sale_converted';
  linkView?: string;
  entityId?: string;
}

export interface ProductOpportunity {
  product: Product;
  interestedCount: number;
  readyToNotifyCount: number;
  repressedRevenue: number;
  urgencyScore: number;
}


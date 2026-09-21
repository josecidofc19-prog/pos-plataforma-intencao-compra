import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Product,
  Customer,
  PurchaseIntention,
  StoreInfo,
  StockMovement,
  SurveyAnswerData,
  IntentionStatus,
  PriorityLevel,
  IntentionType,
  ActivityLogItem,
  NotificationItem,
  ProductOpportunity,
} from '../types';
import {
  initialStoreInfo,
  initialProducts,
  initialCustomers,
  initialIntentions,
  initialSurveyData,
  initialActivityLogs,
  initialNotifications,
} from '../data/mockData';

interface StockArrivalAlert {
  product: Product;
  quantityAdded: number;
  matchedIntentions: PurchaseIntention[];
}

export type PeriodFilter = 'today' | '7d' | '30d' | 'all';

interface PosContextType {
  store: StoreInfo;
  setStore: React.Dispatch<React.SetStateAction<StoreInfo>>;
  products: Product[];
  customers: Customer[];
  intentions: PurchaseIntention[];
  stockMovements: StockMovement[];
  surveyData: SurveyAnswerData;
  setSurveyData: React.Dispatch<React.SetStateAction<SurveyAnswerData>>;
  activeView: string;
  setActiveView: (view: string) => void;
  selectedCustomerIdForDetail: string | null;
  setSelectedCustomerIdForDetail: (id: string | null) => void;
  
  // Period filter for analytics and dashboard
  periodFilter: PeriodFilter;
  setPeriodFilter: (filter: PeriodFilter) => void;

  // Stock alert modal
  stockAlert: StockArrivalAlert | null;
  setStockAlert: (alert: StockArrivalAlert | null) => void;
  
  // WhatsApp simulation modal
  activeWhatsAppIntention: PurchaseIntention | null;
  setActiveWhatsAppIntention: (intention: PurchaseIntention | null) => void;
  
  // Notifications & Activity Logs
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  activityLogs: ActivityLogItem[];
  addActivityLog: (log: Omit<ActivityLogItem, 'id' | 'timestamp'>) => void;
  
  // Opportunities & Demand Intelligence
  opportunities: ProductOpportunity[];
  repressedRevenueTotal: number;

  // Actions
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addStock: (productId: string, quantity: number) => { matchedCount: number; product: Product };
  
  registerIntention: (data: {
    productId: string;
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    intentionType: IntentionType;
    intentionLabel: string;
    requestedSize?: string;
    requestedColor?: string;
    notes?: string;
    priority?: PriorityLevel;
  }) => PurchaseIntention;
  
  updateIntentionStatus: (
    intentionId: string,
    status: IntentionStatus,
    extra?: { notifiedMessage?: string; conversionValue?: number; lostReason?: string }
  ) => void;
  
  markIntentionAsConverted: (intentionId: string, customValue?: number) => void;
  deleteIntention: (id: string) => void;
  
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt' | 'purchaseHistory'>) => Customer;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  
  // Demo Helpers
  resetDemoData: () => void;
  runAutomatedDemoStep: (stepNumber: number) => void;
  
  // Metrics calculation
  metrics: {
    activeIntentions: number;
    awaitedProductsCount: number;
    customersToNotifyCount: number;
    recoveredSalesCount: number;
    recoveredSalesTotalValue: number;
    conversionRate: number;
    totalIntentions: number;
    totalStockCount: number;
    readyForDeliveryCount: number;
    productsOutOfStockCount: number;
    repressedRevenueTotal: number;
  };
}

const PosContext = createContext<PosContextType | undefined>(undefined);

const STORAGE_KEYS = {
  STORE: 'pos_store_v2',
  PRODUCTS: 'pos_products_v2',
  CUSTOMERS: 'pos_customers_v2',
  INTENTIONS: 'pos_intentions_v2',
  MOVEMENTS: 'pos_movements_v2',
  SURVEY: 'pos_survey_v2',
  LOGS: 'pos_activity_logs_v2',
  NOTIFS: 'pos_notifications_v2',
};

export const PosProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [store, setStore] = useState<StoreInfo>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STORE);
    return saved ? JSON.parse(saved) : initialStoreInfo;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
    return saved ? JSON.parse(saved) : initialCustomers;
  });

  const [intentions, setIntentions] = useState<PurchaseIntention[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.INTENTIONS);
    return saved ? JSON.parse(saved) : initialIntentions;
  });

  const [stockMovements, setStockMovements] = useState<StockMovement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MOVEMENTS);
    return saved ? JSON.parse(saved) : [];
  });

  const [surveyData, setSurveyData] = useState<SurveyAnswerData>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SURVEY);
    return saved ? JSON.parse(saved) : initialSurveyData;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LOGS);
    return saved ? JSON.parse(saved) : initialActivityLogs;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFS);
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [activeView, setActiveView] = useState<string>('dashboard');
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');
  const [selectedCustomerIdForDetail, setSelectedCustomerIdForDetail] = useState<string | null>(null);
  const [stockAlert, setStockAlert] = useState<StockArrivalAlert | null>(null);
  const [activeWhatsAppIntention, setActiveWhatsAppIntention] = useState<PurchaseIntention | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STORE, JSON.stringify(store));
  }, [store]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INTENTIONS, JSON.stringify(intentions));
  }, [intentions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify(stockMovements));
  }, [stockMovements]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SURVEY, JSON.stringify(surveyData));
  }, [surveyData]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFS, JSON.stringify(notifications));
  }, [notifications]);

  // Activity Log Helper
  const addActivityLog = (log: Omit<ActivityLogItem, 'id' | 'timestamp'>) => {
    const newLog: ActivityLogItem = {
      ...log,
      id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    setActivityLogs((prev) => [newLog, ...prev.slice(0, 49)]); // keep last 50
  };

  // Notification Helpers
  const addNotification = (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  // Product Actions
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Stock Addition & Match Detector
  const addStock = (productId: string, quantity: number) => {
    const targetProduct = products.find((p) => p.id === productId);
    if (!targetProduct) return { matchedCount: 0, product: {} as Product };

    const previousStock = targetProduct.stock;
    const newStock = previousStock + quantity;

    // Update product stock
    const updatedProduct = { ...targetProduct, stock: newStock };
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? updatedProduct : p))
    );

    // Find intentions waiting for this product
    const matchingIntentions = intentions.filter(
      (int) =>
        int.productId === productId &&
        (int.status === 'aguardando_produto' || int.status === 'sem_resposta')
    );

    // If stock is now available, auto-upgrade status to 'produto_disponivel'
    if (newStock > 0 && matchingIntentions.length > 0) {
      setIntentions((prev) =>
        prev.map((int) => {
          if (
            int.productId === productId &&
            (int.status === 'aguardando_produto' || int.status === 'sem_resposta')
          ) {
            return {
              ...int,
              status: 'produto_disponivel',
              updatedAt: new Date().toISOString(),
            };
          }
          return int;
        })
      );
    }

    // Record stock movement
    const movement: StockMovement = {
      id: `mov-${Date.now()}`,
      productId,
      productName: targetProduct.name,
      previousStock,
      quantityAdded: quantity,
      newStock,
      date: new Date().toISOString(),
      matchedIntentionsCount: matchingIntentions.length,
    };
    setStockMovements((prev) => [movement, ...prev]);

    // Record activity log
    addActivityLog({
      type: 'stock_added',
      title: `Entrada de Estoque (+${quantity} un)`,
      description: `${targetProduct.name}: estoque atualizado para ${newStock} un. ${matchingIntentions.length > 0 ? `${matchingIntentions.length} clientes prontos para serem avisados!` : ''}`,
      entityId: productId,
    });

    // Trigger stock alert modal for lojista
    if (matchingIntentions.length > 0) {
      setStockAlert({
        product: updatedProduct,
        quantityAdded: quantity,
        matchedIntentions: matchingIntentions,
      });

      addNotification({
        title: `Estoque liberou ${matchingIntentions.length} ${matchingIntentions.length === 1 ? 'cliente' : 'clientes'}!`,
        description: `${targetProduct.name} recebeu ${quantity} unidades. Envie mensagens via WhatsApp para recuperar a venda.`,
        type: 'stock_match',
        linkView: 'intentions',
        entityId: productId,
      });
    }

    return { matchedCount: matchingIntentions.length, product: updatedProduct };
  };

  // Customer Management
  const addCustomer = (customerData: Omit<Customer, 'id' | 'createdAt' | 'purchaseHistory'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: `cust-${Date.now()}`,
      createdAt: new Date().toISOString(),
      purchaseHistory: [],
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    return newCustomer;
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  // Intention Registration (Public or In-Store)
  const registerIntention = (data: {
    productId: string;
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    intentionType: IntentionType;
    intentionLabel: string;
    requestedSize?: string;
    requestedColor?: string;
    notes?: string;
    priority?: PriorityLevel;
  }) => {
    const product = products.find((p) => p.id === data.productId);
    const cleanPhone = data.customerPhone.trim();

    // Check if customer exists or create new
    let existingCustomer = customers.find(
      (c) => c.phone.replace(/\D/g, '') === cleanPhone.replace(/\D/g, '')
    );

    let customerId = existingCustomer?.id;

    if (!existingCustomer) {
      const createdCustomer: Customer = {
        id: `cust-${Date.now()}`,
        name: data.customerName.trim(),
        phone: cleanPhone,
        email: data.customerEmail?.trim(),
        createdAt: new Date().toISOString(),
        consentGiven: true,
        purchaseHistory: [],
        notes: `Cadastrado via PÓS com interesse em ${product ? product.name : 'produto'}.`,
      };
      setCustomers((prev) => [createdCustomer, ...prev]);
      customerId = createdCustomer.id;
    }

    const hasStock = product && product.stock > 0;
    const initialStatus: IntentionStatus = hasStock
      ? 'produto_disponivel'
      : 'aguardando_produto';

    const newIntention: PurchaseIntention = {
      id: `int-${Date.now()}`,
      customerId: customerId || `cust-${Date.now()}`,
      customerName: data.customerName.trim(),
      customerPhone: cleanPhone,
      customerEmail: data.customerEmail?.trim(),
      productId: data.productId,
      productName: product ? product.name : 'Produto',
      productSku: product ? product.sku : 'SKU-00',
      category: product ? product.category : 'Geral',
      productPrice: product ? product.price : 0,
      productImageUrl: product?.imageUrl,
      intentionType: data.intentionType,
      intentionLabel: data.intentionLabel,
      requestedSize: data.requestedSize,
      requestedColor: data.requestedColor,
      notes: data.notes,
      priority: data.priority || (hasStock ? 'alta' : 'media'),
      status: initialStatus,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setIntentions((prev) => [newIntention, ...prev]);

    // Record Activity
    addActivityLog({
      type: 'intention_created',
      title: 'Nova Intenção Registrada',
      description: `${data.customerName.trim()} registrou interesse em ${product ? product.name : 'produto'}${data.requestedSize ? ` (Tam: ${data.requestedSize})` : ''}`,
      entityId: newIntention.id,
      value: product ? product.price : 0,
    });

    addNotification({
      title: `Novo interesse: ${data.customerName.trim()}`,
      description: `Procurou ${product ? product.name : 'produto'}. ${hasStock ? 'Produto já disponível em estoque!' : 'Aguardando reposição de estoque.'}`,
      type: 'new_intention',
      linkView: 'intentions',
      entityId: newIntention.id,
    });

    return newIntention;
  };

  const updateIntentionStatus = (
    intentionId: string,
    status: IntentionStatus,
    extra?: { notifiedMessage?: string; conversionValue?: number; lostReason?: string }
  ) => {
    setIntentions((prev) =>
      prev.map((item) => {
        if (item.id === intentionId) {
          const now = new Date().toISOString();
          const updatedItem = {
            ...item,
            status,
            updatedAt: now,
            notifiedAt: status === 'cliente_avisado' ? now : item.notifiedAt,
            notifiedMessage: extra?.notifiedMessage || item.notifiedMessage,
            convertedAt: status === 'convertida' ? now : item.convertedAt,
            conversionValue: extra?.conversionValue ?? (status === 'convertida' ? item.productPrice : item.conversionValue),
            lostReason: extra?.lostReason || item.lostReason,
          };

          if (status === 'cliente_avisado') {
            addActivityLog({
              type: 'customer_notified',
              title: 'Cliente Avisado no WhatsApp',
              description: `${item.customerName} contatado sobre ${item.productName}`,
              entityId: item.id,
            });
          }

          return updatedItem;
        }
        return item;
      })
    );
  };

  const markIntentionAsConverted = (intentionId: string, customValue?: number) => {
    const intention = intentions.find((i) => i.id === intentionId);
    if (!intention) return;

    const value = customValue || intention.productPrice;

    // Update intention
    updateIntentionStatus(intentionId, 'convertida', { conversionValue: value });

    // Register activity log
    addActivityLog({
      type: 'sale_converted',
      title: 'Venda Recuperada!',
      description: `${intention.customerName} comprou ${intention.productName} (+R$ ${value.toFixed(2)})`,
      entityId: intentionId,
      value: value,
    });

    addNotification({
      title: `Venda Recuperada: +R$ ${value.toFixed(2)}`,
      description: `${intention.customerName} concluiu a compra de ${intention.productName} após aviso.`,
      type: 'sale_converted',
      linkView: 'dashboard',
      entityId: intentionId,
    });

    // Also register in customer's purchase history as recovered purchase
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === intention.customerId) {
          const newPurchase = {
            id: `purch-${Date.now()}`,
            productId: intention.productId,
            productName: intention.productName,
            size: intention.requestedSize,
            color: intention.requestedColor,
            price: value,
            date: new Date().toISOString().split('T')[0],
            recoveredFromIntention: true,
          };
          return {
            ...c,
            purchaseHistory: [newPurchase, ...c.purchaseHistory],
          };
        }
        return c;
      })
    );
  };

  const deleteIntention = (id: string) => {
    setIntentions((prev) => prev.filter((i) => i.id !== id));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.STORE);
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.CUSTOMERS);
    localStorage.removeItem(STORAGE_KEYS.INTENTIONS);
    localStorage.removeItem(STORAGE_KEYS.MOVEMENTS);
    localStorage.removeItem(STORAGE_KEYS.SURVEY);
    localStorage.removeItem(STORAGE_KEYS.LOGS);
    localStorage.removeItem(STORAGE_KEYS.NOTIFS);
    setStore(initialStoreInfo);
    setProducts(initialProducts);
    setCustomers(initialCustomers);
    setIntentions(initialIntentions);
    setStockMovements([]);
    setSurveyData(initialSurveyData);
    setActivityLogs(initialActivityLogs);
    setNotifications(initialNotifications);
    setStockAlert(null);
    setActiveWhatsAppIntention(null);
  };

  // Automated presentation demo step runner
  const runAutomatedDemoStep = (stepNumber: number) => {
    if (stepNumber === 1) {
      // Step 1: Customer registers intention for Jaqueta Jeans Preta
      setActiveView('public_interest');
    } else if (stepNumber === 2) {
      // Step 2: Merchant checks dashboard and sees waiting customers
      setActiveView('intentions');
    } else if (stepNumber === 3) {
      // Step 3: Stock arrives (+10 Jaqueta Jeans Preta)
      setActiveView('stock');
      addStock('prod-1', 10);
    } else if (stepNumber === 4) {
      // Step 4: Notify customer João Silva via simulated WhatsApp
      const joaoIntention = intentions.find((i) => i.id === 'int-1') || intentions[0];
      if (joaoIntention) {
        setActiveWhatsAppIntention(joaoIntention);
      }
    } else if (stepNumber === 5) {
      // Step 5: Convert sale
      const joaoIntention = intentions.find((i) => i.id === 'int-1') || intentions[0];
      if (joaoIntention) {
        markIntentionAsConverted(joaoIntention.id);
        setActiveView('dashboard');
      }
    }
  };

  // Opportunities & Demand Intelligence
  const opportunities = useMemo(() => {
    return products.map((product) => {
      const productIntentions = intentions.filter((i) => i.productId === product.id);
      const activeInts = productIntentions.filter(
        (i) => i.status === 'aguardando_produto' || i.status === 'produto_disponivel' || i.status === 'cliente_avisado' || i.status === 'aguardando_retorno'
      );
      const readyToNotify = productIntentions.filter((i) => i.status === 'produto_disponivel').length;
      const waitingStock = productIntentions.filter((i) => i.status === 'aguardando_produto').length;
      
      const repressedRevenue = waitingStock * product.price;
      const urgencyScore = (waitingStock * 3) + (readyToNotify * 2) + (product.stock === 0 ? 5 : 0);

      return {
        product,
        interestedCount: activeInts.length,
        readyToNotifyCount: readyToNotify,
        repressedRevenue,
        urgencyScore,
      };
    }).sort((a, b) => b.urgencyScore - a.urgencyScore);
  }, [products, intentions]);

  const repressedRevenueTotal = useMemo(() => {
    return opportunities.reduce((acc, curr) => acc + curr.repressedRevenue, 0);
  }, [opportunities]);

  // Derived Metrics
  const activeIntentions = intentions.filter(
    (i) =>
      i.status === 'aguardando_produto' ||
      i.status === 'produto_disponivel' ||
      i.status === 'cliente_avisado' ||
      i.status === 'aguardando_retorno'
  ).length;

  const awaitedProductsSet = new Set(
    intentions
      .filter((i) => i.status === 'aguardando_produto')
      .map((i) => i.productId)
  );
  const awaitedProductsCount = awaitedProductsSet.size;

  const customersToNotifyCount = intentions.filter(
    (i) => i.status === 'produto_disponivel'
  ).length;

  const convertedIntentions = intentions.filter((i) => i.status === 'convertida');
  const recoveredSalesCount = convertedIntentions.length;
  const recoveredSalesTotalValue = convertedIntentions.reduce(
    (acc, curr) => acc + (curr.conversionValue || curr.productPrice),
    0
  );

  const totalClosed = intentions.filter(
    (i) => i.status === 'convertida' || i.status === 'perdida'
  ).length;

  const conversionRate =
    totalClosed > 0
      ? Math.round((recoveredSalesCount / totalClosed) * 100)
      : Math.round((recoveredSalesCount / (intentions.length || 1)) * 100);

  const totalStockCount = products.reduce((acc, curr) => acc + curr.stock, 0);
  const productsOutOfStockCount = products.filter((p) => p.stock === 0).length;

  const metrics = {
    activeIntentions: activeIntentions || 0,
    awaitedProductsCount: awaitedProductsCount || 0,
    customersToNotifyCount: customersToNotifyCount || 0,
    recoveredSalesCount: recoveredSalesCount || 0,
    recoveredSalesTotalValue,
    conversionRate: conversionRate || 0,
    totalIntentions: intentions.length,
    totalStockCount,
    readyForDeliveryCount: customersToNotifyCount,
    productsOutOfStockCount,
    repressedRevenueTotal,
  };

  return (
    <PosContext.Provider
      value={{
        store,
        setStore,
        products,
        customers,
        intentions,
        stockMovements,
        surveyData,
        setSurveyData,
        activeView,
        setActiveView,
        periodFilter,
        setPeriodFilter,
        selectedCustomerIdForDetail,
        setSelectedCustomerIdForDetail,
        stockAlert,
        setStockAlert,
        activeWhatsAppIntention,
        setActiveWhatsAppIntention,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        activityLogs,
        addActivityLog,
        opportunities,
        repressedRevenueTotal,
        addProduct,
        updateProduct,
        deleteProduct,
        addStock,
        registerIntention,
        updateIntentionStatus,
        markIntentionAsConverted,
        deleteIntention,
        addCustomer,
        updateCustomer,
        resetDemoData,
        runAutomatedDemoStep,
        metrics,
      }}
    >
      {children}
    </PosContext.Provider>
  );
};

export const usePos = () => {
  const context = useContext(PosContext);
  if (!context) {
    throw new Error('usePos must be used within a PosProvider');
  }
  return context;
};


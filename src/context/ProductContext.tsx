import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  ACCENTS,
  COLORWAYS,
  UNIT_PRICE,
  type AccentId,
  type ColorwayId,
  type ShoeSize,
} from '../data/product';

export interface CartItem {
  id: string;
  colorwayId: ColorwayId;
  accentId: AccentId;
  size: ShoeSize;
  energyReturn: number;
  cushionFirmness: number;
  laceTension: number;
  emblemFinish: number;
  quantity: number;
  unitPrice: number;
}

interface ProductContextValue {
  colorwayId: ColorwayId;
  setColorwayId: (id: ColorwayId) => void;
  accentId: AccentId;
  setAccentId: (id: AccentId) => void;
  size: ShoeSize;
  setSize: (size: ShoeSize) => void;
  energyReturn: number;
  setEnergyReturn: (val: number) => void;
  cushionFirmness: number;
  setCushionFirmness: (val: number) => void;
  emblemFinish: number;
  setEmblemFinish: (val: number) => void;
  laceTension: number;
  setLaceTension: (val: number) => void;
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToBag: () => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  selectedColorway: (typeof COLORWAYS)[number];
  selectedAccent: (typeof ACCENTS)[number];
}

const ProductContext = createContext<ProductContextValue | null>(null);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [colorwayId, setColorwayId] = useState<ColorwayId>('tangerine');
  const [accentId, setAccentId] = useState<AccentId>('pure-white');
  const [size, setSize] = useState<ShoeSize>(9);
  const [energyReturn, setEnergyReturn] = useState(78);
  const [cushionFirmness, setCushionFirmness] = useState(62);
  const [emblemFinish, setEmblemFinish] = useState(85);
  const [laceTension, setLaceTension] = useState(55);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const selectedColorway = useMemo(
    () => COLORWAYS.find((c) => c.id === colorwayId) ?? COLORWAYS[0],
    [colorwayId]
  );

  const selectedAccent = useMemo(
    () => ACCENTS.find((a) => a.id === accentId) ?? ACCENTS[0],
    [accentId]
  );

  const addToBag = () => {
    const key = `${colorwayId}-${accentId}-${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === key);
      if (existing) {
        return prev.map((item) =>
          item.id === key
            ? {
                ...item,
                quantity: item.quantity + 1,
                energyReturn,
                cushionFirmness,
                laceTension,
                emblemFinish,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          id: key,
          colorwayId,
          accentId,
          size,
          energyReturn,
          cushionFirmness,
          laceTension,
          emblemFinish,
          quantity: 1,
          unitPrice: UNIT_PRICE,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  return (
    <ProductContext.Provider
      value={{
        colorwayId,
        setColorwayId,
        accentId,
        setAccentId,
        size,
        setSize,
        energyReturn,
        setEnergyReturn,
        cushionFirmness,
        setCushionFirmness,
        emblemFinish,
        setEmblemFinish,
        laceTension,
        setLaceTension,
        cart,
        cartCount,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        addToBag,
        updateQuantity,
        removeItem,
        clearCart,
        selectedColorway,
        selectedAccent,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProduct() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProduct must be used within ProductProvider');
  return ctx;
}

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { fetchPiconFormats, type PiconFormat } from "./cms";

export const DEFAULT_FORMATS: PiconFormat[] = [
  {
    id: 1,
    title: "9 × 13 cm",
    dimensions: "9 × 13 cm",
    priceXof: 300,
    description: "",
    category: "Tirages standard",
    frameNote: "",
    order: 1,
  },
  {
    id: 2,
    title: "10 × 15 cm",
    dimensions: "10 × 15 cm",
    priceXof: 300,
    description: "",
    category: "Tirages standard",
    frameNote: "",
    order: 2,
  },
  {
    id: 3,
    title: "13 × 18 cm",
    dimensions: "13 × 18 cm",
    priceXof: 300,
    description: "",
    category: "Tirages standard",
    frameNote: "",
    order: 3,
  },
  {
    id: 4,
    title: "15 × 21 cm",
    dimensions: "15 × 21 cm",
    priceXof: 500,
    description: "",
    category: "Tirages standard",
    frameNote: "",
    order: 4,
  },
  {
    id: 5,
    title: "20 × 25 cm",
    dimensions: "20 × 25 cm",
    priceXof: 1000,
    description: "",
    category: "Formats à encadrer",
    frameNote: "Cadre disponible : 2 000 FCFA",
    order: 5,
  },
  {
    id: 6,
    title: "20 × 30 cm",
    dimensions: "20 × 30 cm",
    priceXof: 1000,
    description: "",
    category: "Formats à encadrer",
    frameNote: "Cadre disponible : 2 000 FCFA",
    order: 6,
  },
  {
    id: 7,
    title: "24 × 30 cm",
    dimensions: "24 × 30 cm",
    priceXof: 1000,
    description: "",
    category: "Formats à encadrer",
    frameNote: "Cadre disponible : 2 000 FCFA",
    order: 7,
  },
  {
    id: 8,
    title: "30 × 40 cm",
    dimensions: "30 × 40 cm",
    priceXof: 1200,
    description: "",
    category: "Grands formats",
    frameNote: "Cadre disponible : 3 000 FCFA",
    order: 8,
  },
  {
    id: 9,
    title: "30 × 45 cm",
    dimensions: "30 × 45 cm",
    priceXof: 1200,
    description: "",
    category: "Grands formats",
    frameNote: "Cadre disponible : 3 000 FCFA",
    order: 9,
  },
  {
    id: 10,
    title: "40 × 50 cm",
    dimensions: "40 × 50 cm",
    priceXof: 2500,
    description: "",
    category: "Formats galerie",
    frameNote: "Cadre disponible : 12 500 à 17 000 FCFA",
    order: 10,
  },
  {
    id: 11,
    title: "50 × 60 cm",
    dimensions: "50 × 60 cm",
    priceXof: 3000,
    description: "",
    category: "Formats galerie",
    frameNote: "Cadre disponible : 12 500 à 17 000 FCFA",
    order: 11,
  },
];

export function formatXof(value: number) {
  return `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;
}

const FormatContext = createContext<PiconFormat[]>(DEFAULT_FORMATS);

export function FormatProvider({
  initialFormats,
  children,
}: {
  initialFormats?: PiconFormat[];
  children: ReactNode;
}) {
  const [formats, setFormats] = useState(
    initialFormats?.length ? initialFormats : DEFAULT_FORMATS
  );
  useEffect(() => {
    let active = true;
    fetchPiconFormats()
      .then(items => {
        if (active && items.length) setFormats(items);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);
  return (
    <FormatContext.Provider value={formats}>{children}</FormatContext.Provider>
  );
}

export function usePiconFormats() {
  return useContext(FormatContext);
}

import { useState, useEffect } from "react";
import {
  collection, doc, getDocs, getDoc, addDoc, updateDoc,
  deleteDoc, query, orderBy, onSnapshot, setDoc, where, limit
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Product, Banner, GalleryItem, Order, SiteSettings } from "@/types";
import { DEFAULT_SETTINGS } from "@/types";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q,
      snap => {
        setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
      },
      _err => { /* Firebase unavailable – demo data shown via component fallback */ }
    );
    return unsub;
  }, []);

  return { products, loading };
}

export function useFeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const q = query(
          collection(db, "products"),
          where("featured", "==", true),
          orderBy("createdAt", "desc"),
          limit(8)
        );
        const snap = await getDocs(q);
        if (!cancelled) {
          setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
        }
      } catch {
        // Firebase unavailable - demo data shown via component fallback
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  return { products, loading };
}

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) { setLoading(false); return; }
    setLoading(true);
    getDoc(doc(db, "products", id))
      .then(d => {
        if (d.exists()) setProduct({ id: d.id, ...d.data() } as Product);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  return { product, loading };
}

export async function addProduct(data: Omit<Product, "id">) {
  return addDoc(collection(db, "products"), data);
}

export async function updateProduct(id: string, data: Partial<Product>) {
  return updateDoc(doc(db, "products", id), data);
}

export async function deleteProduct(id: string) {
  return deleteDoc(doc(db, "products", id));
}

export function useBanners() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "banners"), orderBy("order", "asc"));
    const unsub = onSnapshot(q,
      snap => {
        setBanners(snap.docs.map(d => ({ id: d.id, ...d.data() } as Banner)));
      },
      _err => { /* Firebase unavailable */ }
    );
    return unsub;
  }, []);

  return { banners, loading };
}

export function useActiveBanners() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const q = query(
          collection(db, "banners"),
          where("active", "==", true),
          orderBy("order", "asc")
        );
        const snap = await getDocs(q);
        if (!cancelled) {
          setBanners(snap.docs.map(d => ({ id: d.id, ...d.data() } as Banner)));
        }
      } catch {
        // Firebase unavailable - demo data shown via component fallback
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  return { banners, loading };
}

export async function addBanner(data: Omit<Banner, "id">) {
  return addDoc(collection(db, "banners"), data);
}

export async function updateBanner(id: string, data: Partial<Banner>) {
  return updateDoc(doc(db, "banners", id), data);
}

export async function deleteBanner(id: string) {
  return deleteDoc(doc(db, "banners", id));
}

export function useGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "gallery"), orderBy("order", "asc"));
    const unsub = onSnapshot(q,
      snap => {
        setItems(snap.docs.map(d => ({ id: d.id, ...d.data() } as GalleryItem)));
      },
      _err => { /* Firebase unavailable */ }
    );
    return unsub;
  }, []);

  return { items, loading };
}

export async function addGalleryItem(data: Omit<GalleryItem, "id">) {
  return addDoc(collection(db, "gallery"), data);
}

export async function updateGalleryItem(id: string, data: Partial<GalleryItem>) {
  return updateDoc(doc(db, "gallery", id), data);
}

export async function deleteGalleryItem(id: string) {
  return deleteDoc(doc(db, "gallery", id));
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q,
      snap => {
        setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() } as Order)));
      },
      _err => { /* Firebase unavailable */ }
    );
    return unsub;
  }, []);

  return { orders, loading };
}

export async function placeOrder(data: Omit<Order, "id">) {
  return addDoc(collection(db, "orders"), data);
}

export async function updateOrderStatus(id: string, status: Order["status"]) {
  return updateDoc(doc(db, "orders", id), { status });
}

export async function deleteOrder(id: string) {
  return deleteDoc(doc(db, "orders", id));
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", "main"),
      d => {
        if (d.exists()) {
          setSettings({ ...DEFAULT_SETTINGS, ...d.data() } as SiteSettings);
        }
      },
      _err => { /* Firebase unavailable - using DEFAULT_SETTINGS */ }
    );
    return unsub;
  }, []);

  return { settings, loading };
}

export async function saveSiteSettings(data: Partial<SiteSettings>) {
  return setDoc(doc(db, "settings", "main"), data, { merge: true });
}

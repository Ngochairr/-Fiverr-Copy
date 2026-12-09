import { gigs as demoGigs, type Gig } from './data';

const API_BASE = (process.env.CYBERSOFT_API_URL || 'https://fiverrnew.cybersoft.edu.vn').replace(/\/$/, '');
const CYBERSOFT_TOKEN = process.env.CYBERSOFT_TOKEN || '';

function headers(extra: Record<string, string> = {}): Record<string, string> {
  return { ...(CYBERSOFT_TOKEN ? { tokenCybersoft: CYBERSOFT_TOKEN } : {}), ...extra };
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: headers({ ...((init.headers || {}) as Record<string, string>), ...(init.body ? { 'Content-Type': 'application/json' } : {}) }),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`CyberSoft API request failed (${response.status})`);
  return response.json() as Promise<T>;
}

// The API returns a few different envelope shapes depending on the endpoint.
function unwrap(value: any): any[] {
  const data = value?.content ?? value?.data ?? value?.result ?? value;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.content)) return data.content;
  return data ? [data] : [];
}

function toGig(item: any, index: number): Gig {
  const id = String(item?.id ?? item?.maCongViec ?? index + 1);
  const price = Number(item?.giaTien ?? item?.price ?? 0);
  const title = item?.tenCongViec ?? item?.title ?? 'Freelance service';
  const image = item?.hinhAnh ?? item?.image ?? demoGigs[index % demoGigs.length].image;
  return {
    id, title,
    seller: item?.tenNguoiTao ?? item?.nguoiTao?.name ?? item?.seller ?? 'Fiverr freelancer',
    level: item?.level ?? 'Freelancer',
    rating: Number(item?.saoCongViec ?? item?.danhGia ?? item?.rating ?? 5),
    reviews: Number(item?.soLuongDanhGia ?? item?.reviews ?? 0),
    price: Number.isFinite(price) ? price : 0,
    category: item?.tenLoaiCongViec ?? item?.tenChiTietLoai ?? item?.category ?? 'Other services',
    image: typeof image === 'string' && image.trim() ? image : demoGigs[index % demoGigs.length].image,
    avatar: item?.avatar ?? item?.nguoiTao?.avatar ?? demoGigs[index % demoGigs.length].avatar,
    location: item?.viTri ?? item?.location ?? 'Online',
    description: item?.moTa ?? item?.description ?? 'Contact the freelancer to discuss your project requirements.',
  };
}

export async function getGigs(keyword = ''): Promise<Gig[]> {
  try {
    const query = new URLSearchParams({ pageIndex: '1', pageSize: '20', keyword });
    const payload = await request<unknown>(`/api/cong-viec/phan-trang-tim-kiem?${query}`);
    const items = unwrap(payload);
    return items.map(toGig);
  } catch (error) {
    console.warn('Could not load gigs from CyberSoft API; using demo data.', error);
    const q = keyword.toLowerCase();
    return demoGigs.filter(g => !q || `${g.title} ${g.category} ${g.seller}`.toLowerCase().includes(q));
  }
}

export async function getGigById(id: string): Promise<Gig | undefined> {
  try {
    const payload = await request<unknown>(`/api/cong-viec/lay-cong-viec-chi-tiet/${encodeURIComponent(id)}`);
    const item = unwrap(payload)[0];
    if (item) return toGig(item, 0);
  } catch (error) {
    console.warn('Could not load gig detail from CyberSoft API; using demo data.', error);
  }
  return demoGigs.find(g => g.id === id);
}

export async function getCategories(): Promise<string[]> {
  try {
    const payload = await request<unknown>('/api/cong-viec/lay-menu-loai-cong-viec');
    const categories = unwrap(payload).map((item: any) => item?.tenLoaiCongViec ?? item?.name).filter(Boolean);
    if (categories.length) return categories;
  } catch (error) {
    console.warn('Could not load categories from CyberSoft API; using demo categories.', error);
  }
  const { categories } = await import('./data');
  return categories;
}


export const config = {
  baseUrl: process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL || 'https://ophim1.com',
  publicBaseUrl: process.env.NEXT_PUBLIC_BASE_URL || 'https://ophim1.com',
  imgUrl: process.env.IMG_URL || 'https://img.ophim.live/uploads/movies/',
  
  // API endpoints
  api: {
    movies: (type, page = 1) => `${config.baseUrl}/v1/api/danh-sach/${type}?page=${page}`,
    movieDetail: (slug) => `${config.baseUrl}/v1/api/phim/${slug}`,
    categories: () => `${config.baseUrl}/v1/api/the-loai`,
    countries: () => `${config.baseUrl}/v1/api/quoc-gia`,
    years: () => `${config.baseUrl}/v1/api/nam-phat-hanh`,
    search: (keyword, page = 1) => `${config.baseUrl}/v1/api/tim-kiem?keyword=${keyword}&page=${page}`,
    categoryMovies: (slug, page = 1) => `${config.baseUrl}/v1/api/the-loai/${slug}?page=${page}`,
    countryMovies: (slug, page = 1) => `${config.baseUrl}/v1/api/quoc-gia/${slug}?page=${page}`,
  }
};

// Helper functions
export async function getCategoryName(slug) {
  try {
    const res = await fetch(config.api.categories());
    const data = await res.json();
    const category = data.data?.items?.find(item => item.slug === slug);
    return category?.name || slug;
  } catch {
    return slug;
  }
}

export async function getCountryName(slug) {
  try {
    const res = await fetch(config.api.countries());
    const data = await res.json();
    const country = data.data?.items?.find(item => item.slug === slug);
    return country?.name || slug;
  } catch {
    return slug;
  }
}
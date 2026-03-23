
const BASE_URL = 'https://dummyjson.com/products';

export async function fetchProducts(page, limit) {
  const skip = (page - 1) * limit;
  const url = `${BASE_URL}?limit=${limit}&skip=${skip}&select=id,title,description,price,rating,stock,brand,category,thumbnail`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();
  return data;    
}

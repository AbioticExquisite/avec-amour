import { db } from '#lib/server/db.js'

export async function load({ url }) {
    let sql = 'SELECT * FROM `products` WHERE 1 = 1';
    const values = [];

    const q = url.searchParams.get('q');

    if (q) {
        sql += ' AND `name` LIKE ?';
        values.push('%' + q + '%');
    }

    const category = url.searchParams.get('category');
    const sort = url.searchParams.get('sort');

    if (category) {
        sql += ' AND `category_id` = ?'
        values.push(category);
    }

   const [products] = await db.query(sql, values);
   const [categories] = await db.query('SELECT * FROM `categories`');
    return { products, categories, q, category, sort };
}

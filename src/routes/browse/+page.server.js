import { db } from '#lib/server/db.js'

export async function load({ url }) {
    let sql = 'SELECT * FROM `products` WHERE 1 = 1';
    const values = [];

    const q = url.searchParams.get('q');

    if (q) {
        sql += ' AND `name` LIKE ?';
        values.push('%' + q + '%');
    }

   const [products] = await db.query(sql, values);
    return { products, q };
}

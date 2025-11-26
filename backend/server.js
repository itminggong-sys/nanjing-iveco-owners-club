import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Database Connection
const pool = new Pool({
  user: process.env.DB_USER || 'admin',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'iveco_owners_club',
  password: process.env.DB_PASSWORD || 'iveco_secret',
  port: parseInt(process.env.DB_PORT || '5432'),
});

// Helper for query execution
const query = async (text, params) => {
  try {
    const res = await pool.query(text, params);
    return res;
  } catch (err) {
    console.error('Database query error:', err);
    throw err;
  }
};

// --- HELPER: Map Snake_Case DB -> CamelCase Frontend ---
const toCamelCase = (row) => {
    const newRow = {};
    for (const key in row) {
        if (key === 'image_url') newRow.imageUrl = row[key];
        else if (key === 'price_range') newRow.priceRange = row[key];
        else if (key === 'service_hours') newRow.serviceHours = row[key];
        else if (key === 'display_order') newRow.order = row[key];
        else if (key === 'link_url') newRow.linkUrl = row[key];
        else if (key === 'created_at') newRow.createdAt = row[key];
        else if (key === 'user_id') newRow.userId = row[key];
        else if (key === 'plate_number') newRow.plateNumber = row[key];
        else if (key === 'model_name') newRow.modelName = row[key];
        else if (key === 'purchase_date') newRow.purchaseDate = row[key];
        else if (key === 'product_name') newRow.productName = row[key];
        else if (key === 'product_image') newRow.productImage = row[key];
        else if (key === 'total_points') newRow.totalPoints = row[key];
        else if (key === 'product_id') newRow.productId = row[key];
        else if (key === 'specs_power') {
             if (!newRow.specs) newRow.specs = {};
             newRow.specs.power = row[key];
        }
        else if (key === 'specs_torque') {
             if (!newRow.specs) newRow.specs = {};
             newRow.specs.torque = row[key];
        }
        else if (key === 'specs_seats') {
             if (!newRow.specs) newRow.specs = {};
             newRow.specs.seats = row[key];
        }
        // PostgreSQL might return null for arrays if empty in some versions/drivers, ensure []
        else if ((key === 'tags' || key === 'features') && row[key] === null) {
             newRow[key] = [];
        }
        else if (!['specs_power', 'specs_torque', 'specs_seats'].includes(key)) {
            newRow[key] = row[key];
        }
    }
    
    // Ensure specs object exists for vehicles
    if (row.specs_power && !newRow.specs) {
        newRow.specs = {
            power: row.specs_power,
            torque: row.specs_torque,
            seats: row.specs_seats
        }
    }
    return newRow;
};

// --- ROUTES ---

// Health Check
app.get('/api/health', async (req, res) => {
    try {
        await query('SELECT 1');
        res.json({ status: 'ok', db: 'connected' });
    } catch(e) {
        res.status(503).json({ status: 'error', db: 'disconnected' });
    }
});

// --- AUTH ---
app.post('/api/register', async (req, res) => {
    const { username, password, email } = req.body;
    try {
        // Check if user exists
        const check = await query('SELECT * FROM users WHERE username = $1', [username]);
        if (check.rows.length > 0) {
            return res.status(400).json({ error: '用户名已存在' });
        }
        const { rows } = await query(
            'INSERT INTO users (username, password, email) VALUES ($1, $2, $3) RETURNING id, username, role, points',
            [username, password, email]
        );
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const { rows } = await query('SELECT * FROM users WHERE username = $1 AND password = $2', [username, password]);
        if (rows.length > 0) {
            const user = rows[0];
            // Fetch user's vehicle
            const vehicleRes = await query('SELECT * FROM user_vehicles WHERE user_id = $1', [user.id]);
            const vehicle = vehicleRes.rows.length > 0 ? toCamelCase(vehicleRes.rows[0]) : null;
            
            res.json({ 
                id: user.id, 
                username: user.username, 
                role: user.role, 
                points: user.points,
                vehicle: vehicle 
            });
        } else {
            res.status(401).json({ error: '用户名或密码错误' });
        }
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- USER MANAGEMENT (Admin) ---
app.get('/api/admin/users', async (req, res) => {
    try {
        const { rows } = await query('SELECT id, username, email, role, points, created_at FROM users ORDER BY created_at DESC');
        // Fetch vehicle info for each user
        const usersWithVehicles = await Promise.all(rows.map(async (user) => {
             const vehicleRes = await query('SELECT * FROM user_vehicles WHERE user_id = $1', [user.id]);
             return {
                 ...toCamelCase(user),
                 vehicle: vehicleRes.rows.length > 0 ? toCamelCase(vehicleRes.rows[0]) : null
             };
        }));
        res.json(usersWithVehicles);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/admin/users/:id', async (req, res) => {
    const { id } = req.params;
    const { username, email, role, points } = req.body;
    try {
        const { rows } = await query(
            'UPDATE users SET username=$1, email=$2, role=$3, points=$4 WHERE id=$5 RETURNING *',
            [username, email, role, points, id]
        );
        res.json(toCamelCase(rows[0]));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/admin/users/:id', async (req, res) => {
    try {
        await query('DELETE FROM users WHERE id = $1', [req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- USER VEHICLE MANAGEMENT ---
app.get('/api/user/:userId/vehicles', async (req, res) => {
    try {
        const { rows } = await query('SELECT * FROM user_vehicles WHERE user_id = $1', [req.params.userId]);
        res.json(rows.map(toCamelCase));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/user/:userId/vehicles', async (req, res) => {
    const { userId } = req.params;
    const { plateNumber, modelName, mileage, purchaseDate } = req.body;
    try {
        // Check if user already has a vehicle (limit to 1 for simplicity in this demo)
        const check = await query('SELECT * FROM user_vehicles WHERE user_id = $1', [userId]);
        if (check.rows.length > 0) {
             // Update existing instead
             const { rows } = await query(
                'UPDATE user_vehicles SET plate_number=$1, model_name=$2, mileage=$3, purchase_date=$4 WHERE user_id=$5 RETURNING *',
                [plateNumber, modelName, mileage || 0, purchaseDate, userId]
            );
            res.json(toCamelCase(rows[0]));
        } else {
            const { rows } = await query(
                'INSERT INTO user_vehicles (user_id, plate_number, model_name, mileage, purchase_date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
                [userId, plateNumber, modelName, mileage || 0, purchaseDate]
            );
            res.json(toCamelCase(rows[0]));
        }
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/user/:userId/vehicles/:vehicleId', async (req, res) => {
    try {
        await query('DELETE FROM user_vehicles WHERE id = $1 AND user_id = $2', [req.params.vehicleId, req.params.userId]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- ORDER MANAGEMENT ---
app.get('/api/orders', async (req, res) => {
    try {
        const { rows } = await query(`
            SELECT o.*, u.username 
            FROM orders o 
            JOIN users u ON o.user_id = u.id 
            ORDER BY o.created_at DESC
        `);
        res.json(rows.map(toCamelCase));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/orders/user/:userId', async (req, res) => {
    try {
        const { rows } = await query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [req.params.userId]);
        res.json(rows.map(toCamelCase));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/orders', async (req, res) => {
    const { userId, productId, productName, productImage, totalPoints, address } = req.body;
    try {
        // Start transaction
        await query('BEGIN');

        // Deduct points
        const userRes = await query('SELECT points FROM users WHERE id = $1', [userId]);
        if (userRes.rows.length === 0) throw new Error('User not found');
        const currentPoints = userRes.rows[0].points;

        if (currentPoints < totalPoints) {
            await query('ROLLBACK');
            return res.status(400).json({ error: '积分不足' });
        }

        await query('UPDATE users SET points = points - $1 WHERE id = $2', [totalPoints, userId]);

        // Create order
        const { rows } = await query(
            'INSERT INTO orders (user_id, product_id, product_name, product_image, total_points, address) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [userId, productId, productName, productImage, totalPoints, address]
        );

        await query('COMMIT');
        res.json({ order: toCamelCase(rows[0]), remainingPoints: currentPoints - totalPoints });
    } catch (err) {
        await query('ROLLBACK');
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/orders/:id', async (req, res) => {
    const { status } = req.body;
    try {
        const { rows } = await query('UPDATE orders SET status = $1 WHERE id = $2 RETURNING *', [status, req.params.id]);
        res.json(toCamelCase(rows[0]));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// 1. News
app.get('/api/news', async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM news ORDER BY created_at DESC');
    res.json(rows.map(toCamelCase));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/news', async (req, res) => {
  const { title, date, summary, category, imageUrl } = req.body;
  try {
    const { rows } = await query(
      'INSERT INTO news (title, date, summary, category, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, date, summary, category, imageUrl]
    );
    res.json(toCamelCase(rows[0]));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/news/:id', async (req, res) => {
    const { id } = req.params;
    const { title, date, summary, category, imageUrl } = req.body;
    try {
        const { rows } = await query(
            'UPDATE news SET title=$1, date=$2, summary=$3, category=$4, image_url=$5 WHERE id=$6 RETURNING *',
            [title, date, summary, category, imageUrl, id]
        );
        res.json(toCamelCase(rows[0]));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/news/:id', async (req, res) => {
  try {
    await query('DELETE FROM news WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 2. Dealers
app.get('/api/dealers', async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM dealers');
    res.json(rows.map(toCamelCase));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/dealers', async (req, res) => {
  const { name, address, city, distance, phone, rating, serviceHours, tags, lat, lng } = req.body;
  try {
    const { rows } = await query(
      'INSERT INTO dealers (name, address, city, distance, phone, rating, service_hours, tags, lat, lng) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *',
      [name, address, city, distance, phone, rating, serviceHours, tags || [], lat, lng]
    );
    res.json(toCamelCase(rows[0]));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/dealers/:id', async (req, res) => {
  const { id } = req.params;
  const { name, address, city, distance, phone, rating, serviceHours, tags, lat, lng } = req.body;
  try {
    const { rows } = await query(
      'UPDATE dealers SET name=$1, address=$2, city=$3, distance=$4, phone=$5, rating=$6, service_hours=$7, tags=$8, lat=$9, lng=$10 WHERE id=$11 RETURNING *',
      [name, address, city, distance, phone, rating, serviceHours, tags || [], lat, lng, id]
    );
    res.json(toCamelCase(rows[0]));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/dealers/:id', async (req, res) => {
  try {
    await query('DELETE FROM dealers WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 3. Vehicles
app.get('/api/vehicles', async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM vehicles');
    res.json(rows.map(toCamelCase));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/vehicles/:id', async (req, res) => {
    const { id } = req.params;
    const { priceRange, imageUrl, specs, features } = req.body;
    try {
        const { rows } = await query(
            'UPDATE vehicles SET price_range=$1, image_url=$2, specs_power=$3, specs_torque=$4, specs_seats=$5, features=$6 WHERE id=$7 RETURNING *', 
            [priceRange, imageUrl, specs?.power, specs?.torque, specs?.seats, features || [], id]
        );
        res.json(toCamelCase(rows[0]));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// 4. Products
app.get('/api/products', async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM products');
    res.json(rows.map(toCamelCase));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/products', async (req, res) => {
  const { name, points, category, imageUrl, tags } = req.body;
  try {
    const { rows } = await query(
      'INSERT INTO products (name, points, category, image_url, tags) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, points, category, imageUrl, tags || []]
    );
    res.json(toCamelCase(rows[0]));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    const { name, points, category, imageUrl, tags } = req.body;
    try {
        const { rows } = await query(
            'UPDATE products SET name=$1, points=$2, category=$3, image_url=$4, tags=$5 WHERE id=$6 RETURNING *',
            [name, points, category, imageUrl, tags || [], id]
        );
        res.json(toCamelCase(rows[0]));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await query('DELETE FROM products WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 5. Activities
app.get('/api/activities', async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM activities');
    res.json(rows.map(toCamelCase));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/activities', async (req, res) => {
  const { title, date, location, status, imageUrl, tags } = req.body;
  try {
    const { rows } = await query(
      'INSERT INTO activities (title, date, location, status, image_url, tags) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, date, location, status, imageUrl, tags || []]
    );
    res.json(toCamelCase(rows[0]));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/activities/:id', async (req, res) => {
    const { id } = req.params;
    const { title, date, location, status, imageUrl, tags } = req.body;
    try {
        const { rows } = await query(
            'UPDATE activities SET title=$1, date=$2, location=$3, status=$4, image_url=$5, tags=$6 WHERE id=$7 RETURNING *',
            [title, date, location, status, imageUrl, tags || [], id]
        );
        res.json(toCamelCase(rows[0]));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/activities/:id', async (req, res) => {
  try {
    await query('DELETE FROM activities WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// 6. Banners
app.get('/api/banners', async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM banners ORDER BY display_order ASC');
    res.json(rows.map(toCamelCase));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/banners', async (req, res) => {
  const { title, imageUrl, linkUrl, order } = req.body;
  try {
    const { rows } = await query(
      'INSERT INTO banners (title, image_url, link_url, display_order) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, imageUrl, linkUrl, order]
    );
    res.json(toCamelCase(rows[0]));
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/banners/:id', async (req, res) => {
    const { id } = req.params;
    const { title, imageUrl, linkUrl, order } = req.body;
    try {
        const { rows } = await query(
            'UPDATE banners SET title=$1, image_url=$2, link_url=$3, display_order=$4 WHERE id=$5 RETURNING *',
            [title, imageUrl, linkUrl, order, id]
        );
        res.json(toCamelCase(rows[0]));
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/banners/:id', async (req, res) => {
  try {
    await query('DELETE FROM banners WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
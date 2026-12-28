const db = require('../config/db');
const { rankMatches } = require('../services/matching.service');

function reportToApi(row) {
  const result = {
    reportId: row.report_id, categoryId: row.category_id, categoryName: row.category_name,
    reportType: row.report_type, itemName: row.item_name, description: row.description,
    location: row.location, itemDate: row.item_date, imageUrl: row.image_url,
    status: row.status, createdAt: row.created_at, updatedAt: row.updated_at,
  };
  if (row.similarity_score !== undefined) result.similarityScore = row.similarity_score;
  if (row.match_reasons !== undefined) result.matchReasons = row.match_reasons;
  return result;
}
function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
async function listReports(req, res, next) {
  try {
    const { q, categoryId, reportType, status } = req.query;
    const values = [], where = [];
    if (q && String(q).trim()) {
      values.push(`%${String(q).trim()}%`);
      where.push(`(r.item_name ILIKE $${values.length} OR r.description ILIKE $${values.length} OR r.location ILIKE $${values.length})`);
    }
    if (categoryId !== undefined) {
      if (!/^\d+$/.test(String(categoryId)) || Number(categoryId) < 1) return res.status(400).json({ error: 'categoryId must be a positive integer.' });
      values.push(Number(categoryId)); where.push(`r.category_id = $${values.length}`);
    }
    if (reportType !== undefined) {
      const type = String(reportType).toUpperCase();
      if (!['LOST', 'FOUND'].includes(type)) return res.status(400).json({ error: 'reportType must be LOST or FOUND.' });
      values.push(type); where.push(`r.report_type = $${values.length}`);
    }
    if (status !== undefined) {
      const currentStatus = String(status).toUpperCase();
      if (!['OPEN', 'RESOLVED'].includes(currentStatus)) return res.status(400).json({ error: 'status must be OPEN or RESOLVED.' });
      values.push(currentStatus); where.push(`r.status = $${values.length}`);
    } else where.push("r.status = 'OPEN'");
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const offset = Math.max(Number(req.query.offset) || 0, 0);
    values.push(limit, offset);
    const sql = `
      SELECT r.report_id, r.reporter_id, r.category_id, c.category_name, r.report_type,
             r.item_name, r.description, r.location, r.item_date, r.image_url,
             r.status, r.created_at, r.updated_at
      FROM reports r JOIN categories c ON c.category_id = r.category_id
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
      ORDER BY r.created_at DESC LIMIT $${values.length - 1} OFFSET $${values.length}`;
    const result = await db.query(sql, values);
    return res.json({ data: result.rows.map(reportToApi), pagination: { limit, offset } });
  } catch (error) { return next(error); }
}
async function listMyReports(req, res, next) {
  try {
    const status = req.query.status ? String(req.query.status).toUpperCase() : null;
    if (status && !['OPEN', 'RESOLVED'].includes(status)) return res.status(400).json({ error: 'status must be OPEN or RESOLVED.' });
    const values = [req.user.userId];
    const statusClause = status ? (values.push(status), ' AND r.status = $2') : '';
    const result = await db.query(
      `SELECT r.report_id, r.category_id, c.category_name, r.report_type, r.item_name,
              r.description, r.location, r.item_date, r.image_url, r.status, r.created_at, r.updated_at
       FROM reports r JOIN categories c ON c.category_id = r.category_id
       WHERE r.reporter_id = $1${statusClause} ORDER BY r.created_at DESC`, values);
    return res.json({ data: result.rows.map(reportToApi) });
  } catch (error) { return next(error); }
}
async function getReport(req, res, next) {
  try {
    const result = await db.query(
      `SELECT r.report_id, r.category_id, c.category_name, r.report_type, r.item_name,
              r.description, r.location, r.item_date, r.image_url, r.status, r.created_at, r.updated_at
       FROM reports r JOIN categories c ON c.category_id = r.category_id WHERE r.report_id = $1`, [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ error: 'Report not found.' });
    return res.json({ data: reportToApi(result.rows[0]) });
  } catch (error) {
    if (error.code === '22P02') return res.status(400).json({ error: 'Invalid report ID.' });
    return next(error);
  }
}
async function createReport(req, res, next) {
  try {
    const { categoryId, reportType, itemName, description, location, itemDate, imageUrl, contactMethod, contactValue } = req.body || {};
    const required = ['categoryId','reportType','itemName','description','location','itemDate','contactMethod','contactValue'];
    const missing = required.filter((key) => req.body?.[key] === undefined || req.body?.[key] === null || String(req.body[key]).trim() === '');
    if (missing.length) return res.status(400).json({ error: 'Missing required fields.', fields: missing });
    if (!Number.isInteger(Number(categoryId)) || Number(categoryId) < 1) return res.status(400).json({ error: 'categoryId must be a positive integer.' });
    const type = String(reportType).toUpperCase(), method = String(contactMethod).toUpperCase();
    if (!['LOST','FOUND'].includes(type)) return res.status(400).json({ error: 'reportType must be LOST or FOUND.' });
    if (!['EMAIL','PHONE','OTHER'].includes(method)) return res.status(400).json({ error: 'contactMethod must be EMAIL, PHONE, or OTHER.' });
    if (!isValidDate(itemDate)) return res.status(400).json({ error: 'itemDate must be a valid date in YYYY-MM-DD format.' });
    if (imageUrl && !/^https?:\/\//i.test(String(imageUrl))) return res.status(400).json({ error: 'imageUrl must be an HTTP or HTTPS URL.' });
    const inserted = await db.query(
      `INSERT INTO reports (reporter_id, category_id, report_type, item_name, description, location, item_date, image_url, contact_method, contact_value)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING report_id`,
      [req.user.userId, Number(categoryId), type, String(itemName).trim(), String(description).trim(), String(location).trim(), itemDate, imageUrl || null, method, String(contactValue).trim()]);
    const result = await db.query(
      `SELECT r.report_id, r.category_id, c.category_name, r.report_type, r.item_name, r.description,
              r.location, r.item_date, r.image_url, r.status, r.created_at, r.updated_at
       FROM reports r JOIN categories c ON c.category_id = r.category_id WHERE r.report_id = $1`, [inserted.rows[0].report_id]);
    return res.status(201).json({ message: 'Report created successfully.', data: reportToApi(result.rows[0]) });
  } catch (error) {
    if (error.code === '23503') return res.status(400).json({ error: 'The selected category does not exist.' });
    if (error.code === '22P02' || error.code === '22007') return res.status(400).json({ error: 'One or more submitted values are invalid.' });
    return next(error);
  }
}
async function getContact(req, res, next) {
  try {
    const result = await db.query('SELECT contact_method, contact_value FROM reports WHERE report_id = $1', [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ error: 'Report not found.' });
    return res.json({ data: { contactMethod: result.rows[0].contact_method, contactValue: result.rows[0].contact_value } });
  } catch (error) {
    if (error.code === '22P02') return res.status(400).json({ error: 'Invalid report ID.' });
    return next(error);
  }
}
async function updateStatus(req, res, next) {
  try {
    const status = String(req.body?.status || '').toUpperCase();
    if (!['OPEN','RESOLVED'].includes(status)) return res.status(400).json({ error: 'status must be OPEN or RESOLVED.' });
    const found = await db.query('SELECT reporter_id FROM reports WHERE report_id = $1', [req.params.id]);
    if (!found.rowCount) return res.status(404).json({ error: 'Report not found.' });
    if (req.user.role !== 'ADMIN' && found.rows[0].reporter_id !== req.user.userId) return res.status(403).json({ error: 'Only the report owner or an administrator can update its status.' });
    const result = await db.query('UPDATE reports SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE report_id = $2 RETURNING report_id, status, updated_at', [status, req.params.id]);
    return res.json({ message: 'Report status updated.', data: { reportId: result.rows[0].report_id, status: result.rows[0].status, updatedAt: result.rows[0].updated_at } });
  } catch (error) {
    if (error.code === '22P02') return res.status(400).json({ error: 'Invalid report ID.' });
    return next(error);
  }
}
async function adminUpdateReport(req, res, next) {
  try {
    const allowed = ['categoryId','reportType','itemName','description','location','itemDate','imageUrl'];
    const columnMap = { categoryId:'category_id', reportType:'report_type', itemName:'item_name', description:'description', location:'location', itemDate:'item_date', imageUrl:'image_url' };
    const fields = Object.keys(req.body || {}).filter((key) => allowed.includes(key));
    if (!fields.length) return res.status(400).json({ error: 'No editable report fields provided.' });
    if (req.body.reportType !== undefined && !['LOST','FOUND'].includes(String(req.body.reportType).toUpperCase())) return res.status(400).json({ error: 'reportType must be LOST or FOUND.' });
    if (req.body.itemDate !== undefined && !isValidDate(req.body.itemDate)) return res.status(400).json({ error: 'itemDate must be a valid date in YYYY-MM-DD format.' });
    if (req.body.categoryId !== undefined && (!Number.isInteger(Number(req.body.categoryId)) || Number(req.body.categoryId) < 1)) return res.status(400).json({ error: 'categoryId must be a positive integer.' });
    const values = [];
    const sets = fields.map((key) => {
      let value = req.body[key];
      if (key === 'reportType') value = String(value).toUpperCase();
      if (typeof value === 'string' && key !== 'imageUrl') value = value.trim();
      values.push(value); return `${columnMap[key]} = $${values.length}`;
    });
    values.push(req.params.id);
    const result = await db.query(`UPDATE reports SET ${sets.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE report_id = $${values.length} RETURNING report_id`, values);
    if (!result.rowCount) return res.status(404).json({ error: 'Report not found.' });
    const refreshed = await db.query(
      `SELECT r.report_id, r.category_id, c.category_name, r.report_type, r.item_name, r.description,
              r.location, r.item_date, r.image_url, r.status, r.created_at, r.updated_at
       FROM reports r JOIN categories c ON c.category_id = r.category_id WHERE r.report_id = $1`, [req.params.id]);
    return res.json({ message: 'Report updated.', data: reportToApi(refreshed.rows[0]) });
  } catch (error) {
    if (error.code === '23503') return res.status(400).json({ error: 'The selected category does not exist.' });
    if (error.code === '22P02' || error.code === '22007') return res.status(400).json({ error: 'One or more submitted values are invalid.' });
    return next(error);
  }
}
async function deleteReport(req, res, next) {
  try {
    const result = await db.query('DELETE FROM reports WHERE report_id = $1 RETURNING report_id', [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ error: 'Report not found.' });
    return res.json({ message: 'Report deleted.', data: { reportId: result.rows[0].report_id } });
  } catch (error) {
    if (error.code === '22P02') return res.status(400).json({ error: 'Invalid report ID.' });
    return next(error);
  }
}
async function getMatches(req, res, next) {
  try {
    const sourceResult = await db.query('SELECT * FROM reports WHERE report_id = $1', [req.params.id]);
    if (!sourceResult.rowCount) return res.status(404).json({ error: 'Report not found.' });
    const source = sourceResult.rows[0];
    if (source.status !== 'OPEN') return res.json({ data: [], note: 'Resolved reports are not matched.' });
    const opposite = source.report_type === 'LOST' ? 'FOUND' : 'LOST';
    const candidates = await db.query(
      `SELECT r.report_id, r.category_id, c.category_name, r.report_type, r.item_name, r.description,
              r.location, r.item_date, r.image_url, r.status, r.created_at, r.updated_at
       FROM reports r JOIN categories c ON c.category_id = r.category_id
       WHERE r.report_type = $1 AND r.status = 'OPEN' AND r.report_id <> $2`,
      [opposite, source.report_id]);
    return res.json({ data: rankMatches(source, candidates.rows).map(reportToApi), note: 'Suggestions are based on similarity and do not verify ownership.' });
  } catch (error) {
    if (error.code === '22P02') return res.status(400).json({ error: 'Invalid report ID.' });
    return next(error);
  }
}
async function listCategories(req, res, next) {
  try {
    const result = await db.query('SELECT category_id, category_name FROM categories ORDER BY category_name');
    return res.json({ data: result.rows.map((row) => ({ categoryId: row.category_id, categoryName: row.category_name })) });
  } catch (error) { return next(error); }
}
module.exports = { listReports, listMyReports, getReport, createReport, getContact, updateStatus, adminUpdateReport, deleteReport, getMatches, listCategories };

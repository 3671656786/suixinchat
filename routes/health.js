// routes/health.js - v5 新增：运维健康检查与版本信息（停更版排障用）
const express = require('express');
const router = express.Router();
const pkg = require('../package.json');
const db = require('../db/connection');

function tableCount() {
    try {
        const row = db.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").get();
        return row ? row.n : 0;
    } catch (err) {
        return -1;
    }
}

router.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'ok',
        version: pkg.version,
        license: 'MIT',
        maintenance: 'eol',
        note: 'v4 PHP 版已停更；当前为 v5 Node.js 维护终止版',
        uptime: Math.floor(process.uptime()),
        tables: tableCount(),
        node: process.version,
        time: new Date().toISOString()
    });
});

router.get('/api/version', (req, res) => {
    res.json({
        success: true,
        name: pkg.name,
        version: pkg.version,
        license: 'MIT',
        status: 'end-of-life',
        engines: pkg.engines
    });
});

module.exports = router;

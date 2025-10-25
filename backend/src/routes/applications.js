const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/applicationController');

router.post('/', ctrl.createApplication);
router.get('/', ctrl.getApplications);
router.get('/:id', ctrl.getApplication);
router.put('/:id', ctrl.updateApplication);
router.delete('/:id', ctrl.deleteApplication);

module.exports = router;

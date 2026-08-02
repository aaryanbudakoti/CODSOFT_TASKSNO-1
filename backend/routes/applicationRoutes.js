const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const {
  applyToJob,
  getMyApplications,
  getApplicationsForJob,
  updateApplicationStatus,
} = require('../controllers/applicationController');
router.post('/:jobId', protect, authorizeRoles('candidate'), upload.single('resume'), applyToJob);
router.get('/my', protect, authorizeRoles('candidate'), getMyApplications);
router.get('/job/:jobId', protect, authorizeRoles('employer'), getApplicationsForJob);
router.put('/:id/status', protect, authorizeRoles('employer'), updateApplicationStatus);
module.exports = router;
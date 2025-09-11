"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const auth_1 = require("../middleware/auth");
const errorHandler_1 = require("../middleware/errorHandler");
const ReportController_1 = require("../controllers/ReportController");
const router = express_1.default.Router();
router.use(auth_1.authenticate);
const searchValidation = [
    (0, express_validator_1.query)('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),
    (0, express_validator_1.query)('limit')
        .optional()
        .isInt({ min: 1, max: 50 })
        .withMessage('Limit must be between 1 and 50'),
    (0, express_validator_1.query)('patient_id')
        .optional()
        .isUUID()
        .withMessage('Invalid patient ID format'),
    (0, express_validator_1.query)('report_type')
        .optional()
        .isIn(['progress', 'diet_analysis', 'dosha_assessment'])
        .withMessage('Invalid report type')
];
const idValidation = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('Invalid ID format')
];
router.get('/', (0, validation_1.validate)(searchValidation), (0, errorHandler_1.asyncHandler)(ReportController_1.ReportController.getReports));
router.get('/patient/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(ReportController_1.ReportController.getPatientReports));
router.post('/generate/:patientId', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(ReportController_1.ReportController.generateReport));
router.get('/export/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(ReportController_1.ReportController.exportReport));
exports.default = router;
//# sourceMappingURL=reports.js.map
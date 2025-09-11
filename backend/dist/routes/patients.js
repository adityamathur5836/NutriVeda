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
const PatientController_1 = require("../controllers/PatientController");
const router = express_1.default.Router();
router.use(auth_1.authenticate);
const patientValidation = [
    (0, express_validator_1.body)('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2 and 100 characters'),
    (0, express_validator_1.body)('age')
        .isInt({ min: 1, max: 150 })
        .withMessage('Age must be between 1 and 150'),
    (0, express_validator_1.body)('gender')
        .isIn(['male', 'female', 'other'])
        .withMessage('Gender must be male, female, or other'),
    (0, express_validator_1.body)('weight')
        .isFloat({ min: 1, max: 500 })
        .withMessage('Weight must be between 1 and 500 kg'),
    (0, express_validator_1.body)('height')
        .isFloat({ min: 30, max: 300 })
        .withMessage('Height must be between 30 and 300 cm'),
    (0, express_validator_1.body)('dosha_type')
        .isIn(['vata', 'pitta', 'kapha', 'vata-pitta', 'pitta-kapha', 'vata-kapha', 'tridosha'])
        .withMessage('Invalid dosha type'),
    (0, express_validator_1.body)('lifestyle_habits')
        .isArray()
        .withMessage('Lifestyle habits must be an array'),
    (0, express_validator_1.body)('digestion_patterns')
        .trim()
        .isLength({ min: 1, max: 500 })
        .withMessage('Digestion patterns must be between 1 and 500 characters'),
    (0, express_validator_1.body)('health_goals')
        .isArray()
        .withMessage('Health goals must be an array'),
    (0, express_validator_1.body)('medical_conditions')
        .optional()
        .isArray()
        .withMessage('Medical conditions must be an array'),
    (0, express_validator_1.body)('allergies')
        .optional()
        .isArray()
        .withMessage('Allergies must be an array')
];
const searchValidation = [
    (0, express_validator_1.query)('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),
    (0, express_validator_1.query)('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),
    (0, express_validator_1.query)('search')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Search term must be less than 100 characters'),
    (0, express_validator_1.query)('dosha_type')
        .optional()
        .isIn(['vata', 'pitta', 'kapha', 'vata-pitta', 'pitta-kapha', 'vata-kapha', 'tridosha'])
        .withMessage('Invalid dosha type')
];
const idValidation = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('Invalid patient ID format')
];
router.get('/', (0, validation_1.validate)(searchValidation), (0, errorHandler_1.asyncHandler)(PatientController_1.PatientController.getPatients));
router.get('/stats', (0, errorHandler_1.asyncHandler)(PatientController_1.PatientController.getPatientStats));
router.get('/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(PatientController_1.PatientController.getPatientById));
router.post('/', (0, validation_1.validate)(patientValidation), (0, errorHandler_1.asyncHandler)(PatientController_1.PatientController.createPatient));
router.put('/:id', (0, validation_1.validate)([...idValidation, ...patientValidation]), (0, errorHandler_1.asyncHandler)(PatientController_1.PatientController.updatePatient));
router.delete('/:id', (0, validation_1.validate)(idValidation), (0, errorHandler_1.asyncHandler)(PatientController_1.PatientController.deletePatient));
exports.default = router;
//# sourceMappingURL=patients.js.map
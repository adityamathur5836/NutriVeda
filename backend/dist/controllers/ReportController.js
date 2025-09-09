"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportController = void 0;
class ReportController {
    static async getReports(req, res) {
        res.status(200).json({
            success: true,
            data: [],
            message: 'Report listing - To be implemented'
        });
    }
    static async getPatientReports(req, res) {
        res.status(200).json({
            success: true,
            data: [],
            message: 'Get patient reports - To be implemented'
        });
    }
    static async generateReport(req, res) {
        res.status(200).json({
            success: true,
            data: null,
            message: 'Report generation - To be implemented'
        });
    }
    static async exportReport(req, res) {
        res.status(200).json({
            success: true,
            data: null,
            message: 'Report export - To be implemented'
        });
    }
}
exports.ReportController = ReportController;
//# sourceMappingURL=ReportController.js.map
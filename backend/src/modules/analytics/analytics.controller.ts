import { Request, Response } from "express";

import { getDashboardStats } from "./analytics.service";

export const dashboardStats = async (_req: Request, res: Response) => {
  try {
    const stats = await getDashboardStats();

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

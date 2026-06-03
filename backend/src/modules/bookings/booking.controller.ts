import { Request, Response } from "express";

import { AuthRequest } from "../../middlewares/auth.middleware";

import * as bookingService from "./booking.service";

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const { resourceId, startTime, endTime } = req.body;

    const booking = await bookingService.createBooking({
      userId,
      resourceId,
      startTime,
      endTime,
    });

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const myBookings = async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await bookingService.getUserBookings(req.user.id);

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getBookings = async (_req: AuthRequest, res: Response) => {
  try {
    const bookings = await bookingService.getAllBookings();

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateStatus = async (req: AuthRequest, res: Response) => {
  try {
    const bookingId = Number(req.params.id);

    const { status } = req.body;

    const booking = await bookingService.updateBookingStatus(bookingId, status);

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const cancelBooking = async (req: Request, res: Response) => {
  try {
    const booking = await bookingService.cancelBooking(Number(req.params.id));

    res.json({
      success: true,
      data: booking,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

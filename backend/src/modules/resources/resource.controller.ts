import { Request, Response } from "express";

import * as resourceService from "./resource.service";

export const create = async (req: Request, res: Response) => {
  try {
    const resource = await resourceService.createResource(req.body);

    res.status(201).json({
      success: true,
      data: resource,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAll = async (_req: Request, res: Response) => {
  try {
    const resources = await resourceService.getResources();

    res.status(200).json({
      success: true,
      data: resources,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const resource = await resourceService.deleteResource(
      Number(req.params.id),
    );

    res.status(200).json({
      success: true,
      data: resource,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const resource = await resourceService.updateResource(
      Number(req.params.id),
      req.body,
    );

    res.status(200).json({
      success: true,
      data: resource,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

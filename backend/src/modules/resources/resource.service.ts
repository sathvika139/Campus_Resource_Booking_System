import prisma from "../../config/prisma";

export const createResource = async (data: any) => {
  return prisma.resource.create({
    data,
  });
};

export const getResources = async () => {
  return prisma.resource.findMany();
};

export const deleteResource = async (id: number) => {
  return prisma.resource.delete({
    where: { id },
  });
};

export const updateResource = async (id: number, data: any) => {
  return prisma.resource.update({
    where: { id },
    data,
  });
};

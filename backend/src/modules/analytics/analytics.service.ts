import prisma from "../../config/prisma";

export const getDashboardStats = async () => {
  const totalBookings = await prisma.booking.count();

  const approvedBookings = await prisma.booking.count({
    where: {
      status: "APPROVED",
    },
  });

  const pendingBookings = await prisma.booking.count({
    where: {
      status: "PENDING",
    },
  });

  const rejectedBookings = await prisma.booking.count({
    where: {
      status: "REJECTED",
    },
  });

  return {
    totalBookings,
    approvedBookings,
    pendingBookings,
    rejectedBookings,
  };
};

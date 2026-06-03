import prisma from "../../config/prisma";
import { sendEmail } from "../../utils/sendEmail";
export const createBooking = async (data: {
  userId: number;
  resourceId: number;
  startTime: Date;
  endTime: Date;
}) => {
  const resource = await prisma.resource.findUnique({
    where: {
      id: data.resourceId,
    },
  });

  if (!resource) {
    throw new Error("Resource not found");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: data.userId,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const existingBooking = await prisma.booking.findFirst({
    where: {
      resourceId: data.resourceId,

      AND: [
        {
          startTime: {
            lt: data.endTime,
          },
        },
        {
          endTime: {
            gt: data.startTime,
          },
        },
      ],
    },
  });

  if (existingBooking) {
    throw new Error("Resource already booked for this time slot");
  }

  const explanation = generateExplanation(user.role, resource.capacity);

  const priorityScore = calculatePriorityScore(user.role, resource.capacity);

  const booking = await prisma.booking.create({
    data: {
      ...data,
      priorityScore,
      explanation,
    },
  });

  return booking;
};

const calculatePriorityScore = (role: string, capacity: number) => {
  let score = 0;

  if (role === "ADMIN") {
    score += 100;
  }

  if (role === "FACULTY") {
    score += 70;
  }

  if (role === "STUDENT") {
    score += 40;
  }

  score += capacity / 10;

  return score;
};

const generateExplanation = (role: string, capacity: number) => {
  if (role === "ADMIN") {
    return "Admin booking receives highest priority";
  }

  if (role === "FACULTY") {
    return "Faculty booking prioritized for academic purposes";
  }

  if (capacity >= 100) {
    return "Large capacity resource requires priority handling";
  }

  return "Standard student booking request";
};

export const getUserBookings = async (userId: number) => {
  return prisma.booking.findMany({
    where: {
      userId,
    },
    include: {
      resource: true,

      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });
};

export const getAllBookings = async () => {
  return prisma.booking.findMany({
    include: {
      user: true,
      resource: true,
    },
  });
};

export const updateBookingStatus = async (
  bookingId: number,
  status: "APPROVED" | "REJECTED",
) => {
  const booking = await prisma.booking.update({
    where: {
      id: bookingId,
    },
    data: {
      status,
    },
    include: {
      user: true,
      resource: true,
    },
  });

  await sendEmail(
    booking.user.email,
    `Booking ${status}`,
    `
Hello ${booking.user.name},

Your booking request has been ${status}.

Resource:
${booking.resource.name}

Status:
${status}

Thank you,
Campus Resource Booking System
`,
  );

  return booking;
};

export const cancelBooking = async (id: number) => {
  const booking = await prisma.booking.delete({
    where: { id },
  });

  return booking;
};

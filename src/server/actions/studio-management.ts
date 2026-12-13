'use server';

import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/server/actions/auth';
import { revalidatePath, updateTag } from 'next/cache';
import bcrypt from 'bcryptjs';
import { isValidTeacherColor, pickNextTeacherColor } from '@/lib/teacher-colors';

/**
 * TEACHER CRUD
 */
export async function createTeacher(data: {
  fullName: string;
  email: string;
  phone: string;
  lineId?: string;
  bio?: string;
  color?: string;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    const existing = await prisma.user.findUnique({
      where: { email: data.email.trim().toLowerCase() },
    });
    if (existing) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    let resolvedColor = isValidTeacherColor(data.color) ? data.color.trim() : null;
    if (!resolvedColor) {
      const existingTeachers = await prisma.teacher.findMany({ select: { color: true } });
      resolvedColor = pickNextTeacherColor(existingTeachers.map((t) => t.color));
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('Piano123456!', salt);

    const newUser = await prisma.user.create({
      data: {
        fullName: data.fullName.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone.trim(),
        lineId: data.lineId ? data.lineId.trim() : null,
        passwordHash,
        role: 'TEACHER',
        teacher: {
          create: {
            bio: data.bio || 'Piano Instructor',
            color: resolvedColor,
            availability: {},
          },
        },
      },
    });

    updateTag('schedule');
    updateTag('managed-users');
    revalidatePath('/admin/teachers');
    revalidatePath('/admin/schedule');
    revalidatePath('/admin/accounts');
    return { success: true, teacherId: newUser.id };
  } catch (err: any) {
    return { success: false, message: err.message || 'Failed to create teacher' };
  }
}

export async function updateTeacher(data: {
  teacherId: string;
  fullName: string;
  phone: string;
  lineId?: string;
  bio?: string;
  color?: string;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    const teacher = await prisma.teacher.findUnique({
      where: { id: data.teacherId },
      include: { user: true },
    });
    if (!teacher) {
      return { success: false, message: 'Teacher record not found.' };
    }

    await prisma.user.update({
      where: { id: teacher.userId },
      data: {
        fullName: data.fullName.trim(),
        phone: data.phone.trim(),
        lineId: data.lineId ? data.lineId.trim() : null,
      },
    });

    const teacherUpdateData: { bio?: string; color?: string } = {};
    if (data.bio !== undefined) {
      teacherUpdateData.bio = data.bio;
    }
    if (isValidTeacherColor(data.color)) {
      teacherUpdateData.color = data.color.trim();
    }

    if (Object.keys(teacherUpdateData).length > 0) {
      await prisma.teacher.update({
        where: { id: data.teacherId },
        data: teacherUpdateData,
      });
    }

    updateTag('schedule');
    updateTag('managed-users');
    revalidatePath('/admin/teachers');
    revalidatePath('/admin/schedule');
    revalidatePath('/admin/accounts');
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message || 'Failed to update teacher' };
  }
}

export async function updateTeacherColor(teacherId: string, color: string) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  if (!isValidTeacherColor(color)) {
    return { success: false, message: 'Invalid teacher color.' };
  }

  try {
    await prisma.teacher.update({
      where: { id: teacherId },
      data: { color: color.trim() },
    });

    updateTag('schedule');
    revalidatePath('/admin/teachers');
    revalidatePath('/admin/schedule');
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update teacher color';
    return { success: false, message };
  }
}

export async function deleteTeacher(teacherId: string) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    const teacher = await prisma.teacher.findUnique({
      where: { id: teacherId },
    });
    if (!teacher) {
      return { success: false, message: 'Teacher not found.' };
    }

    // Deleting the associated user cascades to the teacher and sessions
    await prisma.user.delete({
      where: { id: teacher.userId },
    });

    updateTag('schedule');
    updateTag('managed-users');
    revalidatePath('/admin/teachers');
    revalidatePath('/admin/schedule');
    revalidatePath('/admin/accounts');
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message || 'Failed to delete teacher' };
  }
}

/**
 * STUDENT CRUD
 */
export async function createStudent(data: {
  fullName: string;
  nickname: string;
  parentId: string;
  gender: string;
  dateOfBirth?: string;
  notes?: string;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    const student = await prisma.student.create({
      data: {
        fullName: data.fullName.trim(),
        nickname: data.nickname.trim(),
        parentId: data.parentId,
        gender: data.gender || 'Any',
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : new Date('2018-01-01'),
        notes: data.notes || null,
      },
    });

    updateTag('schedule');
    updateTag('managed-users');
    revalidatePath('/admin/students');
    revalidatePath('/admin/schedule');
    revalidatePath('/admin/accounts');
    return { success: true, studentId: student.id };
  } catch (err: any) {
    return { success: false, message: err.message || 'Failed to create student' };
  }
}

export async function updateStudent(data: {
  studentId: string;
  fullName: string;
  nickname: string;
  parentId?: string;
  gender?: string;
  notes?: string;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    await prisma.student.update({
      where: { id: data.studentId },
      data: {
        fullName: data.fullName.trim(),
        nickname: data.nickname.trim(),
        ...(data.parentId ? { parentId: data.parentId } : {}),
        ...(data.gender ? { gender: data.gender } : {}),
        ...(data.notes !== undefined ? { notes: data.notes } : {}),
      },
    });

    updateTag('schedule');
    updateTag('managed-users');
    revalidatePath('/admin/students');
    revalidatePath('/admin/schedule');
    revalidatePath('/admin/accounts');
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message || 'Failed to update student' };
  }
}

export async function deleteStudent(studentId: string) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    await prisma.student.delete({
      where: { id: studentId },
    });

    updateTag('schedule');
    updateTag('managed-users');
    revalidatePath('/admin/students');
    revalidatePath('/admin/schedule');
    revalidatePath('/admin/accounts');
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message || 'Failed to delete student' };
  }
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { courseApi } from "../api/course.api";

export const useCourses = () =>
  useQuery({ queryKey: ["courses"], queryFn: courseApi.list });

export const useMyCourses = () =>
  useQuery({ queryKey: ["courses", "mine"], queryFn: courseApi.listMine });

export const useCourse = (id: string) =>
  useQuery({ queryKey: ["courses", id], queryFn: () => courseApi.get(id), enabled: !!id });

export const useLesson = (lessonId: string) =>
  useQuery({ queryKey: ["lessons", lessonId], queryFn: () => courseApi.getLesson(lessonId), enabled: !!lessonId });

export function useCreateCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: courseApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}

export function useUpdateCourse(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { title?: string; description?: string; published?: boolean }) => courseApi.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}

export function useAddLesson(courseId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { title: string; content: string; order: number }) => courseApi.addLesson(courseId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses", courseId] }),
  });
}

export function useDeleteLesson(courseId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (lessonId: string) => courseApi.removeLesson(lessonId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses", courseId] }),
  });
}

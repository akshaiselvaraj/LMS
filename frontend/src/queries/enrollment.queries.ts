import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { enrollmentApi } from "../api/enrollment.api";

export const useMyEnrollments = () =>
  useQuery({ queryKey: ["enrollments"], queryFn: enrollmentApi.mine });

export const useCourseProgress = (courseId: string, enabled: boolean) =>
  useQuery({
    queryKey: ["progress", courseId],
    queryFn: () => enrollmentApi.progress(courseId),
    enabled,
  });

export function useEnroll(courseId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => enrollmentApi.enroll(courseId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["courses", courseId] });
      qc.invalidateQueries({ queryKey: ["enrollments"] });
    },
  });
}

export function useCompleteLesson(courseId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (lessonId: string) => enrollmentApi.completeLesson(lessonId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["progress", courseId] });
      qc.invalidateQueries({ queryKey: ["enrollments"] });
    },
  });
}

import { useMutation, useQuery } from "@tanstack/react-query";
import type { PerformanceRecord } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllPerformanceRecords() {
  const { actor, isFetching } = useActor();
  return useQuery<PerformanceRecord[]>({
    queryKey: ["performanceRecords"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPerformanceRecords();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSavePerformance() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      studentName: string;
      studyHours: number;
      attendancePercentage: number;
      assignmentMarks: number;
      internalMarks: number;
      previousExamMarks: number;
      predictedFinalScore: number;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.savePerformance(
        data.studentName,
        data.studyHours,
        data.attendancePercentage,
        data.assignmentMarks,
        data.internalMarks,
        data.previousExamMarks,
        data.predictedFinalScore,
      );
    },
  });
}

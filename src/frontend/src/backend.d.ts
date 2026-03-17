import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PerformanceRecord {
    studentName: string;
    internalMarks: number;
    performanceLevel: string;
    studyHours: number;
    previousExamMarks: number;
    timestamp: Time;
    attendancePercentage: number;
    predictedFinalScore: number;
    assignmentMarks: number;
}
export type Time = bigint;
export interface backendInterface {
    getAllPerformanceRecords(): Promise<Array<PerformanceRecord>>;
    savePerformance(studentName: string, studyHours: number, attendancePercentage: number, assignmentMarks: number, internalMarks: number, previousExamMarks: number, predictedFinalScore: number): Promise<void>;
}

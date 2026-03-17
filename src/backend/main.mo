import Time "mo:core/Time";
import VarArray "mo:core/VarArray";
import Float "mo:core/Float";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  type PerformanceRecord = {
    studentName : Text;
    studyHours : Float;
    attendancePercentage : Float;
    assignmentMarks : Float;
    internalMarks : Float;
    previousExamMarks : Float;
    predictedFinalScore : Float;
    performanceLevel : Text;
    timestamp : Time.Time;
  };

  module PerformanceRecord {
    public func compare(record1 : PerformanceRecord, record2 : PerformanceRecord) : Order.Order {
      Text.compare(record1.studentName, record2.studentName);
    };
  };

  let performanceRecords = List.empty<PerformanceRecord>();

  func calculatePerformanceLevel(score : Float) : Text {
    if (score >= 85) { "Excellent" } else if (score >= 70) {
      "Good";
    } else if (score >= 50) {
      "Average";
    } else { "Poor" };
  };

  public shared ({ caller }) func savePerformance(
    studentName : Text,
    studyHours : Float,
    attendancePercentage : Float,
    assignmentMarks : Float,
    internalMarks : Float,
    previousExamMarks : Float,
    predictedFinalScore : Float,
  ) : async () {
    let newRecord : PerformanceRecord = {
      studentName;
      studyHours;
      attendancePercentage;
      assignmentMarks;
      internalMarks;
      previousExamMarks;
      predictedFinalScore;
      performanceLevel = calculatePerformanceLevel(predictedFinalScore);
      timestamp = Time.now();
    };
    performanceRecords.add(newRecord);
  };

  public query ({ caller }) func getAllPerformanceRecords() : async [PerformanceRecord] {
    performanceRecords.toArray().sort();
  };
};

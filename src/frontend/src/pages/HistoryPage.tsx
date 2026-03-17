import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ClipboardList, History, TrendingUp } from "lucide-react";
import { useGetAllPerformanceRecords } from "../hooks/useQueries";

type Page =
  | "home"
  | "predict"
  | "result"
  | "about"
  | "technologies"
  | "contact"
  | "history";

interface HistoryPageProps {
  onNavigate: (page: Page) => void;
}

function getLevelConfig(level: string) {
  const l = level.toLowerCase();
  if (l === "excellent")
    return {
      className: "bg-excellent text-excellent border-excellent",
      label: "Excellent",
    };
  if (l === "good")
    return { className: "bg-good text-good border-good", label: "Good" };
  if (l === "average")
    return {
      className: "bg-average text-average border-average",
      label: "Average",
    };
  return { className: "bg-poor text-poor border-poor", label: "Poor" };
}

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5"];

export default function HistoryPage({ onNavigate }: HistoryPageProps) {
  const { data: records, isLoading, isError } = useGetAllPerformanceRecords();

  const sorted = records
    ? [...records].sort((a, b) => Number(b.timestamp - a.timestamp))
    : [];

  return (
    <main className="flex-1 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl hero-gradient mb-4">
            <History className="text-white" size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">
            Past <span className="gradient-text">Predictions</span>
          </h1>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            A complete log of all student performance predictions made by the AI
            model.
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div data-ocid="history.loading_state" className="space-y-3">
            {SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div data-ocid="history.error_state" className="text-center py-16">
            <p className="text-destructive font-medium">
              Failed to load predictions. Please try again later.
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && sorted.length === 0 && (
          <div
            data-ocid="history.empty_state"
            className="text-center py-20 flex flex-col items-center gap-5"
          >
            <div className="w-20 h-20 rounded-3xl bg-secondary flex items-center justify-center">
              <ClipboardList className="text-muted-foreground" size={36} />
            </div>
            <div>
              <h2 className="text-xl font-display font-semibold mb-2">
                No predictions yet
              </h2>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                Run your first student performance prediction and it will appear
                here.
              </p>
            </div>
            <Button
              data-ocid="history.primary_button"
              className="hero-gradient text-white border-0 px-6"
              onClick={() => onNavigate("predict")}
            >
              <TrendingUp size={16} className="mr-2" />
              Make a Prediction
            </Button>
          </div>
        )}

        {/* Table */}
        {!isLoading && !isError && sorted.length > 0 && (
          <div className="rounded-2xl border border-border overflow-hidden shadow-sm">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <Table data-ocid="history.table">
                <TableHeader>
                  <TableRow className="bg-secondary/60">
                    <TableHead className="w-10 text-center font-semibold">
                      #
                    </TableHead>
                    <TableHead className="font-semibold">
                      Student Name
                    </TableHead>
                    <TableHead className="text-center font-semibold">
                      Study Hrs
                    </TableHead>
                    <TableHead className="text-center font-semibold">
                      Attendance %
                    </TableHead>
                    <TableHead className="text-center font-semibold">
                      Assignment
                    </TableHead>
                    <TableHead className="text-center font-semibold">
                      Internal
                    </TableHead>
                    <TableHead className="text-center font-semibold">
                      Previous
                    </TableHead>
                    <TableHead className="text-center font-semibold">
                      Predicted
                    </TableHead>
                    <TableHead className="text-center font-semibold">
                      Level
                    </TableHead>
                    <TableHead className="text-right font-semibold">
                      Date &amp; Time
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sorted.map((rec, idx) => {
                    const levelCfg = getLevelConfig(rec.performanceLevel);
                    const dateStr = new Date(
                      Number(rec.timestamp / 1_000_000n),
                    ).toLocaleString();
                    const rowKey = `${rec.studentName}-${rec.timestamp.toString()}`;
                    const ocid = `history.row.${idx + 1}`;
                    return (
                      <TableRow
                        key={rowKey}
                        data-ocid={ocid}
                        className="hover:bg-secondary/30 transition-colors"
                      >
                        <TableCell className="text-center text-muted-foreground text-sm">
                          {idx + 1}
                        </TableCell>
                        <TableCell className="font-medium">
                          {rec.studentName}
                        </TableCell>
                        <TableCell className="text-center">
                          {rec.studyHours}
                        </TableCell>
                        <TableCell className="text-center">
                          {rec.attendancePercentage}%
                        </TableCell>
                        <TableCell className="text-center">
                          {rec.assignmentMarks}
                        </TableCell>
                        <TableCell className="text-center">
                          {rec.internalMarks}
                        </TableCell>
                        <TableCell className="text-center">
                          {rec.previousExamMarks}
                        </TableCell>
                        <TableCell className="text-center font-semibold">
                          {rec.predictedFinalScore.toFixed(1)}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant="outline"
                            className={`text-xs font-semibold border ${levelCfg.className}`}
                          >
                            {levelCfg.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-sm text-muted-foreground whitespace-nowrap">
                          {dateStr}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Card List */}
            <div className="md:hidden divide-y divide-border">
              {sorted.map((rec, idx) => {
                const levelCfg = getLevelConfig(rec.performanceLevel);
                const dateStr = new Date(
                  Number(rec.timestamp / 1_000_000n),
                ).toLocaleString();
                const cardKey = `mobile-${rec.studentName}-${rec.timestamp.toString()}`;
                return (
                  <div
                    key={cardKey}
                    data-ocid={`history.row.${idx + 1}`}
                    className="p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-foreground">
                          {rec.studentName}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {dateStr}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-lg font-bold gradient-text">
                          {rec.predictedFinalScore.toFixed(1)}
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-xs font-semibold border ${levelCfg.className}`}
                        >
                          {levelCfg.label}
                        </Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {[
                        { label: "Study Hrs", value: rec.studyHours },
                        {
                          label: "Attendance",
                          value: `${rec.attendancePercentage}%`,
                        },
                        { label: "Assignment", value: rec.assignmentMarks },
                        { label: "Internal", value: rec.internalMarks },
                        { label: "Previous", value: rec.previousExamMarks },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="bg-secondary/50 rounded-lg p-2 text-center"
                        >
                          <p className="text-muted-foreground">{item.label}</p>
                          <p className="font-semibold text-foreground">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Record count footer */}
        {!isLoading && !isError && sorted.length > 0 && (
          <p className="text-center text-sm text-muted-foreground mt-4">
            Showing {sorted.length} prediction{sorted.length !== 1 ? "s" : ""},
            newest first.
          </p>
        )}
      </div>
    </main>
  );
}

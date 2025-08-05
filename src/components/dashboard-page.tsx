"use client";

import { useState } from "react";
import * as XLSX from "xlsx";
import { BarChart as BarChartIcon, FileUp, LineChart as LineChartIcon, Loader2, PieChart as PieChartIcon, ScatterChart as ScatterChartIcon, Sparkles } from "lucide-react";
import { summarizeData } from "@/ai/flows/summarize-data";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bar,
  Line,
  Pie,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  LineChart,
  PieChart,
  ScatterChart,
  Cell,
} from "recharts";

type ChartType = "bar" | "line" | "pie" | "scatter";
type DataRow = { [key: string]: string | number };

export default function DashboardPage() {
  const [data, setData] = useState<DataRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [xAxis, setXAxis] = useState<string>("");
  const [yAxis, setYAxis] = useState<string>("");
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [aiSummary, setAiSummary] = useState<string>("");
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const binaryStr = e.target?.result;
        if (!binaryStr) throw new Error("File could not be read.");
        const workbook = XLSX.read(binaryStr, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json<DataRow>(worksheet);

        if (jsonData.length === 0) {
          throw new Error("Excel file is empty or format is incorrect.");
        }

        const newHeaders = Object.keys(jsonData[0]);
        setData(jsonData);
        setHeaders(newHeaders);
        setXAxis(newHeaders[0] || "");
        setYAxis(newHeaders.length > 1 ? newHeaders[1] : newHeaders[0] || "");
        setAiSummary("");
        toast({
          title: "Upload Successful",
          description: `Processed ${jsonData.length} rows from your file.`,
        });
      } catch (error) {
        console.error("Error parsing file:", error);
        toast({
          variant: "destructive",
          title: "Upload Failed",
          description: error instanceof Error ? error.message : "Could not process the Excel file.",
        });
        setData([]);
        setHeaders([]);
      } finally {
        setIsUploading(false);
      }
    };
    reader.onerror = () => {
        setIsUploading(false);
        toast({
          variant: "destructive",
          title: "File Read Error",
          description: "There was an error reading the file.",
        });
    }
    reader.readAsBinaryString(file);
    if(event.target) event.target.value = '';
  };

  const handleGenerateSummary = async () => {
    if (data.length === 0) {
      toast({
        variant: "destructive",
        title: "No data available",
        description: "Please upload an Excel file first.",
      });
      return;
    }
    setIsLoadingSummary(true);
    setAiSummary("");
    try {
      const csvHeader = headers.join(',') + '\n';
      const csvRows = data.slice(0, 100).map(row => headers.map(header => JSON.stringify(row[header])).join(',')).join('\n');
      const result = await summarizeData({ excelData: csvHeader + csvRows });
      setAiSummary(result.summary);
    } catch (error) {
      console.error("Error generating summary:", error);
      toast({
        variant: "destructive",
        title: "AI Summary Failed",
        description: "Could not generate insights for the data.",
      });
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const PIE_COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

  const renderChart = () => {
    if (data.length === 0 || !xAxis || !yAxis) return <div className="flex h-full items-center justify-center text-muted-foreground">Please configure chart axes.</div>;

    const numericYData = data.map(row => ({
      ...row,
      [yAxis]: typeof row[yAxis] === 'string' ? parseFloat((row[yAxis] as string).replace(/[^0-9.-]+/g,"")) : row[yAxis],
    })).filter(row => row[yAxis] !== null && !isNaN(row[yAxis] as number));
    
    if(numericYData.length === 0 && chartType !== 'pie') {
        return <div className="flex h-full items-center justify-center text-destructive-foreground bg-destructive/80 p-4 rounded-md">The selected Y-axis column ('{yAxis}') does not contain numeric data.</div>
    }

    switch (chartType) {
      case "bar":
        return (
          <BarChart data={numericYData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey={xAxis} tickLine={false} axisLine={false} tickMargin={8} stroke="hsl(var(--muted-foreground))" />
            <YAxis tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" />
            <Tooltip cursor={{ fill: "hsl(var(--muted))" }} content={<ChartTooltipContent />} />
            <Bar dataKey={yAxis} fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        );
      case "line":
        return (
          <LineChart data={numericYData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey={xAxis} tickLine={false} axisLine={false} tickMargin={8} stroke="hsl(var(--muted-foreground))" />
            <YAxis tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} content={<ChartTooltipContent />} />
            <Line type="monotone" dataKey={yAxis} stroke="hsl(var(--primary))" strokeWidth={2} dot={true} />
          </LineChart>
        );
      case "pie":
        const pieData = data.reduce((acc, row) => {
            const name = row[xAxis];
            const value = parseFloat(String(row[yAxis]).replace(/[^0-9.-]+/g,""));
            if (name && !isNaN(value)) {
                const existing = acc.find(item => item.name === name);
                if (existing) {
                    existing.value += value;
                } else {
                    acc.push({ name: String(name), value });
                }
            }
            return acc;
        }, [] as { name: string; value: number }[]).filter(item => item.value > 0);

        if (pieData.length === 0) return <div className="flex h-full items-center justify-center text-muted-foreground">No valid data for Pie Chart.</div>
        
        return (
            <PieChart>
                <Tooltip content={<ChartTooltipContent nameKey="name" />} />
                <Legend />
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="80%" label>
                    {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                </Pie>
            </PieChart>
        );
      case "scatter":
        const scatterData = numericYData.map(row => ({
          x: row[xAxis],
          y: row[yAxis]
        }));
        return (
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="category" dataKey="x" name={xAxis} stroke="hsl(var(--muted-foreground))" />
            <YAxis type="number" dataKey="y" name={yAxis} stroke="hsl(var(--muted-foreground))" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<ChartTooltipContent />} />
            <Scatter name={yAxis} data={scatterData} fill="hsl(var(--primary))" />
          </ScatterChart>
        );
      default:
        return null;
    }
  };

  return (
    <main className="flex flex-1 flex-col gap-4 bg-background p-4 md:gap-8 md:p-8">
      {data.length === 0 ? (
        <div className="flex h-full min-h-[calc(100vh-12rem)] items-center justify-center">
            <Card className="w-full max-w-xl text-center shadow-lg animate-in fade-in-50">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FileUp className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl font-headline">Analyze Your Data Instantly</CardTitle>
                <CardDescription>Upload your .xls or .xlsx file to generate charts and AI-powered insights.</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="file-upload" className="sr-only">Upload Excel File</Label>
                  <Input id="file-upload" type="file" accept=".xlsx, .xls, .csv" onChange={handleFileUpload} className="h-12 cursor-pointer file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-primary-foreground hover:file:bg-primary/90" disabled={isUploading} />
                </div>
                {isUploading && <div className="mt-4 flex items-center justify-center text-sm text-muted-foreground"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Processing your file...</div>}
              </CardContent>
            </Card>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in-50">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Chart Configuration</CardTitle>
                        <CardDescription>Select columns to visualize.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="x-axis">X-Axis</Label>
                            <Select value={xAxis} onValueChange={setXAxis}>
                                <SelectTrigger id="x-axis"><SelectValue placeholder="Select X-Axis" /></SelectTrigger>
                                <SelectContent>{headers.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}</SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="y-axis">Y-Axis</Label>
                            <Select value={yAxis} onValueChange={setYAxis}>
                                <SelectTrigger id="y-axis"><SelectValue placeholder="Select Y-Axis" /></SelectTrigger>
                                <SelectContent>{headers.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}</SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="chart-type">Chart Type</Label>
                            <Select value={chartType} onValueChange={(v) => setChartType(v as ChartType)}>
                                <SelectTrigger id="chart-type"><SelectValue placeholder="Select Chart Type" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="bar"><BarChartIcon className="mr-2 h-4 w-4 inline-block"/>Bar Chart</SelectItem>
                                    <SelectItem value="line"><LineChartIcon className="mr-2 h-4 w-4 inline-block"/>Line Chart</SelectItem>
                                    <SelectItem value="pie"><PieChartIcon className="mr-2 h-4 w-4 inline-block"/>Pie Chart</SelectItem>
                                    <SelectItem value="scatter"><ScatterChartIcon className="mr-2 h-4 w-4 inline-block"/>Scatter Chart</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                <Card className="md:col-span-1 lg:col-span-2">
                    <CardHeader>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <CardTitle>AI-Powered Insights</CardTitle>
                                <CardDescription>A summary of key trends in your data.</CardDescription>
                            </div>
                            <Button onClick={handleGenerateSummary} disabled={isLoadingSummary}>
                                {isLoadingSummary ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                                Generate Insights
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="min-h-[160px]">
                        {isLoadingSummary ? (
                            <div className="space-y-3 pt-2">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-4/5" />
                            </div>
                        ) : aiSummary ? (
                            <p className="text-sm leading-relaxed">{aiSummary}</p>
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center text-center">
                                <Sparkles className="h-8 w-8 text-muted-foreground/50 mb-2" />
                                <p className="text-sm text-muted-foreground">Click "Generate Insights" to get an AI summary of your data.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
            
            <Card className="lg:col-span-3">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>Visualization</CardTitle>
                  <Label htmlFor="file-upload-replace" className="cursor-pointer">
                      <Button variant="outline" asChild>
                          <span><FileUp className="mr-2 h-4 w-4" />Replace File</span>
                      </Button>
                      <Input id="file-upload-replace" type="file" accept=".xlsx, .xls, .csv" onChange={handleFileUpload} className="sr-only" disabled={isUploading}/>
                  </Label>
                </div>
              </CardHeader>
              <CardContent>
                  <ChartContainer config={{}} className="h-[450px] w-full">
                    <ResponsiveContainer>
                        {renderChart()}
                    </ResponsiveContainer>
                  </ChartContainer>
              </CardContent>
            </Card>
        </div>
      )}
    </main>
  );
}

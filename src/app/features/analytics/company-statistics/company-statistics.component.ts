import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js/auto';
import { Router } from '@angular/router';

// =========================
// SERVICES (API ANALYTICS)
// =========================
import { TaskAnalyticsService } from '../../../core/services/task-analytics.service';
import { ProjectAnalyticsService } from '../../../core/services/project-analytics.service';
import { PurchaseRequestAnalyticsService } from '../../../core/services/purchase-request-analytics.service';
import { PerformanceAnalyticsService } from '../../../core/services/performance-analytics.service';

@Component({
  selector: 'app-company-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './company-statistics.component.html',
  styleUrls: ['./company-statistics.component.css']
})
export class CompanyStatisticsComponent implements OnInit, AfterViewInit, OnDestroy {

  // =========================
  // UI STATE
  // =========================
  loading = true;
  private viewReady = false;

  // =========================
  // API DATA CACHE
  // =========================
  private taskData: any;
  private projectData: any;
  private prData: any;
  private performanceData: any;

  // =========================
  // CHART INSTANCES
  // =========================
  private charts: Chart[] = [];

  // =========================
  // CANVAS REFERENCES
  // =========================
  @ViewChild('taskCanvas') taskCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('projectCanvas') projectCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('prCanvas') prCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('performanceCanvas') performanceCanvas?: ElementRef<HTMLCanvasElement>;

  constructor(
    private taskService: TaskAnalyticsService,
    private projectService: ProjectAnalyticsService,
    private prService: PurchaseRequestAnalyticsService,
    private performanceService: PerformanceAnalyticsService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  // =========================
  // INIT
  // =========================
  ngOnInit(): void {
    console.log("📊 Dashboard init");
    this.loadAllData();
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.tryRender();
  }

  // =========================
  // LOAD ALL ANALYTICS DATA
  // =========================
  private loadAllData(): void {

    this.taskService.getTaskAnalytics().subscribe(res => {
      this.taskData = res;
      this.tryRender();
    });

    this.projectService.getProjectAnalytics().subscribe(res => {
      this.projectData = res;
      this.tryRender();
    });

    this.prService.getPRAnalytics().subscribe(res => {
      this.prData = res;
      this.tryRender();
    });

    this.performanceService.getPerformanceAnalytics().subscribe(res => {
      this.performanceData = res;
      this.tryRender();
    });
  }

  // =========================
  // SAFE RENDER CHECK
  // =========================
  private tryRender(): void {

    if (!this.viewReady) return;

    // wait until all API calls are done
    if (!this.taskData ||
        !this.projectData ||
        !this.prData ||
        !this.performanceData) {
      return;
    }

    this.loading = false;

    // force Angular DOM update before Chart.js
    this.cdr.detectChanges();

    setTimeout(() => {
      requestAnimationFrame(() => this.renderCharts());
    });
  }

  // =========================
  // CHART FACTORY (CLEAN CORE)
  // =========================
  private createChart(
    canvas: ElementRef<HTMLCanvasElement>,
    labels: string[],
    data: number[]
  ): Chart {

    return new Chart(canvas.nativeElement, {
      type: 'pie',
      data: {
        labels,
        datasets: [{ data }]
      }
    });
  }

  // =========================
  // RENDER ALL CHARTS
  // =========================
  private renderCharts(): void {

    console.log("🎨 Rendering charts...");

    const canvases = [
      this.taskCanvas,
      this.projectCanvas,
      this.prCanvas,
      this.performanceCanvas
    ];

    if (canvases.some(c => !c?.nativeElement)) {
      console.warn("❌ Canvas not ready");
      return;
    }

    // destroy previous charts (important for navigation)
    this.destroyCharts();

    // =========================
    // TASKS CHART
    // =========================
    this.charts.push(
      this.createChart(
        this.taskCanvas!,
        ['Todo', 'In Progress', 'Done'],
        [
          this.taskData.todo ?? 0,
          this.taskData.in_progress ?? 0,
          this.taskData.done ?? 0
        ]
      )
    );

    // =========================
    // PROJECTS CHART
    // =========================
    this.charts.push(
      this.createChart(
        this.projectCanvas!,
        ['Active', 'Completed'],
        [
          this.projectData.active ?? 0,
          this.projectData.completed ?? 0
        ]
      )
    );

    // =========================
    // PURCHASE REQUESTS
    // =========================
    this.charts.push(
      this.createChart(
        this.prCanvas!,
        ['Pending', 'Approved', 'Rejected', 'Paid'],
        [
          this.prData.pending ?? 0,
          this.prData.approved ?? 0,
          this.prData.rejected ?? 0,
          this.prData.paid ?? 0
        ]
      )
    );

    // =========================
    // PERFORMANCE
    // =========================
    this.charts.push(
      this.createChart(
        this.performanceCanvas!,
        ['On Time', 'Late', 'Failed'],
        [
          this.performanceData.on_time ?? 0,
          this.performanceData.late ?? 0,
          this.performanceData.failed ?? 0
        ]
      )
    );

    console.log("✅ Charts rendered");
  }

  // =========================
  // DESTROY ALL CHARTS
  // =========================
  private destroyCharts(): void {
    this.charts.forEach(chart => chart.destroy());
    this.charts = [];
  }

  // =========================
  // CLEANUP
  // =========================
  ngOnDestroy(): void {
    this.destroyCharts();
  }

  // =========================
  // NAVIGATION
  // =========================
  goBack(): void {
    this.router.navigate(['/operations/admin']);
  }
}
import { Injectable, Logger } from '@nestjs/common';
import { SchedulerRegistry } from '@nestjs/schedule';
import { CronJob } from 'cron';

@Injectable()
export class TaskService {
  private readonly logger = new Logger(TaskService.name);

  constructor(private schedulerRegistry: SchedulerRegistry) {}

  // 动态添加任务
  addCronJob(name: string, cronTime: string, cb: () => Promise<void>) {
    if (this.schedulerRegistry.getCronJobs().has(name)) {
      this.logger.warn(`任务 ${name} 已存在`);
      return;
    }

    const job = new CronJob(
      cronTime,
      async () => {
        this.logger.log(`执行任务：${name}`);
        try {
          await cb();
        } catch (e) {
          this.logger.error(`任务 ${name} 失败：`, e);
        }
      },
      null,
      true,
      'Asia/Shanghai',
    );

    this.schedulerRegistry.addCronJob(name, job);
    job.start();
    this.logger.log(`已添加动态任务：${name} [${cronTime}]`);
  }

  // 停止任务
  stopCronJob(name: string) {
    const job = this.schedulerRegistry.getCronJob(name);
    job?.stop();
  }

  // 删除任务
  deleteCronJob(name: string) {
    this.schedulerRegistry.deleteCronJob(name);
  }

  // 查看所有任务
  listJobs() {
    const jobs = this.schedulerRegistry.getCronJobs();
    const result: { name: string; running: boolean; nextRun: Date }[] = [];
    jobs.forEach((job: any, name) => {
      result.push({
        name,
        running: job.running,
        nextRun: job.nextDate?.toJSDate(),
      });
    });
    return result;
  }
}

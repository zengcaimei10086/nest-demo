import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { TaskService } from './task.service';

@Controller('tasks')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Get()
  list() {
    return this.taskService.listJobs();
  }

  @Post()
  add(@Body() body: { name: string; cron: string }) {
    // 示例：自定义任务，这里用备份做演示
    this.taskService.addCronJob(body.name, body.cron, async () => {
      console.log('自定义任务执行');
    });
    return { ok: true };
  }

  @Delete(':name')
  remove(@Param('name') name: string) {
    this.taskService.deleteCronJob(name);
    return { ok: true };
  }
}
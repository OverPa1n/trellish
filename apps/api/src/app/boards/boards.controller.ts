import { Body, Controller, Delete, Get, Param, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { BoardsService } from './services/boards.service';
import { CreateBoardBody, UpdateBoardBody } from './dto/boards.dto';

@Controller('boards')
export class BoardsController {
      constructor(private readonly svc: BoardsService) {}

  @Get()
  getAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  create(@Body() body: CreateBoardBody) {
    return this.svc.create({ name: body.name });
  }

  @Patch(':id')
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  update(@Param('id') id: string, @Body() body: UpdateBoardBody) {
    return this.svc.update(id, { name: body.name });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    this.svc.remove(id);
    return { ok: true };
  }
}

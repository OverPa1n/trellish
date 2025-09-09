import { Injectable, NotFoundException } from '@nestjs/common';
import { Board, CreateBoardDto, UpdateBoardDto } from '@trellish/models';
import { randomUUID } from 'crypto';

@Injectable()
export class BoardsService {
    private boards: Board[] = [];

    findAll(): Board[] {
        return [...this.boards];
    }

    findOne(id: string): Board {
        const found = this.boards.find(b => b.id === id);
        if (!found) throw new NotFoundException(`Board ${id} not found`);
        return found;
    }

    create(dto: CreateBoardDto): Board {
        const now = new Date().toISOString();
        const board: Board = {
            id: randomUUID(),
            name: dto.name.trim(),
            createdAt: now,
            updatedAt: now,
        };
        this.boards.push(board);
        return board;
    }

    update(id: string, dto: UpdateBoardDto): Board {
        const idx = this.boards.findIndex(b => b.id === id);
        if (idx === -1) throw new NotFoundException(`Board ${id} not found`);
        const existing = this.boards[idx];
        const updated: Board = {
            ...existing,
            ...dto,
            updatedAt: new Date().toISOString(),
        };
        this.boards[idx] = updated;
        return updated;
    }

    remove(id: string): void {
        const before = this.boards.length;
        this.boards = this.boards.filter(b => b.id !== id);
        if (this.boards.length === before) {
            throw new NotFoundException(`Board ${id} not found`);
        }
    }
}

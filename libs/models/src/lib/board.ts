export interface Board {
  id: string;
  name: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export interface CreateBoardDto {
  name: string;
}

export interface UpdateBoardDto {
  name?: string;
}
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
export enum BookStatus { AVAILABLE = 'AVAILABLE',
  UNAVAILABLE = 'UNAVAILABLE' }
@Entity('books')
export class Book {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 150 }) title: string;
  @Column({ length: 20, unique: true, update: false }) isbn: string;
  @Column({ type: 'text', nullable: true }) description: string | null;
  @Column({ type: 'float' }) price: number;
  @Column({ type: 'int', default: 0 }) stock: number;
  @Column({ type: 'int' }) year: number;
  @Column({ type: 'enum', enum: BookStatus,
    default: BookStatus.AVAILABLE }) status: BookStatus;
  @Column({ type: 'varchar', nullable: true }) cover: string | null;
}
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type LeaveTypeDocument = HydratedDocument<LeaveType>;

@Schema({ timestamps: true })
export class LeaveType {
  @Prop({ required: true, unique: true })
  code: string; // e.g. ANNUAL

  @Prop({ required: true })
  name: string; // e.g. Annual Leave

  @Prop({ required: true, enum: ['PAID', 'UNPAID'] })
  category: 'PAID' | 'UNPAID';

  @Prop({ default: true })
  isActive: boolean;
}

export const LeaveTypeSchema = SchemaFactory.createForClass(LeaveType);
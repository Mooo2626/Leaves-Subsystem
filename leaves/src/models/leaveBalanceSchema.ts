import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { LeaveTypeSchema } from './leaveTypeSchema';

export type LeaveBalanceSchemaDocument = HydratedDocument<LeaveBalanceSchema>;

@Schema({ timestamps: true })
export class LeaveBalanceSchema {
  @Prop({ required: true })
  employeeId: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'LeaveType', required: true })
  leaveType: mongoose.Types.ObjectId;

  @Prop({ default: 0 })
  accrued: number;

  @Prop({ default: 0 })
  taken: number;

  @Prop({ default: 0 })
  pending: number;

  @Prop({ default: 0 })
  carryOver: number;
}

export const LeaveBalanceSchemaModel = SchemaFactory.createForClass(LeaveBalanceSchema);
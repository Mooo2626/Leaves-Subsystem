import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';

export type LeavePolicyDocument = HydratedDocument<LeavePolicy>;

@Schema({ timestamps: true })
export class LeavePolicy {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'LeaveType', required: true })
  leaveType: mongoose.Types.ObjectId;

  @Prop({ required: true })
  annualAllowance: number;

  @Prop({ default: false })
  accruesMonthly: boolean;

  @Prop({ default: false })
  carriesOver: boolean;

  @Prop({ default: 0 })
  maxCarryOverDays: number;

  @Prop({ enum: ['HIRE_DATE', 'WORK_START'], default: 'HIRE_DATE' })
  resetBasedOn: string;
}

export const LeavePolicySchema = SchemaFactory.createForClass(LeavePolicy);
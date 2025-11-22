import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';

export type LeaveRequestSchemaDocument = HydratedDocument<LeaveRequestSchema>;

@Schema({ timestamps: true })
export class LeaveRequestSchema {
  @Prop({ required: true })
  employeeId: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'LeaveType', required: true })
  leaveType: mongoose.Types.ObjectId;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop()
  reason: string;

  @Prop()
  documentUrl: string;

  @Prop({
    enum: ['PENDING', 'APPROVED_MANAGER', 'APPROVED_HR', 'REJECTED'],
    default: 'PENDING',
  })
  status: string;

  @Prop()
  managerComment: string;

  @Prop()
  hrComment: string;
}

export const LeaveRequestSchemaModel = SchemaFactory.createForClass(LeaveRequestSchema);
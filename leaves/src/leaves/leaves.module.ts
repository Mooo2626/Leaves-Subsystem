import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
// fixed import paths (leaves.module.ts is in src/leaves, models are in src/models)
import { LeaveTypeSchema } from '../models/leaveTypeSchema';
import { LeavePolicySchema } from '../models/leavePolicySchema';
import { LeaveBalanceSchemaModel } from '../models/leaveBalanceSchema';
import { LeaveRequestSchemaModel } from '../models/leaveRequestSchema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'LeaveType', schema: LeaveTypeSchema },
      { name: 'LeavePolicy', schema: LeavePolicySchema },
      { name: 'LeaveBalance', schema: LeaveBalanceSchemaModel },
      { name: 'LeaveRequest', schema: LeaveRequestSchemaModel },
    ])
  ],
 
})
export class LeavesModule {}
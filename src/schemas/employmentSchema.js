import { z } from 'zod'

export const employmentSchema = z
  .object({
    employmentType: z.enum(
      ['full_time', 'part_time', 'self_employed', 'unemployed', 'student'],
      { message: 'Select an employment type' }
    ),
    jobTitle: z.string().optional(),
    company: z.string().optional(),
    startDate: z.string().optional(),
    businessName: z.string().optional(),
    yearsOfExperience: z
      .string()
      .regex(/^\d+$/, 'Enter a valid number')
      .min(1, 'Years of experience is required'),
  })
  .superRefine((data, ctx) => {
    const employed = ['full_time', 'part_time', 'self_employed']
    if (employed.includes(data.employmentType)) {
      if (!data.jobTitle || data.jobTitle.trim().length < 2) {
        ctx.addIssue({
          path: ['jobTitle'],
          code: 'custom',
          message: 'Job title is required',
        })
      }
      if (!data.company || data.company.trim().length < 2) {
        ctx.addIssue({
          path: ['company'],
          code: 'custom',
          message: 'Company name is required',
        })
      }
      if (!data.startDate || data.startDate.trim().length < 1) {
        ctx.addIssue({
          path: ['startDate'],
          code: 'custom',
          message: 'Start date is required',
        })
      }
    }
    if (data.employmentType === 'self_employed') {
      if (!data.businessName || data.businessName.trim().length < 2) {
        ctx.addIssue({
          path: ['businessName'],
          code: 'custom',
          message: 'Business name is required',
        })
      }
    }
  })

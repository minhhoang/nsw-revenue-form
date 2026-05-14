import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { z } from 'zod'
import { submitEnquiry } from '../features/enquiry/enquirySlice'

const enquiryFormSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  email: z.string().trim().pipe(z.email('Enter a valid email address.')),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9 +()-]{8,20}$/, 'Enter a valid phone number'),
  enquiryType: z.string().min(1, 'Select an enquiry type'),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter at least 10 characters')
    .max(500, 'Please keep your enquiry under 500 characters'),
})

const enquiryTypes = [
  'Land tax',
  'Payroll tax',
  'Duties',
  'Fines and fees',
  'Grants and schemes',
  'Other',
]

function FieldError({ message }) {
  return message ? <p className="field-error">{message}</p> : null
}

function EnquiryForm() {
  const dispatch = useDispatch()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      enquiryType: '',
      message: '',
    },
  })

  function onSubmit(data) {
    dispatch(
      submitEnquiry({
        ...data,
        submittedAt: new Date().toISOString(),
      }),
    )
    reset()
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-grid">
        <label>
          <span>
            First name <span className="required">*</span>
          </span>
          <input type="text" autoComplete="first-name" {...register('firstName')} />
          <FieldError message={errors.firstName?.message} />
        </label>

        <label>
          <span>
            Last name <span className="required">*</span>
          </span>
          <input type="text" autoComplete="last-name" {...register('lastName')} />
          <FieldError message={errors.lastName?.message} />
        </label>
      </div>

      <div className="form-grid">
        <label>
          <span>
            Email <span className="required">*</span>
          </span>
          <input type="email" autoComplete="email" {...register('email')} />
          <FieldError message={errors.email?.message} />
        </label>

        <label>
          <span>
            Phone <span className="required">*</span>
          </span>
          <input type="tel" autoComplete="tel" {...register('phone')} />
          <FieldError message={errors.phone?.message} />
        </label>
      </div>

      <label>
        <span>
          Enquiry type <span className="required">*</span>
        </span>
        <select {...register('enquiryType')}>
          <option value="">Select an enquiry type</option>
          {enquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <FieldError message={errors.enquiryType?.message} />
      </label>

      <label>
        <span>
          Message <span className="required">*</span>
        </span>
        <textarea rows="6" {...register('message')} />
        <FieldError message={errors.message?.message} />
      </label>

      <button className="primary-button" type="submit" disabled={isSubmitting}>
        Submit enquiry
      </button>
    </form>
  )
}

export default EnquiryForm

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/, 'Phone must be in format (000) 000-0000'),
  email: z.string().email('Invalid email'),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  preferredAMPM: z.enum(['AM', 'PM']),
  alternativeDate: z.string().optional(),
  alternativeTime: z.string().optional(),
  alternativeAMPM: z.enum(['AM', 'PM']).optional(),
  preferredDays: z.array(z.string()).min(1, 'Select at least one preferred day'),
  firstTattoo: z.enum(['yes', 'no']),
  heardAbout: z.string().min(1, 'Please select how you heard about us'),
  city: z.string().min(1, 'City is required'),
  tattooColor: z.enum(['black-grey', 'color']),
  size: z.string().min(1, 'Size is required'),
  placement: z.string().min(1, 'Placement is required'),
  tattooIdeas: z.string().min(10, 'Please describe your tattoo ideas in detail'),
  reference1: z.any().refine((file) => file?.length > 0, 'Reference image 1 is required'),
  reference2: z.any().optional(),
  reference3: z.any().optional(),
  reference4: z.any().optional(),
  reference5: z.any().optional(),
  additionalLinks: z.string().optional(),
  medicalInfo: z.string().optional(),
  termsAccepted: z.boolean().refine((val) => val === true, 'You must accept the terms and conditions'),
});

type FormData = z.infer<typeof formSchema>;

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [phoneInput, setPhoneInput] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      preferredAMPM: 'AM',
      alternativeAMPM: 'AM',
      preferredDays: [],
    },
  });

  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length === 0) return '';
    if (cleaned.length <= 3) return `(${cleaned}`;
    if (cleaned.length <= 6) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setPhoneInput(formatted);
    setValue('phone', formatted);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const formData = new FormData();
      formData.append('firstName', data.firstName);
      formData.append('lastName', data.lastName);
      formData.append('phone', data.phone);
      formData.append('email', data.email);
      formData.append('preferredDate', data.preferredDate);
      formData.append('preferredTime', `${data.preferredTime} ${data.preferredAMPM}`);
      formData.append('alternativeDate', data.alternativeDate || '');
      formData.append('alternativeTime', data.alternativeTime ? `${data.alternativeTime} ${data.alternativeAMPM}` : '');
      formData.append('preferredDays', data.preferredDays.join(', '));
      formData.append('firstTattoo', data.firstTattoo);
      formData.append('heardAbout', data.heardAbout);
      formData.append('city', data.city);
      formData.append('tattooColor', data.tattooColor);
      formData.append('size', data.size);
      formData.append('placement', data.placement);
      formData.append('tattooIdeas', data.tattooIdeas);
      formData.append('additionalLinks', data.additionalLinks || '');
      formData.append('medicalInfo', data.medicalInfo || '');

      if (data.reference1?.length > 0) formData.append('files', data.reference1[0]);
      if (data.reference2?.length > 0) formData.append('files', data.reference2[0]);
      if (data.reference3?.length > 0) formData.append('files', data.reference3[0]);
      if (data.reference4?.length > 0) formData.append('files', data.reference4[0]);
      if (data.reference5?.length > 0) formData.append('files', data.reference5[0]);

      const response = await fetch('/api/submit-booking', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setSubmitMessage({ type: 'success', text: 'Form submitted successfully! Check your email for confirmation.' });
    } catch (error) {
      setSubmitMessage({ type: 'error', text: 'Failed to submit form. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 py-12 px-4 sm:px-6 lg:px-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-black text-white mb-2 uppercase tracking-tighter">
            Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-pink-500 to-rose-500">Tattoo</span>
          </h1>
          <p className="text-white/80 text-lg font-light">Premium custom tattoo booking form</p>
        </div>

        {/* Info Box */}
        <div className="bg-black/40 border-2 border-pink-500/50 backdrop-blur-sm rounded-lg p-6 mb-8">
          <h2 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
            <span className="text-pink-400">⚡</span> Please Read Before Filling Out
          </h2>
          <ul className="text-white/80 text-sm space-y-2">
            <li>✦ Design compatibility is prioritized first</li>
            <li>✦ I'll email you a quote & available slots after review</li>
            <li>✦ A deposit via E-transfer is required to confirm</li>
            <li>✦ No minors or placements on fingers, hands, behind ear, or neck</li>
            <li>✦ Check your spam/junk folder after submitting</li>
          </ul>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="bg-black/60 backdrop-blur-md border-2 border-pink-500/30 rounded-2xl p-8 space-y-8">
          {submitMessage && (
            <div
              className={`p-4 rounded-lg font-semibold ${
                submitMessage.type === 'success'
                  ? 'bg-green-500/20 text-green-200 border border-green-500'
                  : 'bg-red-500/20 text-red-200 border border-red-500'
              }`}
            >
              {submitMessage.text}
            </div>
          )}

          {/* Name Section */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg uppercase tracking-wide">Your Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">
                  First Name <span className="text-pink-400">*</span>
                </label>
                <input
                  {...register('firstName')}
                  className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition"
                  placeholder="First Name"
                />
                {errors.firstName && <p className="text-red-400 text-sm mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">
                  Last Name <span className="text-pink-400">*</span>
                </label>
                <input
                  {...register('lastName')}
                  className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition"
                  placeholder="Last Name"
                />
                {errors.lastName && <p className="text-red-400 text-sm mt-1">{errors.lastName.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Phone Number <span className="text-pink-400">*</span>
                </label>
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={handlePhoneChange}
                  className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition"
                  placeholder="(000) 000-0000"
                />
                {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">
                  Email <span className="text-pink-400">*</span>
                </label>
                <input
                  {...register('email')}
                  type="email"
                  className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition"
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">
                City <span className="text-pink-400">*</span>
              </label>
              <input
                {...register('city')}
                className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition"
                placeholder="Your city"
              />
              {errors.city && <p className="text-red-400 text-sm mt-1">{errors.city.message}</p>}
            </div>
          </div>

          {/* Appointment Section */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg uppercase tracking-wide">Appointment Dates</h3>

            <div>
              <label className="block text-white font-semibold mb-2">
                Preferred Appointment Date <span className="text-pink-400">*</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                <input {...register('preferredDate')} type="date" className="col-span-1 bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition" />
                <input {...register('preferredTime')} type="time" className="col-span-1 bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition" />
                <select {...register('preferredAMPM')} className="col-span-1 bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition">
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
              {errors.preferredDate && <p className="text-red-400 text-sm mt-1">{errors.preferredDate.message}</p>}
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Alternative Appointment Date</label>
              <div className="grid grid-cols-3 gap-3">
                <input {...register('alternativeDate')} type="date" className="col-span-1 bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition" />
                <input {...register('alternativeTime')} type="time" className="col-span-1 bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition" />
                <select {...register('alternativeAMPM')} className="col-span-1 bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition">
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">
                Preferred Appointment Days <span className="text-pink-400">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                  <label key={day} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      value={day}
                      {...register('preferredDays')}
                      className="w-4 h-4 rounded border-2 border-white/30 bg-white/10 accent-pink-500 cursor-pointer"
                    />
                    <span className="text-white/80 group-hover:text-pink-400 transition">{day}</span>
                  </label>
                ))}
              </div>
              {errors.preferredDays && <p className="text-red-400 text-sm mt-1">{errors.preferredDays.message}</p>}
            </div>
          </div>

          {/* Tattoo Info Section */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg uppercase tracking-wide">Tattoo Details</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Is this your first tattoo? <span className="text-pink-400">*</span>
                </label>
                <select {...register('firstTattoo')} className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition">
                  <option value="">Select...</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
                {errors.firstTattoo && <p className="text-red-400 text-sm mt-1">{errors.firstTattoo.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  How did you hear about me? <span className="text-pink-400">*</span>
                </label>
                <select {...register('heardAbout')} className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition">
                  <option value="">Select...</option>
                  <option value="instagram">Instagram</option>
                  <option value="friend">Friend Referral</option>
                  <option value="google">Google</option>
                  <option value="other">Other</option>
                </select>
                {errors.heardAbout && <p className="text-red-400 text-sm mt-1">{errors.heardAbout.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Color Style <span className="text-pink-400">*</span>
                </label>
                <select {...register('tattooColor')} className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white rounded-lg px-4 py-3 outline-none transition">
                  <option value="">Select...</option>
                  <option value="black-grey">Black & Grey</option>
                  <option value="color">Color</option>
                </select>
                {errors.tattooColor && <p className="text-red-400 text-sm mt-1">{errors.tattooColor.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Size (Inches) <span className="text-pink-400">*</span>
                </label>
                <input {...register('size')} className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition" placeholder="e.g., 3x3" />
                {errors.size && <p className="text-red-400 text-sm mt-1">{errors.size.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Placement <span className="text-pink-400">*</span>
                </label>
                <input {...register('placement')} className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition" placeholder="e.g., Arm, Leg" />
                {errors.placement && <p className="text-red-400 text-sm mt-1">{errors.placement.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">
                Describe Your Tattoo Ideas <span className="text-pink-400">*</span>
              </label>
              <textarea
                {...register('tattooIdeas')}
                className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition resize-none h-24"
                placeholder="Be as specific as possible about what you want..."
              ></textarea>
              {errors.tattooIdeas && <p className="text-red-400 text-sm mt-1">{errors.tattooIdeas.message}</p>}
            </div>
          </div>

          {/* File Uploads */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg uppercase tracking-wide">Reference Images</h3>

            {([1, 2, 3, 4, 5] as const).map((num) => {
              const fieldName = `reference${num}` as any;
              return (
                <div key={num}>
                  <label className="block text-white font-semibold mb-2">
                    Reference Image {num} {num === 1 && <span className="text-pink-400">*</span>}
                  </label>
                  <div className="relative">
                    <input
                      {...register(fieldName)}
                      type="file"
                      accept="image/*"
                      className="w-full opacity-0 absolute inset-0 cursor-pointer z-10"
                    />
                    <div className="bg-white/5 border-2 border-dashed border-pink-500/50 hover:border-pink-500 rounded-lg p-6 text-center transition cursor-pointer">
                      <p className="text-white/80 font-semibold">📁 Click to upload or drag and drop</p>
                      <p className="text-white/40 text-sm">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  </div>
                  {num === 1 && errors.reference1 && <p className="text-red-400 text-sm mt-1">{(errors.reference1 as any)?.message || 'This field is required'}</p>}
                </div>
              );
            })}

            <div>
              <label className="block text-white font-semibold mb-2">Additional Reference Links</label>
              <textarea {...register('additionalLinks')} className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition resize-none h-16" placeholder="Paste any additional reference links here..." ></textarea>
            </div>
          </div>

          {/* Medical Info */}
          <div>
            <label className="block text-white font-semibold mb-2">Medical Information</label>
            <textarea
              {...register('medicalInfo')}
              className="w-full bg-white/10 border-2 border-white/20 focus:border-pink-500 text-white placeholder-white/40 rounded-lg px-4 py-3 outline-none transition resize-none h-20"
              placeholder="Any medical conditions, allergies, or other relevant information..."
            ></textarea>
          </div>

          {/* Terms */}
          <div className="bg-black/40 border-2 border-white/10 rounded-lg p-6 space-y-4">
            <h4 className="text-white font-bold">Terms & Conditions</h4>
            <ul className="text-white/70 text-sm space-y-2">
              <li>✓ A deposit is required to confirm. It will be deducted from the final quote and is non-refundable.</li>
              <li>✓ You have 48 hours to reply after receiving my quote or the slot is not guaranteed.</li>
              <li>✓ A deposit must be sent via E-transfer within 24 hours to secure your reservation.</li>
              <li>✓ Changing your idea completely after reservation requires an additional fee and rescheduling.</li>
              <li>✓ A second rescheduling forfeits the deposit. A new deposit is required from the 3rd reschedule.</li>
              <li>✓ Cancellations or rescheduling must be requested at least 2 days in advance.</li>
            </ul>

            <label className="flex items-center gap-3 cursor-pointer group mt-4">
              <input {...register('termsAccepted')} type="checkbox" className="w-5 h-5 rounded border-2 border-white/30 bg-white/10 accent-pink-500 cursor-pointer" />
              <span className="text-white font-semibold group-hover:text-pink-400 transition">I accept the terms and conditions</span>
            </label>
            {errors.termsAccepted && <p className="text-red-400 text-sm">{errors.termsAccepted.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-pink-500 via-pink-500 to-rose-500 hover:from-pink-600 hover:via-pink-600 hover:to-rose-600 disabled:opacity-50 text-white font-black text-lg py-4 rounded-lg uppercase tracking-widest transition transform hover:scale-105 active:scale-95"
          >
            {isSubmitting ? 'Submitting...' : '⚡ Book Now'}
          </button>

          <p className="text-white/60 text-sm text-center">
            Powered by custom booking system • Check your spam/junk folder after submitting
          </p>
        </form>
      </div>
    </div>
  );
}

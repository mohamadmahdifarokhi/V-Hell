import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  PlusIcon, 
  TrashIcon, 
  ArrowLeftIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { GoalType, AccountabilityType } from '@/types';
import api from '@/utils/api';
import toast from 'react-hot-toast';

const createGoalSchema = z.object({
  title: z.string().min(1, 'عنوان هدف الزامی است'),
  description: z.string().optional(),
  type: z.nativeEnum(GoalType),
  startDate: z.string().min(1, 'تاریخ شروع الزامی است'),
  endDate: z.string().min(1, 'تاریخ پایان الزامی است'),
  milestones: z.array(z.object({
    title: z.string().min(1, 'عنوان مرحله الزامی است'),
    description: z.string().optional(),
    dueDate: z.string().min(1, 'تاریخ مرحله الزامی است'),
  })).min(1, 'حداقل یک مرحله الزامی است'),
  accountabilityType: z.nativeEnum(AccountabilityType),
  charityAmount: z.number().min(0).optional(),
  charityOrganization: z.string().optional(),
  isPublic: z.boolean().default(false),
});

type CreateGoalForm = z.infer<typeof createGoalSchema>;

export default function CreateGoal() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CreateGoalForm>({
    resolver: zodResolver(createGoalSchema),
    defaultValues: {
      type: GoalType.WEEKLY,
      accountabilityType: AccountabilityType.REPUTATION,
      isPublic: false,
      milestones: [{ title: '', description: '', dueDate: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'milestones',
  });

  const watchedAccountabilityType = watch('accountabilityType');

  const onSubmit = async (data: CreateGoalForm) => {
    if (!user) return;

    setLoading(true);
    try {
      await api.post('/goals', data);
      toast.success('هدف با موفقیت ایجاد شد!');
      router.push('/dashboard');
    } catch (error) {
      console.error('Error creating goal:', error);
      toast.error('خطا در ایجاد هدف');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    router.push('/auth');
    return null;
  }

  return (
    <>
      <Head>
        <title>ایجاد هدف جدید - V-Hell</title>
        <meta name="description" content="ایجاد هدف جدید در V-Hell" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 py-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900">ایجاد هدف جدید</h1>
            </div>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="card"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900">اطلاعات کلی</h2>
                
                <div>
                  <label className="label">عنوان هدف *</label>
                  <input
                    {...register('title')}
                    className="input-field"
                    placeholder="مثال: تکمیل پروژه وب‌سایت"
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label className="label">توضیحات</label>
                  <textarea
                    {...register('description')}
                    rows={3}
                    className="input-field"
                    placeholder="توضیحات بیشتر درباره هدف..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">نوع هدف *</label>
                    <select {...register('type')} className="input-field">
                      <option value={GoalType.WEEKLY}>هفتگی</option>
                      <option value={GoalType.MONTHLY}>ماهانه</option>
                      <option value={GoalType.CUSTOM}>سفارشی</option>
                    </select>
                  </div>

                  <div>
                    <label className="label">نوع مسئولیت‌پذیری *</label>
                    <select {...register('accountabilityType')} className="input-field">
                      <option value={AccountabilityType.REPUTATION}>امتیاز</option>
                      <option value={AccountabilityType.CHARITY}>خیریه</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">تاریخ شروع *</label>
                    <input
                      {...register('startDate')}
                      type="date"
                      className="input-field"
                    />
                    {errors.startDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.startDate.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label">تاریخ پایان *</label>
                    <input
                      {...register('endDate')}
                      type="date"
                      className="input-field"
                    />
                    {errors.endDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.endDate.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Charity Information */}
              {watchedAccountabilityType === AccountabilityType.CHARITY && (
                <div className="space-y-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <CurrencyDollarIcon className="h-5 w-5 text-yellow-600" />
                    اطلاعات خیریه
                  </h3>
                  
                  <div>
                    <label className="label">مبلغ تعهد (تومان) *</label>
                    <input
                      {...register('charityAmount', { valueAsNumber: true })}
                      type="number"
                      min="0"
                      className="input-field"
                      placeholder="مثال: 100000"
                    />
                    {errors.charityAmount && (
                      <p className="text-red-500 text-sm mt-1">{errors.charityAmount.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label">سازمان خیریه</label>
                    <input
                      {...register('charityOrganization')}
                      className="input-field"
                      placeholder="مثال: کمیته امداد امام خمینی"
                    />
                  </div>

                  <div className="text-sm text-yellow-800 bg-yellow-100 p-3 rounded-lg">
                    <p className="font-medium mb-1">توجه:</p>
                    <p>در صورت عدم تکمیل هدف، مبلغ تعهد شده به خیریه اهدا خواهد شد.</p>
                  </div>
                </div>
              )}

              {/* Milestones */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">مراحل هدف</h2>
                  <button
                    type="button"
                    onClick={() => append({ title: '', description: '', dueDate: '' })}
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <PlusIcon className="h-4 w-4" />
                    افزودن مرحله
                  </button>
                </div>

                {fields.map((field, index) => (
                  <div key={field.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-gray-900">مرحله {index + 1}</h3>
                      {fields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="label">عنوان مرحله *</label>
                        <input
                          {...register(`milestones.${index}.title`)}
                          className="input-field"
                          placeholder="مثال: طراحی رابط کاربری"
                        />
                        {errors.milestones?.[index]?.title && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.milestones[index]?.title?.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="label">توضیحات</label>
                        <textarea
                          {...register(`milestones.${index}.description`)}
                          rows={2}
                          className="input-field"
                          placeholder="توضیحات مرحله..."
                        />
                      </div>

                      <div>
                        <label className="label">تاریخ موعد *</label>
                        <input
                          {...register(`milestones.${index}.dueDate`)}
                          type="date"
                          className="input-field"
                        />
                        {errors.milestones?.[index]?.dueDate && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.milestones[index]?.dueDate?.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {errors.milestones && (
                  <p className="text-red-500 text-sm">{errors.milestones.message}</p>
                )}
              </div>

              {/* Public Setting */}
              <div className="flex items-center gap-3">
                <input
                  {...register('isPublic')}
                  type="checkbox"
                  id="isPublic"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="isPublic" className="text-sm text-gray-700">
                  این هدف را عمومی کن (سایر کاربران می‌توانند آن را ببینند)
                </label>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="btn-secondary flex-1"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex-1 inline-flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      در حال ایجاد...
                    </>
                  ) : (
                    <>
                      <StarIcon className="h-4 w-4" />
                      ایجاد هدف
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
}
